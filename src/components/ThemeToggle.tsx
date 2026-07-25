import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-full p-0.5 shadow-sm">
      <button
        id="theme-light-btn"
        onClick={() => setTheme('light')}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold transition-all cursor-pointer ${
          theme === 'light'
            ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200/50'
            : 'text-zinc-500 hover:text-zinc-900'
        }`}
        title="Switch to Light Mode"
      >
        <Sun className={`w-3 h-3 ${theme === 'light' ? 'text-amber-500' : 'text-zinc-400'}`} />
        Light
      </button>
      <button
        id="theme-dark-btn"
        onClick={() => setTheme('dark')}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold transition-all cursor-pointer ${
          theme === 'dark'
            ? 'bg-[#18181B] text-white shadow-sm border border-white/5'
            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
        }`}
        title="Switch to Dark Mode"
      >
        <Moon className={`w-3 h-3 ${theme === 'dark' ? 'text-blue-400' : 'text-zinc-400'}`} />
        Dark
      </button>
    </div>
  );
}
