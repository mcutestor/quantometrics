import { Scale, ArrowLeft, Shield, FileText, CheckCircle2, AlertTriangle, Mail } from 'lucide-react';
import { PageType } from '../types';

interface TermsSectionProps {
  onNavigate: (page: PageType) => void;
}

export default function TermsSection({ onNavigate }: TermsSectionProps) {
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
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>LAST UPDATED: JULY 2026</span>
          </div>
        </div>

        {/* Page Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-mono">
            <Scale className="w-3.5 h-3.5" />
            <span>LEGAL DOCUMENTATION & POLICIES</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Terms of Service & API Fair Use
          </h1>
          <p className="text-sm text-zinc-600 dark:text-slate-400 max-w-3xl leading-relaxed font-sans">
            Please read these Terms of Service carefully before utilizing quantmetrics developer tools, data feeds, sequence prediction engines, or backtesting frameworks on cryptoquantmetrics.online.
          </p>
        </div>

        {/* Core Terms Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Legal Sections (2 cols) */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Section 1 */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-blue-500/10 text-blue-500">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-mono">
                  1. Quantitative Sandbox Usage & API Limits
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed font-sans">
                quantmetrics provides real-time and historical cryptocurrency tick ingestion, preprocessing pipelines, and machine learning simulation environments. Standard sandbox keys are limited to 100,000 requests/day per registered domain or IP address.
              </p>
              <ul className="space-y-2 text-xs font-mono text-zinc-600 dark:text-slate-400 pl-4 border-l-2 border-blue-500/30">
                <li>• Automated scraping or hammering socket endpoints without rate control will result in automatic IP throttling.</li>
                <li>• High-frequency tick streaming requires dedicated API tokens issued through our enterprise gateway.</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-amber-500/10 text-amber-500">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-mono">
                  2. Proprietary Machine Learning Models
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed font-sans">
                All model architecture specifications (LSTM regressors, XGBoost gradient boosters, ARIMA baseline models) and pretrained weights served through quantmetrics remain the intellectual property of quantmetrics and cryptoquantmetrics.online.
              </p>
              <div className="p-3 rounded bg-zinc-50 dark:bg-[#121217] border border-zinc-200 dark:border-white/5 text-xs font-mono text-zinc-500">
                Notice: Reverse engineering binary weight artifacts or redistributing model weights without written permission is strictly prohibited.
              </div>
            </div>

            {/* Section 3 */}
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-emerald-500/10 text-emerald-500">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-mono">
                  3. Financial Disclaimer & Risk Notice
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed font-sans">
                quantmetrics outputs simulated backtests, signal calculations, and probabilistic forecast curves for historical research and educational evaluation only. Nothing provided on cryptoquantmetrics.online constitutes financial, investment, or legal advice.
              </p>
              <div className="flex items-start gap-2.5 p-3 rounded bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-mono">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Trading cryptocurrency and derivative assets involves substantial financial risk. Past backtest results do not guarantee future live execution performance.</span>
              </div>
            </div>

          </div>

          {/* Sidebar Info Card (1 col) */}
          <div className="space-y-6">
            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-6 space-y-4 shadow-sm">
              <h4 className="text-xs font-mono font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Summary Overview
              </h4>
              <div className="space-y-3 text-xs font-mono text-zinc-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Free Sandbox Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Persistent Local Storage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Open API Standards</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-white/5 bg-zinc-100/60 dark:bg-[#0A0A0D] p-6 space-y-4">
              <h4 className="text-xs font-mono font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <span>Legal Assistance</span>
              </h4>
              <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                Have questions regarding custom commercial licensing, institutional data streams, or API compliance?
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-2 px-3 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-colors cursor-pointer text-center"
              >
                Contact Legal Team
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
