import { PageType, DataAnalysisSubPage, BlogSubPage } from '../types';
import { Binary, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
  setAnalysisSubPage: (sub: DataAnalysisSubPage) => void;
  setBlogSubPage: (sub: BlogSubPage) => void;
  onOpenModal: (type: 'terms' | 'copyright') => void;
}

export default function Footer({
  setCurrentPage,
  setAnalysisSubPage,
  setBlogSubPage,
  onOpenModal,
}: FooterProps) {
  
  const handleNav = (page: PageType, analysisSub?: DataAnalysisSubPage, blogSub?: BlogSubPage) => {
    setCurrentPage(page);
    if (analysisSub) setAnalysisSubPage(analysisSub);
    if (blogSub) setBlogSubPage(blogSub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="border-t border-zinc-200 dark:border-white/5 bg-zinc-100/50 dark:bg-[#070709] text-zinc-600 dark:text-slate-400 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Column 1: Home */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-600 rounded-sm flex items-center justify-center text-white">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <span className="font-sans font-extrabold tracking-tighter text-zinc-900 dark:text-white text-base">
              quantmetrics
            </span>
          </div>
          <p className="text-xs text-zinc-500 max-w-xs font-sans leading-relaxed">
            Minimalist SaaS developer suite for high-frequency trading simulation, machine learning modeling, and quantitative metrics computation.
          </p>
          <ul className="space-y-2 pt-2">
            <li>
              <button
                id="footer-home-link"
                onClick={() => handleNav('home')}
                className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
              >
                home <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
            <li>
              <button
                id="footer-services-link"
                onClick={() => handleNav('services')}
                className="text-xs font-mono text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                ★ services & architecture <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2: Data Analysis (Overview + All 7 Operations) */}
        <div>
          <h4 
            onClick={() => handleNav('data-analysis')}
            className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-300 uppercase tracking-widest mb-4 cursor-pointer hover:text-zinc-500"
          >
            data analysis
          </h4>
          <ul className="space-y-2 text-xs font-mono">
            <li>
              <button
                id="footer-overview-link"
                onClick={() => handleNav('data-analysis')}
                className="text-blue-600 dark:text-blue-400 font-bold hover:underline transition-colors cursor-pointer text-left flex items-center gap-1"
              >
                ★ Services Overview <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
            <li>
              <button
                id="footer-fetch-link"
                onClick={() => handleNav('data-fetch')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                ├ 1. data fetch
              </button>
            </li>
            <li>
              <button
                id="footer-view-link"
                onClick={() => handleNav('data-view')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                ├ 2. data view
              </button>
            </li>
            <li>
              <button
                id="footer-preparing-link"
                onClick={() => handleNav('data-preparing')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                ├ 3. data preparing
              </button>
            </li>
            <li>
              <button
                id="footer-preprocessing-link"
                onClick={() => handleNav('preprocessing')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                ├ 4. preprocessing
              </button>
            </li>
            <li>
              <button
                id="footer-forecasting-link"
                onClick={() => handleNav('forecasting')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                ├ 5. forecasting
              </button>
            </li>
            <li>
              <button
                id="footer-evaluation-link"
                onClick={() => handleNav('evaluation')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                ├ 6. evaluation
              </button>
            </li>
            <li>
              <button
                id="footer-library-link"
                onClick={() => handleNav('data-library')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                └ 7. data library
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Company & Legal Pages */}
        <div>
          <h4 
            onClick={() => handleNav('contact')}
            className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-300 uppercase tracking-widest mb-4 cursor-pointer hover:text-zinc-500"
          >
            company & legal
          </h4>
          <ul className="space-y-2 text-xs font-mono">
            <li>
              <button
                id="footer-contact-link"
                onClick={() => handleNav('contact')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1"
              >
                ├ contact page <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
            <li>
              <button
                id="footer-terms-link"
                onClick={() => handleNav('terms')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1"
              >
                ├ terms of service <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
            <li>
              <button
                id="footer-copyright-link"
                onClick={() => handleNav('copyright')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1"
              >
                └ copyright & license <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Blog */}
        <div>
          <h4 
            onClick={() => handleNav('blog', undefined, 'all')}
            className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-300 uppercase tracking-widest mb-4 cursor-pointer hover:text-zinc-500"
          >
            blog
          </h4>
          <ul className="space-y-2.5 text-xs font-mono">
            <li>
              <button
                id="footer-blog-science-link"
                onClick={() => handleNav('blog', undefined, 'science')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                └ science
              </button>
            </li>
            <li>
              <button
                id="footer-blog-tech-link"
                onClick={() => handleNav('blog', undefined, 'tech')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                └ tech
              </button>
            </li>
            <li>
              <button
                id="footer-blog-finance-link"
                onClick={() => handleNav('blog', undefined, 'finance')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer text-left"
              >
                └ finance
              </button>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-zinc-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[10px] font-mono text-zinc-500">
          © {new Date().getFullYear()} quantmetrics. All rights reserved. Registered domain: cryptoquantmetrics.online
        </span>
        <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            SYS-STATUS: DEPLOYED_OK
          </span>
          <span>LATENCY: 14ms</span>
        </div>
      </div>
    </footer>
  );
}
