import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import { BarChart3, Activity, Target } from 'lucide-react';

export default async function AnalyticsDashboard() {
  const [segments] = await pool.query<RowDataPacket[]>(`
    SELECT 
      CASE 
        WHEN lead_score >= 80 THEN 'Hot'
        WHEN lead_score >= 50 THEN 'Warm'
        ELSE 'Cold'
      END as segment,
      COUNT(*) as count
    FROM leads
    GROUP BY segment
  `);

  const [activities] = await pool.query<RowDataPacket[]>(`
    SELECT 
      DATE(created_at) as date,
      COUNT(*) as count
    FROM lead_activities
    WHERE created_at >= DATE_SUB(NOW(), INTERVAL 14 DAY)
    GROUP BY DATE(created_at)
    ORDER BY date DESC
  `);

  return (
    <div className="p-8 md:p-12 w-full max-w-6xl mx-auto text-slate-100">
      <div className="flex items-center gap-4 mb-10 border-b border-slate-800 pb-8">
        <BarChart3 size={32} className="text-indigo-500" />
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Engagement Analytics</h1>
          <p className="text-slate-400 font-medium">Deep pipeline analysis and conversion metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Engagement Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 elevation-medium">
          <h3 className="font-bold text-lg mb-8 flex items-center justify-between">
            Pipeline Distribution <span className="text-xs px-3 py-1 font-bold uppercase tracking-widest bg-slate-800 rounded-lg text-slate-400">Current</span>
          </h3>
          <div className="space-y-6">
            {segments.map((seg, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                  <span className={seg.segment === 'Hot' ? 'text-indigo-400' : seg.segment === 'Warm' ? 'text-amber-400' : 'text-slate-500'}>
                    {seg.segment} Zone
                  </span>
                  <span className="text-slate-300">{seg.count} Leads</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800">
                  <div 
                    className={`h-3 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.3)] transition-all ${seg.segment === 'Hot' ? 'bg-indigo-500' : seg.segment === 'Warm' ? 'bg-amber-500' : 'bg-slate-700'}`}
                    style={{ width: `${Math.max(5, Math.min(100, seg.count * 10))}%` }}
                  ></div>
                </div>
              </div>
            ))}
            {segments.length === 0 && (
              <div className="text-center p-8 border border-slate-800 rounded-xl border-dashed">
                <Target size={24} className="mx-auto text-slate-600 mb-2" />
                <p className="text-slate-500 font-medium text-sm">No data scored yet in pipeline.</p>
              </div>
            )}
          </div>
        </div>

        {/* Activity Heatmap */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 elevation-medium">
          <h3 className="font-bold text-lg mb-8 flex items-center justify-between">
             Interaction Frequency <span className="text-xs px-3 py-1 font-bold uppercase tracking-widest bg-slate-800 rounded-lg text-slate-400">14 Days</span>
          </h3>
          <div className="flex flex-col gap-4 h-[300px] overflow-y-auto pr-2 custom-scrollbar">
             {activities.length === 0 ? (
                <div className="text-center p-8 border border-slate-800 rounded-xl border-dashed flex-1 flex flex-col items-center justify-center">
                  <Activity size={24} className="mx-auto text-slate-600 mb-2" />
                  <p className="text-slate-500 font-medium text-sm">No recent activity detected.</p>
                </div>
             ) : null}
             {activities.map((act, i) => (
               <div key={i} className="flex justify-between items-center bg-slate-950/50 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors group">
                  <div className="flex items-center gap-4">
                     <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                       <Activity size={16} />
                     </div>
                     <span className="font-mono text-sm font-medium text-slate-300">{new Date(act.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="font-extrabold text-indigo-400 text-lg">{act.count}</span> <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Actions</span>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
