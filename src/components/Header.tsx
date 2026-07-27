import { useState } from 'react';
import { Menu, X, ChevronDown, Binary, ExternalLink } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { PageType, DataAnalysisSubPage, BlogSubPage } from '../types';

interface HeaderProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  analysisSubPage: DataAnalysisSubPage;
  setAnalysisSubPage: (sub: DataAnalysisSubPage) => void;
  blogSubPage: BlogSubPage;
  setBlogSubPage: (sub: BlogSubPage) => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  analysisSubPage,
  setAnalysisSubPage,
  blogSubPage,
  setBlogSubPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'analysis' | 'blog' | null>(null);

  const navigateTo = (page: PageType, analysisSub?: DataAnalysisSubPage, blogSub?: BlogSubPage) => {
    setCurrentPage(page);
    if (analysisSub) setAnalysisSubPage(analysisSub);
    if (blogSub) setBlogSubPage(blogSub);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const isDataAnalysisActive = [
    'data-analysis',
    'data-fetch',
    'data-view',
    'data-preparing',
    'preprocessing',
    'forecasting',
    'evaluation',
    'data-library',
  ].includes(currentPage);

  return (
    <header id="site-header" className="sticky top-0 z-50 w-full border-b border-zinc-200/80 dark:border-white/5 bg-zinc-50/85 dark:bg-[#030303]/85 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo and Domain */}
        <div className="flex items-center gap-3">
          <button 
            id="brand-logo-btn"
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <div className="w-6 h-6 bg-blue-600 rounded-sm flex items-center justify-center transition-transform group-hover:scale-105">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold tracking-tighter text-zinc-900 dark:text-white text-lg">
                quantmetrics
              </span>
            </div>
          </button>
          
          {/* Domain badge (minimalist SaaS dev style) */}
          <a 
            href="https://cryptoquantmetrics.online" 
            target="_blank" 
            referrerPolicy="no-referrer"
            className="hidden md:flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900 text-[10px] font-mono text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors"
          >
            cryptoquantmetrics.online
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>

        {/* Desktop Main Menu */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-6">
          <button
            id="nav-home-btn"
            onClick={() => navigateTo('home')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'home' 
                ? 'text-zinc-900 dark:text-white font-semibold' 
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Home
          </button>

          <button
            id="nav-services-btn"
            onClick={() => navigateTo('services')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'services' 
                ? 'text-blue-600 dark:text-blue-400 font-bold' 
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Services
          </button>

          {/* Data Analysis Dropdown - Overview + All 7 Operation Pages */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('analysis')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              id="nav-analysis-dropdown"
              onClick={() => navigateTo('data-analysis')}
              className={`flex items-center gap-1 font-sans text-sm font-medium transition-colors cursor-pointer ${
                isDataAnalysisActive
                  ? 'text-zinc-900 dark:text-white font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Data Analysis
              <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </button>
            
            {activeDropdown === 'analysis' && (
              <div className="absolute left-0 mt-0 w-56 rounded-lg border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-1 shadow-lg z-50 animate-fade-in">
                <button
                  id="dropdown-overview-btn"
                  onClick={() => navigateTo('data-analysis')}
                  className={`w-full text-left px-3 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'data-analysis'
                      ? 'bg-zinc-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 font-bold'
                      : 'text-zinc-700 dark:text-slate-300 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ★ Services Overview
                </button>
                <div className="my-1 border-t border-zinc-200 dark:border-white/5"></div>
                <button
                  id="dropdown-fetch-btn"
                  onClick={() => navigateTo('data-fetch')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'data-fetch'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ├ 1. data fetch
                </button>
                <button
                  id="dropdown-view-btn"
                  onClick={() => navigateTo('data-view')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'data-view'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ├ 2. data view
                </button>
                <button
                  id="dropdown-preparing-btn"
                  onClick={() => navigateTo('data-preparing')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'data-preparing'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ├ 3. data preparing
                </button>
                <button
                  id="dropdown-preprocessing-btn"
                  onClick={() => navigateTo('preprocessing')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'preprocessing'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ├ 4. preprocessing
                </button>
                <button
                  id="dropdown-forecasting-btn"
                  onClick={() => navigateTo('forecasting')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'forecasting'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ├ 5. forecasting
                </button>
                <button
                  id="dropdown-evaluation-btn"
                  onClick={() => navigateTo('evaluation')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'evaluation'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  ├ 6. evaluation
                </button>
                <button
                  id="dropdown-library-btn"
                  onClick={() => navigateTo('data-library')}
                  className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    currentPage === 'data-library'
                      ? 'bg-zinc-100 dark:bg-white/5 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  └ 7. data library
                </button>
              </div>
            )}
          </div>

          <button
            id="nav-docs-btn"
            onClick={() => navigateTo('docs')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'docs'
                ? 'text-zinc-900 dark:text-white font-semibold'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Docs
          </button>

          {/* Blog Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveDropdown('blog')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              id="nav-blog-dropdown"
              onClick={() => navigateTo('blog', undefined, 'all')}
              className={`flex items-center gap-1 font-sans text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'blog'
                  ? 'text-zinc-900 dark:text-white font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Blog
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            
            {activeDropdown === 'blog' && (
              <div className="absolute left-0 mt-0 w-48 rounded-lg border border-zinc-200 dark:border-white/5 bg-white dark:bg-[#0E0E11] p-1 shadow-lg z-50 animate-fade-in">
                <button
                  id="dropdown-blog-all-btn"
                  onClick={() => navigateTo('blog', undefined, 'all')}
                  className="w-full text-left px-3 py-2 rounded-md text-xs font-mono text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                >
                  all posts
                </button>
                <button
                  id="dropdown-blog-science-btn"
                  onClick={() => navigateTo('blog', undefined, 'science')}
                  className="w-full text-left px-3 py-2 rounded-md text-xs font-mono text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                >
                  # science
                </button>
                <button
                  id="dropdown-blog-tech-btn"
                  onClick={() => navigateTo('blog', undefined, 'tech')}
                  className="w-full text-left px-3 py-2 rounded-md text-xs font-mono text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                >
                  # tech
                </button>
                <button
                  id="dropdown-blog-finance-btn"
                  onClick={() => navigateTo('blog', undefined, 'finance')}
                  className="w-full text-left px-3 py-2 rounded-md text-xs font-mono text-zinc-600 dark:text-slate-400 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                >
                  # finance
                </button>
              </div>
            )}
          </div>

          <button
            id="nav-contact-btn"
            onClick={() => navigateTo('contact')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'contact'
                ? 'text-zinc-900 dark:text-white font-semibold'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right side controls (ThemeToggle + MobileMenuToggle) */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div id="mobile-nav" className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3 transition-colors">
          <div className="flex flex-col gap-2">
            <button
              id="mobile-nav-home"
              onClick={() => navigateTo('home')}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'home' ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Home
            </button>
            
            <button
              id="mobile-nav-services"
              onClick={() => navigateTo('services')}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'services' ? 'bg-zinc-100 dark:bg-zinc-900 text-blue-600 dark:text-blue-400 font-bold' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              ★ Services & Architecture Overview
            </button>
            
            <div className="border-l-2 border-zinc-200 dark:border-zinc-850 ml-2 pl-2 flex flex-col gap-1">
              <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest px-3 py-1">
                Data Analysis Operations
              </div>
              <button
                id="mobile-nav-overview"
                onClick={() => navigateTo('data-analysis')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'data-analysis' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-blue-600 dark:text-blue-400 font-bold' 
                    : 'text-zinc-600 dark:text-zinc-300'
                }`}
              >
                ★ Services Overview
              </button>
              <button
                id="mobile-nav-fetch"
                onClick={() => navigateTo('data-fetch')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'data-fetch' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ 1. data fetch
              </button>
              <button
                id="mobile-nav-view"
                onClick={() => navigateTo('data-view')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'data-view' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ 2. data view
              </button>
              <button
                id="mobile-nav-preparing"
                onClick={() => navigateTo('data-preparing')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'data-preparing' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ 3. data preparing
              </button>
              <button
                id="mobile-nav-preprocessing"
                onClick={() => navigateTo('preprocessing')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'preprocessing' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ 4. preprocessing
              </button>
              <button
                id="mobile-nav-forecasting"
                onClick={() => navigateTo('forecasting')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'forecasting' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ 5. forecasting
              </button>
              <button
                id="mobile-nav-evaluation"
                onClick={() => navigateTo('evaluation')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'evaluation' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ 6. evaluation
              </button>
              <button
                id="mobile-nav-library"
                onClick={() => navigateTo('data-library')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'data-library' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                └ 7. data library
              </button>
            </div>

            <button
              id="mobile-nav-docs"
              onClick={() => navigateTo('docs')}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'docs' ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Docs
            </button>

            <div className="border-l-2 border-zinc-200 dark:border-zinc-850 ml-2 pl-2 flex flex-col gap-1">
              <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest px-3 py-1">
                Blog Topics
              </div>
              <button
                id="mobile-nav-blog-all"
                onClick={() => navigateTo('blog', undefined, 'all')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'blog' && blogSubPage === 'all' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ all posts
              </button>
              <button
                id="mobile-nav-blog-science"
                onClick={() => navigateTo('blog', undefined, 'science')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'blog' && blogSubPage === 'science' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ # science
              </button>
              <button
                id="mobile-nav-blog-tech"
                onClick={() => navigateTo('blog', undefined, 'tech')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'blog' && blogSubPage === 'tech' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                ├ # tech
              </button>
              <button
                id="mobile-nav-blog-finance"
                onClick={() => navigateTo('blog', undefined, 'finance')}
                className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-mono ${
                  currentPage === 'blog' && blogSubPage === 'finance' 
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' 
                    : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                └ # finance
              </button>
            </div>

            <button
              id="mobile-nav-contact"
              onClick={() => navigateTo('contact')}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'contact' ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Contact
            </button>
          </div>
          
          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-center">
            <span className="text-[10px] font-mono text-zinc-400">
              cryptoquantmetrics.online
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
