import Link from 'next/link';
import { getLeads } from './actions';
import LeadTable from '@/components/LeadTable';

export default async function DashboardPage() {
  const leads = await getLeads();

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto text-white">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Leadflow CRM
          </h1>
          <p className="text-gray-400 text-sm mt-1">Manage your client leads efficiently.</p>
        </div>
        <Link 
          href="/add" 
          className="px-6 py-2 bg-[#10b981] hover:bg-emerald-400 text-black font-semibold rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
        >
          + Add Lead
        </Link>
      </div>

      <LeadTable leads={leads} />
    </main>
  );
}
