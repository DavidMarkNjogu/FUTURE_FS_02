import Link from 'next/link';
import { LayoutDashboard, Users, Calendar, Settings, LogOut, Search, UserCircle, Menu } from 'lucide-react';
import { cookies } from 'next/headers';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const role = (await cookies()).get('admin_role')?.value || 'executive';

  return (
    <div className="flex h-screen bg-[#020617] font-sans text-slate-300 antialiased overflow-hidden selection:bg-indigo-500/30">
      
      {/* 64px Super-Slim Vertical Sidebar */}
      <aside className="w-16 bg-[#020617] border-r border-slate-800/60 flex flex-col items-center py-6 shrink-0 z-40 transition-all shadow-xl">
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold text-white mb-8 border border-indigo-500/50 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
          LF
        </div>
        
        <nav className="flex-1 w-full flex flex-col gap-6 items-center">
          <Link href="/dashboard" title="Command Center" className="p-2.5 rounded-lg border border-transparent hover:bg-indigo-500/10 hover:border-indigo-500/30 text-slate-500 hover:text-indigo-400 transition-all flex items-center justify-center group relative cursor-pointer">
            <LayoutDashboard size={20} strokeWidth={1.5} />
          </Link>
          <Link href="/dashboard/leads" title="Lead Matrix" className="p-2.5 rounded-lg border border-transparent hover:bg-slate-800/80 hover:border-slate-700/60 text-slate-500 hover:text-slate-300 transition-all flex items-center justify-center group relative cursor-pointer">
            <Users size={20} strokeWidth={1.5} />
          </Link>
          <Link href="/dashboard/calendar" title="Pipeline Calendar" className="p-2.5 rounded-lg border border-transparent hover:bg-slate-800/80 hover:border-slate-700/60 text-slate-500 hover:text-slate-300 transition-all flex items-center justify-center group relative cursor-pointer">
            <Calendar size={20} strokeWidth={1.5} />
          </Link>
          {role === 'executive' && (
             <Link href="/dashboard/settings" title="System Configuration" className="p-2.5 rounded-lg border border-transparent hover:bg-slate-800/80 hover:border-slate-700/60 text-slate-500 hover:text-slate-300 transition-all flex items-center justify-center group relative cursor-pointer">
               <Settings size={20} strokeWidth={1.5} />
             </Link>
          )}
        </nav>

        <form action="/login">
          <button title="Disconnect" className="p-2.5 rounded-lg border border-transparent hover:bg-red-500/10 hover:border-red-500/30 text-slate-600 hover:text-red-400 transition-all flex items-center justify-center group cursor-pointer mt-auto">
            <LogOut size={20} strokeWidth={1.5} />
          </button>
        </form>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative bg-[#020617] isolate">
        
        {/* Fixed Thin Top Header */}
        <header className="h-[52px] border-b border-slate-800/60 bg-[#020617]/80 backdrop-blur-md flex items-center justify-between px-6 z-30 shrink-0">
           <div className="flex items-center gap-3 w-1/3 min-w-[280px]">
              <div className="flex items-center gap-2 w-full bg-slate-900 border border-slate-800/80 rounded px-2.5 py-1.5 text-slate-500 hover:border-slate-700 transition-colors shadow-sm cursor-text group">
                 <Search size={14} className="group-hover:text-indigo-400 transition-colors" strokeWidth={2} />
                 <span className="text-[11px] font-light tracking-wide text-slate-400">Search structures...</span>
                 <div className="ml-auto flex items-center gap-1 opacity-80">
                    <span className="text-[9px] px-1.5 py-0.5 rounded border border-slate-800/60 font-mono text-slate-400 bg-slate-950">Cmd</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded border border-slate-800/60 font-mono text-slate-400 bg-slate-950">K</span>
                 </div>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-7 h-7 rounded border border-slate-800 bg-slate-900 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors cursor-pointer group">
                 <UserCircle size={14} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
              </div>
           </div>
        </header>

        {/* Scrollable Document Core */}
        <div className="flex-1 overflow-y-auto w-full custom-scrollbar relative">
           {children}
        </div>
      </main>
    </div>
  );
}
