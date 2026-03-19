"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAction } from './actions';

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const res = await loginAction(formData);

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  }

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-5">
      {error && <div className="text-red-400 text-sm font-bold p-4 bg-red-500/10 border border-red-500/50 rounded-xl">{error}</div>}
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Workspace Username</label>
        <input 
          name="username" 
          required 
          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-3.5 outline-none focus:border-indigo-500 shadow-inner transition-colors font-medium text-sm"
          defaultValue="admin"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Access PIN</label>
        <input 
          type="password" 
          name="password" 
          required 
          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-3.5 outline-none focus:border-indigo-500 shadow-inner transition-colors font-medium text-sm"
          defaultValue="admin123"
        />
      </div>
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold rounded-xl py-3.5 mt-4 shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all duration-300 disabled:opacity-50 uppercase tracking-wide text-sm"
      >
        {loading ? 'Authenticating...' : 'Sign In'}
      </button>
    </form>
  );
}
