import Link from 'next/link';
import { Fingerprint, Database, UserPlus } from 'lucide-react';
import SignupForm from './SignupForm';

export default function SignupPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 py-8 md:p-12 bg-[#020617] font-sans overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#020617] rounded-xl flex flex-col lg:flex-row-reverse overflow-clip border border-slate-800/60 shadow-2xl">
        
        {/* Right Side - Marketing Billboard */}
        <div className="hidden lg:flex w-1/2 bg-[#020617] items-center justify-center p-12 py-20 relative overflow-hidden flex-col border-b lg:border-b-0 lg:border-l-[0.5px] border-slate-800/60">
           
           <div className="relative z-10 text-white max-w-lg">
             <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 border border-slate-700 bg-slate-900 rounded-xl shadow-lg flex items-center justify-center">
                 <span className="text-slate-300 font-black tracking-tighter">LF</span>
               </div>
               <span className="font-bold text-slate-500 tracking-widest text-sm uppercase">Join Leadflow</span>
             </div>
             <h1 className="text-4xl font-light mb-4 tracking-tight text-slate-100">Create Your Account</h1>
             <p className="text-lg text-slate-400 mb-10 font-light leading-relaxed">
               Set up your account in seconds to start managing your leads and growing your pipeline.
             </p>
             
             <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#020617] flex items-center justify-center shrink-0 border-[0.5px] border-slate-800 text-slate-300">
                    <Fingerprint size={20} />
                  </div>
                  <div className="pt-1">
                     <h3 className="font-bold text-base mb-1 text-slate-200">Private & Secure</h3>
                     <p className="text-slate-500 text-sm leading-relaxed font-light">Your data is stored securely in your own local environment.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#020617] flex items-center justify-center shrink-0 border-[0.5px] border-slate-800 text-slate-300">
                    <Database size={20} />
                  </div>
                  <div className="pt-1">
                     <h3 className="font-bold text-base mb-1 text-slate-200">Instant Setup</h3>
                     <p className="text-slate-500 text-sm leading-relaxed font-light">Be up and running with full access instantly after registering.</p>
                  </div>
                </div>
             </div>
           </div>
        </div>

        {/* Left Side - Interactive Form Zone */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 py-16 md:p-16 lg:py-20 bg-[#020617] relative">
           <div className="w-full max-w-sm">
             <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#020617] border-[0.5px] border-slate-700 flex items-center justify-center">
                  <UserPlus className="text-indigo-400" size={28} />
                </div>
             </div>
             <div className="text-center mb-10">
                <h2 className="text-3xl font-light text-slate-100 tracking-tight">Sign Up</h2>
                <p className="text-slate-400 text-sm mt-2 font-light">Create a new account for your team.</p>
             </div>
             
             <SignupForm />
             
             <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-slate-800/60"></div>
                <span className="px-3 text-xs text-slate-500 font-bold uppercase tracking-widest">Or</span>
                <div className="flex-1 border-t border-slate-800/60"></div>
             </div>

             <div className="text-center">
               <p className="text-sm font-light text-slate-500">
                 Already have an account? <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-bold ml-1 transition-colors">Log in</Link>
               </p>
             </div>
             <div className="mt-12 text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                © Leadflow CRM
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
