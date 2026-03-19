"use client";

import { useState } from 'react';
import LeadTable from './LeadTable';
import LeadKanban from './LeadKanban';
import { LayoutGrid, List } from 'lucide-react';

export default function LeadViews({ leads }: { leads: any[] }) {
  const [view, setView] = useState<'grid' | 'kanban'>('kanban');

  return (
    <div className="w-full flex-1 flex flex-col h-full">
      <div className="flex justify-end mb-6">
        <div className="flex items-center gap-1 bg-[#0b0f19] border border-white/5 rounded-xl p-1 shadow-lg">
          <button 
            onClick={() => setView('kanban')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'kanban' ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <LayoutGrid size={16} /> Kanban
          </button>
          <button 
            onClick={() => setView('grid')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'grid' ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <List size={16} /> Spreadsheet
          </button>
        </div>
      </div>

      {view === 'grid' ? <LeadTable leads={leads} /> : <div className="flex-1 min-h-[500px]"><LeadKanban leads={leads} /></div>}
    </div>
  );
}
