"use client";

import { Mail, Phone, MoreHorizontal, User, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LeadKanban({ leads }: { leads: any[] }) {
  const columns = ['New', 'Contacted', 'Qualified', 'Converted'];

  const getColColor = (status: string) => {
    switch(status) {
      case 'New': return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
      case 'Contacted': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Qualified': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'Converted': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="flex gap-6 h-full overflow-x-auto pb-8 custom-scrollbar items-start">
      {columns.map((col) => {
        const colLeads = leads.filter(l => l.status === col);
        
        return (
          <div key={col} className="w-[320px] shrink-0 flex flex-col gap-4">
            
            {/* Column Header */}
            <div className="flex items-center justify-between p-3 border-b border-white/5">
               <div className="flex items-center gap-3">
                 <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md border ${getColColor(col)}`}>
                   {col}
                 </span>
                 <span className="text-slate-500 font-bold text-sm bg-[#0b0f19] px-2 py-0.5 rounded-md border border-white/5 shadow-inner">
                   {colLeads.length}
                 </span>
               </div>
               <button className="text-slate-500 hover:text-slate-300"><MoreHorizontal size={16} /></button>
            </div>

            {/* Column Cards */}
            <div className="flex flex-col gap-4">
              {colLeads.map((lead, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={lead.id} 
                  className="bg-[#0b0f19]/90 border border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-xl rounded-2xl p-5 hover:border-white/10 transition-colors group cursor-grab active:cursor-grabbing"
                >
                   <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
                          <User size={14} className="text-slate-400" />
                       </div>
                       <div>
                         <h4 className="font-bold text-slate-100 text-sm">{lead.client_name}</h4>
                         <p className="text-xs text-slate-500 font-medium">{lead.email}</p>
                       </div>
                     </div>
                     <button className="text-slate-600 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal size={14} /></button>
                   </div>
                   
                   <div className="flex items-center gap-2 mb-5">
                      <Briefcase size={12} className="text-slate-500" />
                      <span className="text-xs font-medium text-slate-400 bg-slate-800/50 px-2 py-0.5 rounded-md border border-slate-700/50">
                        {lead.source}
                      </span>
                   </div>

                   <div className="flex items-center gap-2 border-t border-white/5 pt-4">
                     <a href={`mailto:${lead.email}`} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-800/30 hover:bg-slate-800/80 text-xs font-bold text-slate-300 border border-transparent hover:border-slate-700 transition-colors">
                       <Mail size={12} className="text-slate-400" /> Email
                     </a>
                     <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-800/30 hover:bg-slate-800/80 text-xs font-bold text-slate-300 border border-transparent hover:border-slate-700 transition-colors">
                       <Phone size={12} className="text-slate-400" /> Call
                     </button>
                   </div>
                </motion.div>
              ))}
              
              {colLeads.length === 0 && (
                <div className="border border-dashed border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-50">
                  <p className="text-xs font-bold text-slate-500 mb-1">Empty Column</p>
                  <p className="text-[10px] text-slate-600">Drag items to populate.</p>
                </div>
              )}
            </div>

          </div>
        )
      })}
    </div>
  );
}
