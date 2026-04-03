import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import BookingForm from "./BookingForm";
import RecordForm from "./RecordForm";

export default async function PatientDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return <div>Unauthorized</div>;
  }

  // Fetch Providers safely avoiding Prisma circular warnings
  const providersRaw = await prisma.user.findMany({
    where: { role: "PROVIDER" },
    select: {
      id: true,
      name: true,
      providerProfile: { select: { id: true, specialty: true } },
    },
  });

  const providers = providersRaw
    .filter(p => p.providerProfile)
    .map((p) => ({
      id: p.providerProfile!.id,
      user: { name: p.name },
      specialty: p.providerProfile!.specialty || "General",
    }));

  const patientProfile = await prisma.patientProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      appointments: {
        include: {
          provider: {
            include: { user: true },
          },
        },
        orderBy: { date: "asc" },
      },
      records: {
        orderBy: { date: "desc" },
      },
    },
  });

  const appointments = patientProfile?.appointments || [];
  const records = patientProfile?.records || [];

  return (
    <div className="glass-card p-8 border border-white/40 shadow-2xl">
      <div className="mb-10">
        <h1 className="text-4xl font-light text-slate-900 tracking-tight mb-3">Patient Dashboard</h1>
        <p className="text-slate-600 max-w-2xl text-lg leading-relaxed">
          Welcome to your personal healthcare portal. Manage your appointments, view medical records, and stay connected with your care team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Appointments Column */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-sm transition-all duration-300 hover:shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-800 tracking-tight">Upcoming Appointments</h3>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full uppercase tracking-wider">
                {appointments.length} Total
              </span>
            </div>
            
            {appointments.length === 0 ? (
              <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">No upcoming appointments scheduled.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="group flex justify-between items-center bg-white/60 p-5 rounded-xl border border-white/80 shadow-sm transition-all duration-200 hover:scale-[1.01] hover:bg-white/80">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                        {apt.provider.user.name?.[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{apt.provider.user.name}</p>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{apt.provider.specialty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-purple-600">
                        {apt.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                      <p className="text-xs font-medium text-slate-400">
                        {apt.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/60 shadow-sm transition-all duration-300 hover:shadow-md">
            <h3 className="text-xl font-semibold text-slate-800 mb-6 tracking-tight">Your Medical Records</h3>
            {records.length === 0 ? (
              <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">No records available yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {records.map((rec) => (
                  <div key={rec.id} className="bg-white/60 p-5 rounded-xl border border-white/80 text-sm shadow-sm transition-all duration-200 hover:bg-white/80">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded uppercase">Medical Note</span>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{rec.date.toLocaleDateString()}</p>
                    </div>
                    <p className="text-slate-700 leading-relaxed font-medium">{rec.notes}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Column */}
        <div className="space-y-8">
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/70 shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors duration-500"></div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6 tracking-tight flex items-center gap-2">
              Book Appointment
            </h3>
            <BookingForm providers={providers} />
          </div>

          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/70 shadow-lg relative overflow-hidden group">
             <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors duration-500"></div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2 tracking-tight">Add Medical Record</h3>
            <p className="text-xs font-medium text-slate-500 mb-6 leading-relaxed">Keep your medical history up to date for better care coordination.</p>
            <RecordForm />
          </div>
        </div>

      </div>
    </div>
  );
}
