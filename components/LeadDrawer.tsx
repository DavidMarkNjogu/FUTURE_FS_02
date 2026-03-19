"use client";

import { useState, useEffect } from 'react';
import { X, Clock, Mail, MessageSquare, Plus, Activity, Calendar as CalendarIcon } from 'lucide-react';
import { getLeadActivities, updateLeadNotes, updateLeadStatus, logActivity, type Lead, type Activity as ActivityType } from '@/app/actions';

export default function LeadDrawer({ 
  lead, 
  onClose,
  onRefresh
}: { 
  lead: Lead | null; 
  onClose: () => void;
  onRefresh: () => void;
}) {
  const [activities, setActivities] = useState<ActivityType[]>([]);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (lead) {
       getLeadActivities(lead.id).then(setActivities);
    }
  }, [lead]);

  if (!lead) return null;

  const handleSaveNote = async () => {
    if (!noteText.trim()) return;
    await updateLeadNotes(lead.id, noteText);
    setNoteText('');
    const latest = await getLeadActivities(lead.id);
    setActivities(latest);
    onRefresh();
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-40 transition-opacity" onClick={onClose} />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[500px] bg-slate-900 border-l border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 transform transition-transform duration-300 ease-in-out flex flex-col overflow-y-auto">
        <div className="p-8 border-b border-slate-800 flex justify-between items-start bg-slate-950/50 sticky top-0 z-10 backdrop-blur-md">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
              {lead.client_name}
            </h2>
            <div className="flex items-center gap-3 mt-3">
               <a href={`mailto:${lead.email}`} className="text-indigo-400 font-mono text-sm hover:underline">{lead.email}</a>
               <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 uppercase tracking-widest">{lead.status}</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg transition-colors border border-slate-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 pb-32">
            {/* Note Composer */}
            <div className="mb-10 bg-slate-950 rounded-2xl p-5 border border-indigo-900/50 relative shadow-inner">
               <label className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 block">Append Internal Note</label>
               <textarea 
                 placeholder="Draft your interaction analysis here..." 
                 className="w-full bg-transparent text-slate-200 outline-none resize-none min-h-[100px] text-sm font-medium leading-relaxed"
                 value={noteText}
                 onChange={(e) => setNoteText(e.target.value)}
               />
               <div className="flex justify-end mt-4 pt-4 border-t border-slate-800">
                 <button onClick={handleSaveNote} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
                   <Plus size={16} /> Log Engagement
                 </button>
               </div>
            </div>

            {/* Timeline */}
            <div className="flex items-center gap-2 mb-6 text-slate-300">
                <Activity size={20} />
                <h3 className="font-bold text-lg">Activity Timeline</h3>
            </div>
            
            <div className="space-y-6 relative pl-6">
              {/* Vertical line structure */}
              <div className="absolute left-[11px] top-2 bottom-0 w-px bg-slate-800"></div>

              {activities.length === 0 ? <p className="text-slate-500 font-medium">No activity logged.</p> : null}
              {activities.map((act) => (
                <div key={act.id} className="relative flex items-start gap-5">
                  <div className="absolute -left-[30px] flex items-center justify-center w-[34px] h-[34px] rounded-full border border-slate-700 bg-slate-900 text-indigo-400 shadow-xl z-10 p-1.5">
                     {act.activity_type === 'note' ? <MessageSquare size={14} /> : act.activity_type === 'email_sent' ? <Mail size={14} /> : act.activity_type === 'status_change' ? <Activity size={14} /> : <CalendarIcon size={14} />}
                  </div>
                  
                  <div className="flex-1 p-5 rounded-2xl border border-slate-800 bg-slate-950/50 shadow-sm ml-4 group hover:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-extrabold text-slate-200 capitalize text-sm tracking-wide">{act.activity_type.replace('_', ' ')}</span>
                      <span className="text-xs font-mono text-slate-500 opacity-70 group-hover:opacity-100 transition-opacity">
                         {new Date(act.created_at).toLocaleDateString()} {new Date(act.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <div className="text-sm text-slate-400 leading-relaxed font-medium">
                      {act.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>

      </div>
    </>
  );
}
