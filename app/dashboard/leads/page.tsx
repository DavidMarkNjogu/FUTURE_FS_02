import { getLeads } from '@/app/actions';
import LeadTable from '@/components/LeadTable';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function LeadsDirectory() {
  const leads = await getLeads();

  return (
    <div className="p-8 md:p-12 w-full max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
            Lead Directory
          </h1>
          <p className="text-gray-400 text-lg">Manage all active contacts, update statuses, and log notes.</p>
        </div>
        <Link 
          href="/dashboard/leads/add" 
          className="flex items-center gap-2 bg-[#10b981] hover:bg-emerald-400 text-black px-6 py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all hover:-translate-y-0.5"
        >
          <Plus size={18} /> Add New Lead
        </Link>
      </div>

      <LeadTable leads={leads} />
    </div>
  );
}
