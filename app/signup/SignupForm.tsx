"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signupAction } from '@/app/login/actions';

export default function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const res = await signupAction(formData);

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  }

  return (
    <form onSubmit={handleSignup} className="flex flex-col gap-5">
      {error && <div className="text-red-400 text-sm font-bold p-4 bg-red-500/10 border border-red-500/50 rounded-xl">{error}</div>}
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Workspace Username</label>
        <input 
          name="username" 
          required 
          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-3.5 outline-none focus:border-indigo-500 shadow-inner transition-colors text-sm font-medium"
          placeholder="e.g. jdoe123"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Access PIN</label>
        <input 
          type="password" 
          name="password" 
          required 
          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-3.5 outline-none focus:border-indigo-500 shadow-inner transition-colors text-sm font-medium"
          placeholder="••••••••"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Identity Role</label>
        <select name="role" required className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-3.5 outline-none focus:border-indigo-500 shadow-inner transition-colors appearance-none cursor-pointer uppercase tracking-wider font-bold text-xs">
          <option value="sales_rep">Sales Representative</option>
          <option value="lead_manager">Lead Manager</option>
          <option value="support">Support Operations</option>
          <option value="executive">Executive Director</option>
        </select>
      </div>
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold rounded-xl py-3.5 mt-4 shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all duration-300 disabled:opacity-50 uppercase tracking-wide text-sm"
      >
        {loading ? 'Provisioning...' : 'Provision Identity'}
      </button>
    </form>
  );
}
