import { Settings2 } from 'lucide-react';

export default function SettingsDashboard() {
  return (
    <div className="p-8 md:p-12 w-full max-w-4xl mx-auto text-slate-100">
      <div className="mb-12 border-b border-slate-800 pb-8 flex items-center gap-4">
        <Settings2 size={32} className="text-indigo-500" />
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">System Configuration</h1>
          <p className="text-slate-400 font-medium">Manage OAuth tokens, API parameters, and environment logic.</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-slate-900 px-8 py-10 rounded-3xl border border-slate-800 shadow-2xl elevation-subtle relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 blur-3xl pointer-events-none"></div>
           <h3 className="font-bold text-xl mb-4 text-slate-100">Meeting Platform Integrations</h3>
           <p className="text-sm text-slate-400 mb-8 leading-relaxed max-w-2xl font-medium">
             Select your preferred video streaming platform for Quick Actions inside the Lead Grid. Note: Google Meet connects directly securely, Zoom requires strict OAuth parameters bound in your root environment variables.
           </p>
           
           <div className="flex flex-col sm:flex-row gap-5">
             <label className="flex items-center gap-4 px-6 py-5 bg-slate-950 border border-indigo-500/50 rounded-2xl cursor-pointer hover:border-indigo-500 transition-colors flex-1 shadow-inner">
                <input type="radio" name="platform" defaultChecked className="accent-indigo-500 w-5 h-5" />
                <span className="font-bold text-lg">Google Meet</span>
             </label>
             <label className="flex items-center gap-4 px-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl cursor-pointer hover:border-slate-700 transition-colors flex-1 opacity-50 grayscale">
                <input type="radio" name="platform" disabled className="accent-indigo-500 w-5 h-5" />
                <span className="font-bold text-lg">Zoom API <span className="text-xs ml-2 bg-slate-800 px-2 py-0.5 rounded text-slate-400">Locked</span></span>
             </label>
           </div>
        </div>

        <div className="bg-slate-900 px-8 py-10 rounded-3xl border border-slate-800 shadow-2xl elevation-subtle relative overflow-hidden">
           <h3 className="font-bold text-xl mb-4 text-slate-100">Google Places Context</h3>
           <p className="text-sm text-slate-400 mb-8 leading-relaxed max-w-2xl font-medium">
             Bind your Google Places API Key to actively deploy map booking and regional selection modalities inside the LeadDrawer.
           </p>
           <div className="relative">
             <input type="text" className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 pl-12 outline-none font-mono text-sm text-slate-500 focus:border-indigo-500 opacity-70 cursor-not-allowed" value="GOOGLE_PLACES_API_KEY=*********" disabled />
             <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-slate-700"></div>
           </div>
        </div>
      </div>
    </div>
  );
}
