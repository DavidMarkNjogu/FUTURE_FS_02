import Link from 'next/link';
import { LockKeyhole, ShieldCheck, Zap, BarChart } from 'lucide-react';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 py-8 md:p-12 bg-[#020617] font-sans overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#020617] rounded-xl flex flex-col lg:flex-row overflow-clip border border-slate-800/60 shadow-2xl">
        
        {/* Left Side - Marketing Billboard */}
        <div className="hidden lg:flex w-1/2 bg-indigo-600 items-center justify-center p-12 py-20 relative overflow-hidden">
           <div className="absolute inset-0 bg-[#020617]/40"></div>
           
           <div className="relative z-10 text-white max-w-lg">
             <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
                 <span className="text-indigo-600 font-black tracking-tighter">LF</span>
               </div>
               <span className="font-bold text-white/60 tracking-widest text-sm uppercase">Secure Login</span>
             </div>
             <h1 className="text-4xl font-extrabold mb-4 tracking-tight">Leadflow CRM</h1>
             <p className="text-lg text-white/80 mb-10 font-light leading-relaxed">
               A powerful, easy-to-use CRM built to streamline your sales workflow and track leads effortlessly.
             </p>
             
             <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 border-[0.5px] border-white/10 flex items-center justify-center shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1">Role-Based Security</h3>
                    <p className="text-white/70 text-sm leading-relaxed font-light">Access exactly what you need based on your team role.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 border-[0.5px] border-white/10 flex items-center justify-center shrink-0">
                    <Zap size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1">High-Density Pipelines</h3>
                    <p className="text-white/70 text-sm leading-relaxed font-light">Manage thousands of leads in a lightning-fast spreadsheet view.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 border-[0.5px] border-white/10 flex items-center justify-center shrink-0">
                    <BarChart size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1">Deep Analytics</h3>
                    <p className="text-white/70 text-sm leading-relaxed font-light">Track your conversion rates and team performance at a glance.</p>
                  </div>
                </div>
             </div>
           </div>
        </div>

        {/* Right Side - Interactive Form Zone */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 py-16 md:p-16 lg:py-20 bg-[#020617] relative">
           
           <div className="w-full max-w-sm">
             <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#020617] border-[0.5px] border-slate-700 flex items-center justify-center">
                  <LockKeyhole className="text-indigo-400" size={28} />
                </div>
             </div>
             <div className="text-center mb-10">
                <h2 className="text-3xl font-light text-slate-100 tracking-tight">Welcome Back</h2>
                <p className="text-slate-400 text-sm mt-2 font-light">Sign in to your account.</p>
             </div>
             
             <LoginForm />
             
             <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-slate-800/60"></div>
                <span className="px-3 text-xs text-slate-500 font-bold uppercase tracking-widest">Or</span>
                <div className="flex-1 border-t border-slate-800/60"></div>
             </div>

             <div className="text-center">
               <p className="text-sm font-light text-slate-500 mb-6">
                 Don't have an account? <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 font-bold ml-1 transition-colors">Create Account</Link>
               </p>
               <div className="bg-[#020617] border-l-[3px] border-l-indigo-500 border border-slate-800/60 rounded-lg p-4 text-left shadow-sm">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <ShieldCheck size={12} className="text-indigo-400" />
                    Demo Accounts
                  </p>
                  <div className="text-xs text-slate-500 space-y-2 font-mono ml-1 font-light tracking-wide">
                    <p>USR: <span className="text-slate-300 font-medium">admin</span> / PIN: <span className="text-slate-300 font-medium">admin123</span> <span className="text-indigo-400 ml-1 text-[10px] tracking-widest uppercase">Exec</span></p>
                    <p>USR: <span className="text-slate-300 font-medium">sales</span> / PIN: <span className="text-slate-300 font-medium">sales123</span> <span className="text-amber-400 ml-1 text-[10px] tracking-widest uppercase">Rep</span></p>
                  </div>
               </div>
             </div>
             <div className="mt-8 text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest font-sans">
                © Leadflow CRM
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
