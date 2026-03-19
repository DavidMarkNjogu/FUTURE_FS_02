import { getDashboardMetrics } from '@/app/actions';
import { Sparkline, RevenueAreaChart, LeadSourceDonut } from '@/components/DashboardCharts';
import { cookies } from 'next/headers';

export default async function DashboardOverview() {
  const metrics = await getDashboardMetrics();
  const role = (await cookies()).get('admin_role')?.value || 'executive';

  return (
    <div className="p-6 md:p-10 overflow-y-auto w-full min-h-full">
      <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2 text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm font-medium">Overview of your workspace operations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {/* Metric Card 1 */}
        <div className="bg-white border border-slate-200/60 rounded-[32px] p-6 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
           <h3 className="text-slate-500 font-semibold text-xs mb-3 flex items-center gap-2">Total Leads</h3>
           <div className="flex items-end justify-between relative z-10">
              <p className="text-[38px] leading-none font-extrabold text-slate-900 tracking-tight">{metrics.total}</p>
              <Sparkline color="#64748b" index={0} />
           </div>
        </div>
        
        {/* Metric Card 2 */}
        <div className="bg-white border border-slate-200/60 rounded-[32px] p-6 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
           <h3 className="text-slate-500 font-semibold text-xs mb-3 flex items-center gap-2">Hot Leads</h3>
           <div className="flex items-end justify-between relative z-10">
              <p className="text-[38px] leading-none font-extrabold text-indigo-600 tracking-tight">{metrics.hotLeads}</p>
              <Sparkline color="#4f46e5" index={1} />
           </div>
        </div>
        
        {/* Metric Card 3 */}
        <div className="bg-white border border-slate-200/60 rounded-[32px] p-6 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
           <h3 className="text-slate-500 font-semibold text-xs mb-3 flex items-center gap-2">Activity Score</h3>
           <div className="flex items-end justify-between relative z-10">
              <p className="text-[38px] leading-none font-extrabold text-emerald-600 tracking-tight">{metrics.activityScore}</p>
              <Sparkline color="#10b981" index={2} />
           </div>
        </div>
        
        {/* Metric Card 4 */}
        <div className="bg-white border border-slate-200/60 rounded-[32px] p-6 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
           <h3 className="text-slate-500 font-semibold text-xs mb-3 flex items-center gap-2">Win Rate</h3>
           <div className="flex items-end justify-between relative z-10">
              <p className="text-[38px] leading-none font-extrabold text-sky-600 tracking-tight">14.8%</p>
              <Sparkline color="#0284c7" index={3} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200/60 rounded-[32px] p-8 shadow-sm hover:shadow-md transition-shadow">
           <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
             <h2 className="text-xl font-extrabold text-slate-900">Revenue Overview</h2>
             <div className="flex items-center gap-4 text-sm font-medium text-slate-600 mt-2 sm:mt-0">
               <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#818cf8]"></div> Gross Revenue</span>
               <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]"></div> Nett Revenue</span>
               <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]"></div> Expenses</span>
             </div>
           </div>
           <RevenueAreaChart />
        </div>

        <div className="bg-white border border-slate-200/60 rounded-[32px] p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col">
           <div className="flex items-center justify-between mb-6">
             <h2 className="text-lg font-extrabold text-slate-900">Lead Source</h2>
           </div>
           <div className="flex-1 flex flex-col justify-center">
             <LeadSourceDonut />
           </div>
        </div>
      </div>
    </div>
  );
}
