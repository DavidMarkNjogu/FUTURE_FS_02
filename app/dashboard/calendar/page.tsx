import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';
import type { Lead } from '@/app/actions';
import { Calendar as CalIcon, Clock, Mail } from 'lucide-react';

export default async function CalendarFollowups() {
  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM leads WHERE follow_up_date IS NOT NULL ORDER BY follow_up_date ASC');
  const leads = rows as Lead[];

  return (
    <div className="p-8 md:p-12 w-full max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
          Scheduled Follow-ups
        </h1>
        <p className="text-gray-400 text-lg">Keep track of your critical upcoming meetings and tasks.</p>
      </div>

      {leads.length === 0 ? (
        <div className="p-16 text-center bg-[#0a0a0a] border border-white/5 rounded-3xl flex flex-col items-center">
          <div className="bg-white/5 p-4 rounded-2xl mb-4 mt-4">
            <CalIcon className="text-gray-600" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 mt-4">Your Calendar is Clear</h3>
          <p className="text-gray-400 max-w-sm mb-6">You have no follow-ups scheduled right now. Head over to the Leads directory to assign touch-point dates.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leads.map(lead => (
            <div key={lead.id} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:bg-white/10 transition-colors flex flex-col shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-white text-2xl mb-1">{lead.client_name}</h3>
                  <a href={`mailto:${lead.email}`} className="text-emerald-400 text-sm hover:underline font-medium">{lead.email}</a>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs font-bold flex items-center gap-1.5 ml-2">
                  <Clock size={12} />
                  {new Date(lead.follow_up_date!).toLocaleDateString()}
                </div>
              </div>
              <p className="text-gray-400 text-sm flex-1 mb-8 bg-black/40 p-5 rounded-2xl border border-white/5 leading-relaxed">
                {lead.notes || 'No active notes logged for this contact.'}
              </p>
              <a 
                href={`mailto:${lead.email}?subject=Checking in on your project`}
                className="w-full py-4 bg-[#10b981] hover:bg-emerald-400 text-black rounded-xl font-bold transition-all text-center flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
              >
                <Mail size={18} /> Default Email Flow
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
