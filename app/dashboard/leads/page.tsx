import { getLeads } from '@/app/actions';
import LeadTable from '@/components/LeadTable';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function LeadsDirectory() {
  const leads = await getLeads();

  return (
    <div className="p-8 md:p-12 w-full h-full flex flex-col max-w-[1400px] mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 gap-4 shrink-0">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
            Leads
          </h1>
          <p className="text-slate-400 text-sm font-light">Manage your contacts and track their progress.</p>
        </div>
        <Link 
          href="/dashboard/leads/add" 
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all hover:-translate-y-0.5 shadow-lg border border-indigo-500/50"
        >
          <Plus size={18} /> Add Contact
        </Link>
      </div>

      <div className="flex-1 overflow-hidden mt-4">
        <LeadTable leads={leads} />
      </div>
    </div>
  );
}
