"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addLead } from '@/app/actions';

export default function LeadForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      await addLead(formData);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Failed to add lead');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 text-red-200 rounded text-sm">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Client Name</label>
          <input
            name="client_name"
            required
            className="w-full bg-black/50 border border-white/20 text-white rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full bg-black/50 border border-white/20 text-white rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Source</label>
          <input
            name="source"
            className="w-full bg-black/50 border border-white/20 text-white rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors"
            placeholder="e.g. Website, LinkedIn"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Notes</label>
          <textarea
            name="notes"
            rows={3}
            className="w-full bg-black/50 border border-white/20 text-white rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors"
            placeholder="Initial thoughts..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-4 px-6 py-2.5 bg-[#10b981] hover:bg-emerald-400 text-black font-semibold rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300 disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Lead'}
        </button>
      </form>
    </div>
  );
}
