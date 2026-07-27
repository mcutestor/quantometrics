import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import ServicesSection from './components/ServicesSection';
import DataAnalysisSection from './components/DataAnalysisSection';
import DocsSection from './components/DocsSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import TermsSection from './components/TermsSection';
import CopyrightSection from './components/CopyrightSection';

import { PageType, DataAnalysisSubPage, BlogSubPage } from './types';
import { X, Scale, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [analysisSubPage, setAnalysisSubPage] = useState<DataAnalysisSubPage>('data-preparing');
  const [blogSubPage, setBlogSubPage] = useState<BlogSubPage>('all');
  
  // Modal states for footer sub-links
  const [activeModal, setActiveModal] = useState<'terms' | 'copyright' | null>(null);

  // Sync window hash or simply scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [currentPage]);

  const handleOpenModal = (type: 'terms' | 'copyright') => {
    setActiveModal(type);
  };

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-[#09090B] text-zinc-950 dark:text-slate-300 transition-colors duration-200">
      
      {/* 1. Universal Top Navigation Bar */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        analysisSubPage={analysisSubPage}
        setAnalysisSubPage={setAnalysisSubPage}
        blogSubPage={blogSubPage}
        setBlogSubPage={setBlogSubPage}
      />

      {/* 2. Main Page Render router block */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeSection 
            onNavigateToPage={handleNavigate}
            setAnalysisSubPage={setAnalysisSubPage}
          />
        )}

        {currentPage === 'services' && (
          <ServicesSection onNavigate={handleNavigate} />
        )}

        {(currentPage === 'data-analysis' ||
          currentPage === 'data-fetch' ||
          currentPage === 'data-view' ||
          currentPage === 'data-preparing' ||
          currentPage === 'preprocessing' ||
          currentPage === 'forecasting' ||
          currentPage === 'evaluation' ||
          currentPage === 'data-library') && (
          <DataAnalysisSection
            activeSubPage={
              currentPage === 'data-analysis' ? analysisSubPage : (currentPage as DataAnalysisSubPage)
            }
            setActiveSubPage={(sub) => {
              setAnalysisSubPage(sub);
              setCurrentPage(sub);
            }}
          />
        )}

        {currentPage === 'docs' && (
          <DocsSection />
        )}

        {currentPage === 'blog' && (
          <BlogSection
            activeSubPage={blogSubPage}
            setActiveSubPage={setBlogSubPage}
          />
        )}

        {currentPage === 'contact' && (
          <ContactSection />
        )}

        {currentPage === 'terms' && (
          <TermsSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'copyright' && (
          <CopyrightSection onNavigate={handleNavigate} />
        )}
      </main>

      {/* 3. Footer conforming directly to instructions */}
      <Footer
        setCurrentPage={setCurrentPage}
        setAnalysisSubPage={setAnalysisSubPage}
        setBlogSubPage={setBlogSubPage}
        onOpenModal={handleOpenModal}
      />

      {/* 4. Terms and Copyright overlays */}
      {activeModal && (
        <div 
          id="modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div 
            id="modal-content-card"
            className="w-full max-w-lg rounded-xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] shadow-2xl p-6 relative animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="modal-close-btn"
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-1 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              title="Close modal"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Terms of Service Modal view */}
            {activeModal === 'terms' ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                  <Scale className="w-5 h-5 text-amber-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                    Terms of Service & API Fair Use
                  </h3>
                </div>
                <div className="text-xs font-mono text-zinc-500 space-y-3 leading-relaxed">
                  <p>
                    <strong>1. Quantitative Sandbox Usage:</strong> quantmetrics reserves the right to rate-limit raw socket telemetry streams if clients exceed 1,000,000 requests/day without custom contract keys.
                  </p>
                  <p>
                    <strong>2. Proprietary Algorithms:</strong> All models, specifically our sequence LSTM regressors, are properties of quantmetrics and protected by international intellectual laws. Model parameters and weight binaries downloaded under individual developer quotas remain verified on S3 buckets.
                  </p>
                  <p>
                    <strong>3. Financial Disclaimer:</strong> quantmetrics computes simulated backtests and predictive curves for historical observation only. Nothing on cryptoquantmetrics.online constitutes financial advice. Past performance does not guarantee future transaction success.
                  </p>
                </div>
              </div>
            ) : (
              /* Copyright Modal view */
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                    Copyright & Registry Attributions
                  </h3>
                </div>
                <div className="text-xs font-mono text-zinc-500 space-y-3 leading-relaxed">
                  <p>
                    All modules, design interfaces, and documentation assets are Copyright © {new Date().getFullYear()} quantmetrics.
                  </p>
                  <p>
                    <strong>Registered Domain:</strong> cryptoquantmetrics.online
                  </p>
                  <p>
                    High-frequency tick feeds, aggregate spreads, and market depth indices are compiled in cooperation with public distributed ledger nodes and API tick adapters.
                  </p>
                  <p>
                    For licensing inquiries or proprietary deployments, please establish secure channels with our communications desk at <strong>legal@cryptoquantmetrics.online</strong>.
                  </p>
                </div>
              </div>
            )}

            <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800 text-right">
              <button
                id="modal-confirm-btn"
                onClick={() => setActiveModal(null)}
                className="px-4 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-mono text-xs cursor-pointer"
              >
                close prompt
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
