import { ShieldCheck, ArrowLeft, Globe, Database, Code, Mail } from 'lucide-react';
import { PageType } from '../types';

interface CopyrightSectionProps {
  onNavigate: (page: PageType) => void;
}

export default function CopyrightSection({ onNavigate }: CopyrightSectionProps) {
  return (
    <div className="bg-transparent min-h-screen text-zinc-950 dark:text-slate-300 transition-colors py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Navigation Breadcrumb / Back Button */}
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/5 pb-6">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0E0E11] text-xs font-mono text-zinc-600 dark:text-slate-300 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <Globe className="w-3.5 h-3.5 text-blue-500" />
            <span>DOMAIN: cryptoquantmetrics.online</span>
          </div>
        </div>

        {/* Page Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>INTELLECTUAL PROPERTY & ATTRIBUTIONS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Copyright & Registry Attributions
          </h1>
          <p className="text-sm text-zinc-600 dark:text-slate-400 max-w-3xl leading-relaxed font-sans">
            Official copyright statement, registered domain ownership details, open-source attributions, and data provider licensing for quantmetrics.
          </p>
        </div>

        {/* Core Copyright Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-2 space-y-8">
            
            {/* Section 1 */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-emerald-500/10 text-emerald-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-mono">
                  Copyright Notice © {new Date().getFullYear()} quantmetrics
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed font-sans">
                All platform interfaces, software source codes, algorithmic models, dataset schema structures, brand designs, and documentation hosted on <strong>cryptoquantmetrics.online</strong> are Copyright © {new Date().getFullYear()} quantmetrics. All rights reserved.
              </p>
              <div className="p-3 rounded bg-zinc-50 dark:bg-[#121217] border border-zinc-200 dark:border-white/5 text-xs font-mono text-zinc-500">
                Unauthorized reproduction, copying, mirroring, or repackaging of these digital assets without prior explicit authorization is prohibited.
              </div>
            </div>

            {/* Section 2 */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-blue-500/10 text-blue-500">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-mono">
                  Data Feeds & Market Data Attributions
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed font-sans">
                quantmetrics aggregates raw market feeds from distributed exchange websockets and public REST APIs for research benchmarking:
              </p>
              <ul className="space-y-2 text-xs font-mono text-zinc-600 dark:text-slate-400 pl-4 border-l-2 border-blue-500/30">
                <li>• Public cryptocurrency tick feeds and order depth metrics provided via public market APIs.</li>
                <li>• Reference indices, volatility estimates, and funding rate streams are generated using open quantitative standards.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-purple-500/10 text-purple-500">
                  <Code className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-mono">
                  Open-Source Libraries & Acknowledgments
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed font-sans">
                We gratefully acknowledge the open-source libraries that make high-performance browser analytics possible, including React, Tailwind CSS, Lucide Icons, and Recharts.
              </p>
            </div>

          </div>

          {/* Sidebar Info Card */}
          <div className="space-y-6">
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm font-mono text-xs">
              <h4 className="font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Domain Record
              </h4>
              <div className="space-y-2 text-zinc-600 dark:text-slate-400">
                <div>
                  <span className="text-zinc-400">Primary Domain:</span>
                  <div className="font-bold text-zinc-900 dark:text-white">cryptoquantmetrics.online</div>
                </div>
                <div>
                  <span className="text-zinc-400">Status:</span>
                  <div className="text-emerald-500 font-bold">VERIFIED & ACTIVE</div>
                </div>
                <div>
                  <span className="text-zinc-400">Suite Type:</span>
                  <div>Quantitative Analytics & ML Engine</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-zinc-100/60 dark:bg-[#0A0A0D] p-6 space-y-4">
              <h4 className="text-xs font-mono font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-500" />
                <span>Licensing Inquiries</span>
              </h4>
              <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                For permissions or custom white-label deployments, contact our legal team directly.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-2 px-3 rounded bg-zinc-900 dark:bg-white dark:text-zinc-950 text-white hover:bg-zinc-800 font-mono text-xs font-bold transition-colors cursor-pointer text-center"
              >
                Reach Contact Desk
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
