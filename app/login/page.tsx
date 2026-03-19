import Link from 'next/link';
import { LockKeyhole, ShieldCheck, Zap, BarChart } from 'lucide-react';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 xl:p-[60px] overflow-hidden bg-slate-950/80 fixed inset-0">
      <div className="h-full bg-slate-900/50 rounded-3xl flex flex-col lg:flex-row overflow-hidden border border-slate-800 shadow-2xl backdrop-blur-xl animate-in fade-in duration-500">
        
        {/* Left Side - Marketing Billboard (Covera Architecture) */}
        <div className="hidden lg:flex w-1/2 bg-indigo-600 items-center justify-center p-12 relative overflow-hidden animate-in slide-in-from-left-8 duration-700">
           <div className="absolute inset-0 bg-black/20"></div>
           <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
           <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-900/50 rounded-full blur-3xl"></div>
           
           <div className="relative z-10 text-white max-w-lg">
             <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center">
                 <span className="text-indigo-600 font-black tracking-tighter">LF</span>
               </div>
               <span className="font-bold text-white/50 tracking-widest text-sm uppercase">Secure Perimeter</span>
             </div>
             <h1 className="text-4xl font-extrabold mb-4 tracking-tight">Leadflow Command</h1>
             <p className="text-lg text-white/80 mb-10 font-medium leading-relaxed">
               High-density SaaS Operations Hub engineered for intense conversion workflows and pipeline matrices.
             </p>
             
             <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-white/5">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1">Role-Based Security</h3>
                    <p className="text-white/70 text-sm leading-relaxed">Enterprise-grade perimeter mapping directly bound to your specific administrative clearance.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-white/5">
                    <Zap size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1">High-Density Pipelines</h3>
                    <p className="text-white/70 text-sm leading-relaxed">Apollo-inspired spreadsheet virtualization mapped for heavy bulk operations and targeting.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-white/5">
                    <BarChart size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1">Deep Analytics</h3>
                    <p className="text-white/70 text-sm leading-relaxed">Real-time funnel parsing and heat-mapped data aggregation metrics.</p>
                  </div>
                </div>
             </div>
           </div>
        </div>

        {/* Right Side - Interactive Form Zone */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-slate-950 animate-in slide-in-from-right-8 duration-700 relative">
           
           <div className="w-full max-w-sm">
             <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(79,70,229,0.1)]">
                  <LockKeyhole className="text-indigo-400" size={28} />
                </div>
             </div>
             <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight">Access Portal</h2>
                <p className="text-slate-400 text-sm mt-2 font-medium">Authenticate to synchronize your clearance.</p>
             </div>
             
             <LoginForm />
             
             <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-slate-800"></div>
                <span className="px-3 text-xs text-slate-500 font-bold uppercase tracking-widest">Or</span>
                <div className="flex-1 border-t border-slate-800"></div>
             </div>

             <div className="text-center">
               <p className="text-sm font-medium text-slate-500 mb-6">
                 No established identity? <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 font-bold ml-1 transition-colors">Provision Access</Link>
               </p>
               <div className="bg-slate-900 border-l-[3px] border-l-indigo-500 border border-slate-800/60 rounded-lg p-4 text-left shadow-sm">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <ShieldCheck size={12} className="text-indigo-400" />
                    Internal Workspace Accounts
                  </p>
                  <div className="text-xs text-slate-500 space-y-2 font-mono ml-1 font-light tracking-wide">
                    <p>USR: <span className="text-slate-300 font-medium">admin</span> / PIN: <span className="text-slate-300 font-medium">admin123</span> <span className="text-indigo-400 ml-1 text-[10px] tracking-widest uppercase">Exec</span></p>
                    <p>USR: <span className="text-slate-300 font-medium">sales</span> / PIN: <span className="text-slate-300 font-medium">sales123</span> <span className="text-amber-400 ml-1 text-[10px] tracking-widest uppercase">Rep</span></p>
                  </div>
               </div>
             </div>
             <div className="mt-8 text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest font-sans">
                Leadflow Protocol Elements
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
