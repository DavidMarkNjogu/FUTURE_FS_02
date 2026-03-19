import Link from 'next/link';
import { ShieldAlert, Fingerprint, Database, UserPlus } from 'lucide-react';
import SignupForm from './SignupForm';

export default function SignupPage() {
  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 xl:p-[60px] overflow-hidden bg-[#020617] fixed inset-0 font-sans">
      <div className="h-full bg-slate-900/50 rounded-xl flex flex-col lg:flex-row-reverse overflow-hidden border border-slate-800/60 shadow-2xl backdrop-blur-xl animate-in fade-in duration-500">
        
        {/* Right Side - Marketing Billboard */}
        <div className="hidden lg:flex w-1/2 bg-[#020617] items-center justify-center p-12 relative overflow-hidden flex-col">
           <div className="absolute inset-0 bg-indigo-900/5"></div>
           <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
           
           <div className="relative z-10 text-white max-w-lg">
             <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 border border-slate-700 bg-slate-900 rounded-xl shadow-lg flex items-center justify-center">
                 <span className="text-slate-300 font-black tracking-tighter">LF</span>
               </div>
               <span className="font-bold text-slate-600 tracking-widest text-sm uppercase">Workspace Registry</span>
             </div>
             <h1 className="text-4xl font-extrabold mb-4 tracking-tight text-slate-100">Establish Clearance</h1>
             <p className="text-lg text-slate-400 mb-10 font-medium leading-relaxed">
               Deploy native mapping credentials securely hitting the `admins` protocol locally isolating internal configurations.
             </p>
             
             <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-slate-800 text-slate-300">
                    <Fingerprint size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1 text-slate-200">Local Encryption</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">Data strictly maps structurally into your MySQL environment independently bypassing generic dummy schemas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-slate-800 text-slate-300">
                    <Database size={20} />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-base mb-1 text-slate-200">Instance Interactivity</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">Immediate synchronous bounds applying role parameters mapping the UI instantly post-creation.</p>
                  </div>
                </div>
             </div>
           </div>
        </div>

        {/* Left Side - Interactive Form Zone */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-slate-900/80 animate-in slide-in-from-left-8 duration-700 relative">
           <div className="w-full max-w-sm">
             <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow-xl">
                  <UserPlus className="text-indigo-400" size={28} />
                </div>
             </div>
             <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight">Identity Pipeline</h2>
                <p className="text-slate-400 text-sm mt-2 font-medium">Provision boundaries for a new workspace member.</p>
             </div>
             
             <SignupForm />
             
             <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-slate-800"></div>
                <span className="px-3 text-xs text-slate-500 font-bold uppercase tracking-widest">Or</span>
                <div className="flex-1 border-t border-slate-800"></div>
             </div>

             <div className="text-center">
               <p className="text-sm font-medium text-slate-500">
                 Identity already established? <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-bold ml-1 transition-colors">Authenticate</Link>
               </p>
             </div>
             <div className="mt-12 text-center text-xs text-slate-600 font-bold uppercase tracking-widest">
                © Leadflow User Configuration Settings
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
