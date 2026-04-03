import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AppointmentCard from "./AppointmentCard";
import PatientSearch from "./PatientSearch";

export default async function ProviderDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) return <div>Unauthorized</div>;

  // Get provider profile
  const providerProfile = await prisma.providerProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!providerProfile) {
    return (
      <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-xl border border-white/40 p-8">
        <h1 className="text-3xl font-light text-gray-800 mb-4">Provider Dashboard</h1>
        <p className="text-gray-500 text-sm">No provider profile found. Please contact an administrator.</p>
      </div>
    );
  }

  // Fetch all upcoming appointments for this provider
  const appointments = await prisma.appointment.findMany({
    where: {
      providerId: providerProfile.id,
      date: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
    },
    include: {
      patient: {
        include: {
          user: true,
          records: { orderBy: { date: "desc" } },
        },
      },
      consultationNote: true,
    },
    orderBy: { date: "asc" },
  });

  // Fetch all patients for search
  const allPatients = await prisma.patientProfile.findMany({
    include: {
      user: { select: { name: true, email: true } },
      records: { orderBy: { date: "desc" } },
    },
  });

  const scheduled = appointments.filter((a) => a.status === "SCHEDULED");
  const completed = appointments.filter((a) => a.status === "COMPLETED");

  return (
    <div className="glass-card p-8 border border-white/40 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-light text-slate-900 tracking-tight mb-2">Provider Dashboard</h1>
          <p className="text-slate-500 text-lg max-w-xl leading-relaxed">
            Welcome back, <span className="font-bold text-slate-800">{session.user.name}</span>. Manage your clinical schedule and patient care efficiently.
          </p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-end bg-white/40 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-white/60 shadow-sm">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-bold text-purple-700 uppercase tracking-widest">
            {providerProfile.specialty ?? "General Practice"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left: Appointments */}
        <div className="lg:col-span-2 space-y-8">

          {/* Scheduled */}
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-sm transition-all duration-300 hover:shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-800 tracking-tight flex items-center gap-3">
                Upcoming Appointments
                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{scheduled.length}</span>
              </h3>
            </div>
            
            {scheduled.length === 0 ? (
              <div className="text-center py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-300">
                <p className="text-slate-400 font-medium">No appointments scheduled for today.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {scheduled.map((apt) => (
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  <div key={apt.id} className="transition-transform duration-200 hover:scale-[1.01]">
                    <AppointmentCard apt={apt as any} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Completed */}
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-sm transition-all duration-300 hover:shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-800 tracking-tight flex items-center gap-3 text-emerald-700">
                Completed Today
                <span className="text-xs font-bold text-emerald-400 bg-emerald-50 px-2 py-0.5 rounded-full">{completed.length}</span>
              </h3>
            </div>
            
            {completed.length === 0 ? (
              <div className="text-center py-8 bg-emerald-50/20 rounded-2xl border border-dashed border-emerald-200">
                <p className="text-emerald-600/60 text-sm font-medium">Completed appointments will appear here.</p>
              </div>
            ) : (
              <div className="space-y-4 opacity-80">
                {completed.map((apt) => (
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  <AppointmentCard key={apt.id} apt={apt as any} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Patient Search */}
        <div className="space-y-8">
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/70 shadow-lg sticky top-24 overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl group-hover:bg-pink-500/10 transition-colors duration-500"></div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6 tracking-tight flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Quick Search
            </h3>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <PatientSearch patients={allPatients as any} />
          </div>
        </div>

      </div>
    </div>
  );
}
