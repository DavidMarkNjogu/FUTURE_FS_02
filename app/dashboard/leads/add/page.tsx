import LeadForm from '@/components/LeadForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AddLeadPage() {
  return (
    <div className="p-8 md:p-12 w-full max-w-5xl mx-auto">
      <div className="mb-10">
        <Link href="/dashboard/leads" className="text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-2 mb-6 font-medium w-fit border border-transparent hover:border-emerald-500/20 bg-white/5 py-1.5 px-3 rounded-lg">
          <ArrowLeft size={16} /> Back to Leads
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
          Add New Lead
        </h1>
        <p className="text-gray-400 text-lg">Input new client information securely into the CRM pipeline.</p>
      </div>

      <LeadForm />
    </div>
  );
}
