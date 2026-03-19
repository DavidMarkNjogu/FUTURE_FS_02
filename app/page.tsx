import Link from 'next/link';
import { ArrowRight, BarChart3, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-8 overflow-hidden relative">
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-5xl text-center space-y-8 z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4 cursor-default">
          <Zap size={16} />
          <span className="text-sm font-medium tracking-wide">Leadflow 2.0 is live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Turn Conversations into <br/>
          <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">Conversions</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          The ultimate SaaS CRM designed for elite teams. Effortlessly manage your pipeline, schedule follow-ups, and hit your quotas with our ultra-fast dashboard.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link 
            href="/login" 
            className="flex items-center gap-2 bg-[#10b981] hover:bg-emerald-400 text-black px-8 py-4 rounded-xl font-bold transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] hover:-translate-y-1"
          >
            Access Dashboard <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-24 text-left">
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex flex-col backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="bg-emerald-500/10 w-fit p-3 rounded-xl border border-emerald-500/20 mb-6">
              <Users className="text-emerald-400" size={24} />
            </div>
            <h3 className="font-bold text-xl mb-2">Smart Contacts</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Deep integration with your lead sources dynamically directly linked to your business model.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex flex-col backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="bg-emerald-500/10 w-fit p-3 rounded-xl border border-emerald-500/20 mb-6">
              <Zap className="text-emerald-400" size={24} />
            </div>
            <h3 className="font-bold text-xl mb-2">Lightning Fast</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Server actions built natively on Next.js 15 App Router enabling zero-latency RPC mutations.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl flex flex-col backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="bg-emerald-500/10 w-fit p-3 rounded-xl border border-emerald-500/20 mb-6">
              <BarChart3 className="text-emerald-400" size={24} />
            </div>
            <h3 className="font-bold text-xl mb-2">Pipeline Analytics</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Track your business conversions and intelligently segment lead progression on one screen.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
