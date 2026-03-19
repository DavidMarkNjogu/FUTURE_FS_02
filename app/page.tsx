import Link from 'next/link';
import { ArrowRight, BarChart3, Users, Zap, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] text-[#0f172a] font-sans flex flex-col">

      {/* ── Nav ──────────────────────────────────────────────────────── */}
      <nav className="w-full flex justify-between items-center px-8 md:px-16 py-5 max-w-7xl mx-auto border-b border-black/5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-md">LF</div>
          <span className="font-extrabold text-lg tracking-tight text-slate-900">LeadFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-500">
          <Link href="#features" className="hover:text-slate-900 transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</Link>
          <Link href="/signup" className="hover:text-slate-900 transition-colors">Sign up free</Link>
        </div>
        <Link
          href="/login"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-md transition-all hover:-translate-y-0.5 hover:shadow-indigo-200 hover:shadow-lg"
        >
          Sign in →
        </Link>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          Now in open beta
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.05] text-slate-900 mb-6">
          From Conversation<br />
          <span className="text-indigo-600">to Conversion.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 font-normal max-w-2xl leading-relaxed mb-10">
          LeadFlow is the CRM built for modern sales teams. Track every lead, close more deals, and never let another opportunity slip through the cracks.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/signup"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-full text-sm font-bold shadow-lg hover:shadow-indigo-200 hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-2"
          >
            Get started free <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
          <Link
            href="/login"
            className="text-slate-600 hover:text-slate-900 text-sm font-semibold flex items-center gap-1.5 transition-colors"
          >
            Already have an account? Sign in
          </Link>
        </div>
      </section>

      {/* ── Feature grid ─────────────────────────────────────────────── */}
      <section id="features" className="bg-white border-t border-b border-[#e9ecef] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 text-center mb-4">Why LeadFlow</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 text-center mb-16">
            Everything your sales team needs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Users size={24} strokeWidth={1.5} className="text-indigo-600" />,
                title: 'Smart Contact Management',
                desc: 'Organise every lead with rich contact profiles, custom notes, and a full activity timeline.',
                stat: '2×', statLabel: 'faster follow-ups'
              },
              {
                icon: <BarChart3 size={24} strokeWidth={1.5} className="text-emerald-600" />,
                title: 'Live Analytics',
                desc: 'See your pipeline health at a glance — conversion rates, lead sources, and revenue trends.',
                stat: '30%', statLabel: 'revenue increase'
              },
              {
                icon: <Zap size={24} strokeWidth={1.5} className="text-amber-500" />,
                title: 'One-click Actions',
                desc: 'Call, email, or schedule a meeting directly from the lead grid. No switching tabs.',
                stat: '20%', statLabel: 'less admin work'
              },
            ].map((f) => (
              <div key={f.title} className="bg-[#f8f9fa] border border-[#e9ecef] rounded-3xl p-8 hover:shadow-md transition-shadow">
                <div className="mb-6">{f.icon}</div>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{f.stat}</p>
                <p className="text-sm font-semibold text-slate-500 mb-4">{f.statLabel}</p>
                <h3 className="text-base font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Up and running in minutes
          </h2>
          <p className="text-slate-500 text-base mb-16">No setup complexity. No engineering required.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { step: '01', title: 'Create your account', desc: 'Sign up and invite your team in under 60 seconds.' },
              { step: '02', title: 'Add your leads',       desc: 'Import a CSV or add contacts manually — your choice.' },
              { step: '03', title: 'Start closing',        desc: 'Use the pipeline to track progress and act at the right moment.' },
            ].map((s) => (
              <div key={s.step} className="flex flex-col gap-3">
                <span className="text-4xl font-extrabold text-slate-100">{s.step}</span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} strokeWidth={1.5} className="text-indigo-500" />
                  <h3 className="font-bold text-slate-900 text-sm">{s.title}</h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-indigo-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ready to grow your pipeline?
          </h2>
          <p className="text-indigo-200 text-base mb-10 font-medium">
            Join teams already using LeadFlow to close more deals, faster.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-8 py-3.5 rounded-full text-sm shadow-lg transition-all hover:-translate-y-0.5"
          >
            Start for free — no credit card needed <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="py-8 px-6 border-t border-[#e9ecef] bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <span className="font-semibold text-slate-600">LeadFlow</span>
          <span>© {new Date().getFullYear()} LeadFlow. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-slate-700 transition-colors">Sign in</Link>
            <Link href="/signup" className="hover:text-slate-700 transition-colors">Sign up</Link>
          </div>
        </div>
      </footer>

    </main>
  );
}
