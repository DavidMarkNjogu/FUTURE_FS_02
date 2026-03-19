"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addLead } from '@/app/actions';

export default function LeadForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sourceType, setSourceType] = useState('Website');
  const [customSource, setCustomSource] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const finalSource = sourceType === 'Other' ? customSource : sourceType;
      formData.set('source', finalSource);

      await addLead(formData);
      router.push('/dashboard/leads');
    } catch (err: any) {
      setError(err.message || 'Failed to add lead');
      setLoading(false);
    }
  };

  return (
    <div className="p-8 rounded-none border-[0.5px] border-white/10 bg-[#020617] relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-500/5 pointer-events-none"></div>
      
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-300 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Client Name</label>
            <input
              name="client_name"
              required
              className="w-full bg-[#020617] border-[0.5px] border-white/10 text-white rounded-none p-3.5 outline-none focus:border-indigo-500 transition-all font-light"
              placeholder="e.g. John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              required
              className="w-full bg-[#020617] border-[0.5px] border-white/10 text-white rounded-none p-3.5 outline-none focus:border-indigo-500 transition-all font-light"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Lead Source</label>
            <select
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value)}
              className="w-full bg-[#020617] border-[0.5px] border-white/10 text-white rounded-none p-3.5 outline-none focus:border-indigo-500 transition-all cursor-pointer font-light appearance-none"
            >
              <option value="Website">Website</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Cold Call">Cold Call</option>
              <option value="Referral">Referral</option>
              <option value="Other">Other...</option>
            </select>
          </div>
          
          {sourceType === 'Other' && (
            <div>
              <label className="block text-sm font-medium text-emerald-400 mb-2">Specify Custom Source</label>
              <input
                required
                className="w-full bg-emerald-500/5 border border-emerald-500/30 text-white rounded-xl p-3.5 outline-none focus:border-emerald-500 transition-all font-medium placeholder-emerald-900"
                placeholder="e.g. Twitter Campaign"
                value={customSource}
                onChange={(e) => setCustomSource(e.target.value)}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Initial Notes</label>
          <textarea
            name="notes"
            rows={4}
            className="w-full bg-black/60 border border-white/10 text-white rounded-xl p-3.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none text-sm font-medium leading-relaxed"
            placeholder="Type any initial thoughts, requirements, or budget constraints..."
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full md:w-auto md:px-12 py-3 bg-indigo-600 hover:bg-indigo-500 text-white border-[0.5px] border-indigo-500 font-bold rounded-none transition-colors duration-300 disabled:opacity-50 self-end text-sm"
        >
          {loading ? 'Registering...' : 'Submit New Lead'}
        </button>
      </form>
    </div>
  );
}
