import { getDashboardMetrics } from '@/app/actions';
import { Sparkline, ConversionFunnel } from '@/components/DashboardCharts';
import { cookies } from 'next/headers';

export default async function DashboardOverview() {
  const metrics = await getDashboardMetrics();
  const role = (await cookies()).get('admin_role')?.value || 'executive';

  return (
    <div className="p-6 md:p-10 overflow-y-auto w-full min-h-full">
      <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-light tracking-tight mb-2 text-slate-100">Command Center</h1>
          <p className="text-slate-500 text-[10px] font-medium uppercase tracking-widest">Workspace mapped to {role.replace('_', ' ')} logic.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {/* Metric Card 1 */}
        <div className="bg-[#020617] border border-slate-800/60 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
           <h3 className="text-slate-500 font-medium text-[10px] uppercase tracking-widest mb-3">Total Leads</h3>
           <div className="flex items-end justify-between">
              <p className="text-[42px] leading-none font-light font-mono text-slate-100 tracking-tighter">{metrics.total}</p>
              <Sparkline color="#64748b" index={0} />
           </div>
        </div>
        
        {/* Metric Card 2 */}
        <div className="bg-[#020617] border border-slate-800/60 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
           <h3 className="text-slate-500 font-medium text-[10px] uppercase tracking-widest mb-3">Targeted Contacts</h3>
           <div className="flex items-end justify-between">
              <p className="text-[42px] leading-none font-light font-mono text-indigo-400 tracking-tighter">{metrics.hotLeads}</p>
              <Sparkline color="#6366f1" index={1} />
           </div>
        </div>
        
        {/* Metric Card 3 */}
        <div className="bg-[#020617] border border-slate-800/60 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
           <h3 className="text-slate-500 font-medium text-[10px] uppercase tracking-widest mb-3">7-Day Activity Matrix</h3>
           <div className="flex items-end justify-between">
              <p className="text-[42px] leading-none font-light font-mono text-slate-300 tracking-tighter">{metrics.activityScore}</p>
              <Sparkline color="#94a3b8" index={2} />
           </div>
        </div>
        
        {/* Metric Card 4 */}
        <div className="bg-[#020617] border border-slate-800/60 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
           <h3 className="text-slate-500 font-medium text-[10px] uppercase tracking-widest mb-3">Est. Win Rate</h3>
           <div className="flex items-end justify-between">
              <p className="text-[42px] leading-none font-light font-mono text-indigo-300 tracking-tighter">14.8%</p>
              <Sparkline color="#818cf8" index={3} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#020617] border border-slate-800/60 rounded-xl p-8 shadow-sm">
           <div className="border-b border-slate-800/60 pb-4 mb-6">
             <h2 className="text-lg font-light text-slate-100">Conversion Funnel Stages</h2>
             <p className="text-xs text-slate-500 mt-1 font-light tracking-wide">Tracking lifecycle decay against Structural Lead Graph mapping.</p>
           </div>
           <ConversionFunnel />
        </div>
        <div className="bg-[#020617] border border-indigo-500/10 rounded-xl p-8 shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 rounded-full bg-indigo-500/5 flex items-center justify-center border border-indigo-500/10 mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>
            </div>
            <h2 className="text-lg font-light text-indigo-400 mb-2">High-Density Matrix Ready</h2>
            <p className="text-xs text-slate-500 leading-relaxed font-light tracking-wide">Apollo virtualized mapping configurations active. Bulk grids process thousands of rows instantly with super-slim borders.</p>
        </div>
      </div>
    </div>
  );
}
