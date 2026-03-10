import LeadForm from '@/components/LeadForm';
import Link from 'next/link';

export default function AddLeadPage() {
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto text-white">
      <div className="mb-8">
        <Link href="/" className="text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-2 mb-4">
          ← Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
          Add New Lead
        </h1>
        <p className="text-gray-400 text-sm mt-1">Fill out the details below to track a new client.</p>
      </div>

      <LeadForm />
    </main>
  );
}
