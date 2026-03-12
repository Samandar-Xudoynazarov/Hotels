'use client';

import { useHotel } from '@/context/HotelContext';
import { LANGUAGES } from '@/lib/config';
import { Moon, Sun, Globe } from 'lucide-react';
import { Language } from '@/types';

export default function Navbar() {
  const { currentHotelName, theme, toggleTheme, language, setLanguage } = useHotel();

  return (
    <nav className="navbar-glass fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg"
              style={{ background: 'var(--hilton-blue)' }}>
              <span className="text-white font-black text-sm tracking-tight">H</span>
            </div>
            <span
              id="hotelLogo"
              className="font-bold text-base tracking-wide hidden sm:block"
              style={{ color: 'var(--hilton-blue)' }}
            >
              {currentHotelName}
            </span>
            <span className="font-bold text-base tracking-wide sm:hidden"
              style={{ color: 'var(--hilton-blue)' }}>
              Hilton
            </span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">

            {/* Language selector */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-900 bg-white/60 dark:bg-blue-950/40">
              <Globe className="w-4 h-4 text-blue-700 dark:text-blue-300" />
              <select
                id="languageSelect"
                value={language}
                onChange={e => setLanguage(e.target.value as Language)}
                className="text-sm font-medium bg-transparent border-none outline-none cursor-pointer"
                style={{ color: 'var(--hilton-blue)' }}
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>

            {/* Theme toggle */}
            <button
              id="themeToggle"
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-blue-100 dark:border-blue-900 bg-white/60 dark:bg-blue-950/40 hover:bg-blue-50 dark:hover:bg-blue-900/50 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light'
                ? <Moon className="w-4 h-4" style={{ color: 'var(--hilton-blue)' }} />
                : <Sun className="w-4 h-4 text-yellow-400" />
              }
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
