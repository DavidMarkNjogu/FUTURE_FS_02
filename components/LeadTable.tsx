"use client";

import { useState } from 'react';
import { updateLeadStatus, deleteLead, type Lead } from '@/app/actions';
import { Mail, Video, Trash2, ChevronDown, Activity, Phone } from 'lucide-react';
import LeadDrawer from './LeadDrawer';
import { useRouter } from 'next/navigation';

export default function LeadTable({ leads }: { leads: Lead[] }) {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const router = useRouter();

  const handleStatusChange = async (id: number, status: string) => {
    await updateLeadStatus(id, status);
    router.refresh();
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const isHot = status === 'converted' || status === 'contacted';
    return (
      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border ${isHot ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-slate-800/50 text-slate-400 border-slate-700/50'}`}>
        {status}
      </span>
    );
  };

  return (
    <>
      <div className="bg-[#020617] border border-slate-800/60 rounded-xl shadow-sm w-full overflow-hidden mt-6">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-[#020617] border-b border-slate-800/60 text-[11px] font-bold text-slate-500 uppercase tracking-widest font-sans">
                <th className="p-4 w-12 text-center pl-6"><input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-950 accent-indigo-500 cursor-pointer" /></th>
                <th className="p-4 font-bold w-1/4">Client Identity</th>
                <th className="p-4 font-bold">Contact Node</th>
                <th className="p-4 font-bold">Pipeline Status</th>
                <th className="p-4 font-bold">Registration Source</th>
                <th className="p-4 font-bold text-right pr-6">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 bg-slate-950">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-indigo-900/10 transition-colors group cursor-pointer" onClick={() => setSelectedLead(lead)}>
                  <td className="p-4 text-center pl-6" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-900 accent-indigo-500 cursor-pointer" /></td>
                  <td className="p-4 font-semibold text-slate-200 text-sm font-sans tracking-wide">
                    {lead.client_name}
                  </td>
                  <td className="p-4 text-slate-400 font-mono text-xs">{lead.email}</td>
                  <td className="p-4" onClick={(e) => e.stopPropagation()}>
                    <div className="relative w-fit">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className="appearance-none bg-slate-900 border border-slate-700 text-indigo-300 rounded-lg pl-3 pr-8 py-1.5 outline-none focus:border-indigo-500 text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <option value="new">New Lead</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    </div>
                  </td>
                  <td className="p-4">
                    <StatusBadge status={lead.source || 'Direct'} />
                  </td>
                  <td className="p-4 text-right pr-6" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      <a href={`mailto:${lead.email}`} className="p-1.5 rounded-lg border border-slate-700 hover:border-slate-500 bg-slate-900 text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center">
                        <Mail size={16} />
                      </a>
                      <a href={`tel:000`} className="p-1.5 rounded-lg border border-slate-700 hover:border-slate-500 bg-slate-900 text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center">
                        <Phone size={16} />
                      </a>
                      <button onClick={() => setSelectedLead(lead)} className="px-3 py-1.5 rounded-lg border border-indigo-500/30 hover:border-indigo-500/60 bg-indigo-500/10 text-indigo-400 transition-all text-[11px] flex items-center gap-1.5 font-bold tracking-wide font-sans ml-1">
                        <Activity size={14} /> Sync
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 text-xs font-mono tracking-widest uppercase">
                    System empty. No matrices identified.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <LeadDrawer lead={selectedLead} onClose={() => setSelectedLead(null)} onRefresh={() => router.refresh()} />
    </>
  );
}
