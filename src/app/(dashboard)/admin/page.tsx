export default function AdminDashboard() {
  return (
    <div className="glass-card p-10 border border-white/40 shadow-2xl">
      <div className="mb-12">
        <h1 className="text-4xl font-light text-slate-900 tracking-tight mb-3">Admin Control Center</h1>
        <p className="text-slate-600 max-w-2xl text-lg leading-relaxed">
          System administration portal for managing users, monitoring platform health, and overseeing global configurations.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-white/70 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 text-purple-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Total Users</h3>
          <p className="text-4xl font-light text-slate-900">1,248</p>
          <div className="mt-4 flex items-center text-xs font-bold text-green-500">
            <span className="mr-1">↑ 12%</span>
            <span className="text-slate-400">vs last month</span>
          </div>
        </div>

        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-white/70 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 text-indigo-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Providers</h3>
          <p className="text-4xl font-light text-slate-900">42</p>
          <div className="mt-4 flex items-center text-xs font-bold text-indigo-500">
            <span className="mr-1">Active</span>
            <span className="text-slate-400">across all departments</span>
          </div>
        </div>

        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-white/70 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 text-emerald-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">System Status</h3>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
            <p className="text-2xl font-bold text-emerald-600 tracking-tight">OPERATIONAL</p>
          </div>
          <div className="mt-4 flex items-center text-xs font-bold text-slate-400">
            <span>Uptime: 99.98%</span>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-slate-900/5 backdrop-blur-sm rounded-3xl p-10 border border-slate-200/50">
        <h3 className="text-xl font-semibold text-slate-800 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between py-4 border-b border-slate-200 last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                <div>
                  <p className="text-sm font-bold text-slate-800">New provider registration</p>
                  <p className="text-xs text-slate-500">Dr. Sarah Smith joined the Cardiology department</p>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-400">2 hours ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
