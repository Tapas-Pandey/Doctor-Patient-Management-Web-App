import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden flex flex-col">
      {/* Decorative background blurs with parallax feel */}
      <div className="fixed top-0 -left-20 w-[30rem] h-[30rem] bg-purple-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="fixed top-0 -right-20 w-[30rem] h-[30rem] bg-blue-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob [animation-delay:2s]"></div>
      <div className="fixed -bottom-40 left-40 w-[35rem] h-[35rem] bg-pink-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob [animation-delay:4s]"></div>

      <nav className="sticky top-0 z-50 glass-card mx-4 my-4 !rounded-2xl border border-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
                Healthcare Portal
              </span>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-900">
                  {session?.user?.name || session?.user?.email}
                </span>
                <span className="text-xs text-slate-500 uppercase tracking-wider">
                  {session?.user?.role}
                </span>
              </div>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12">
        {children}
      </main>
    </div>
  );
}
