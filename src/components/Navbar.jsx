import React, { useState } from 'react';

export default function Navbar({ isDark, onToggleTheme, onOpenAiDrawer, onOpenSettings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: '/about', href: '#about' },
    { label: '/experience', href: '#experience' },
    { label: '/projects', href: '#projects' },
    { label: '/skills', href: '#skills' },
    { label: '/contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Logo / Terminal Monogram */}
        <a href="#hero" className="flex items-center gap-2.5 font-mono text-sm tracking-tight text-zinc-900 dark:text-zinc-100 font-semibold group">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-sm group-hover:scale-125 transition-transform"></span>
          <span>akbar<span className="text-zinc-500">.dev</span></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* AI Assistant Trigger Button */}
          <button
            onClick={onOpenAiDrawer}
            className="px-3 py-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2 transition-all cursor-pointer"
            title="Open AI Portfolio Assistant"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold">Ask AI</span>
            <span className="hidden sm:inline-block px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded text-[10px] border border-emerald-300 dark:border-emerald-800/50">
              ⌘K
            </span>
          </button>

          {/* AI Settings Modal Toggle */}
          <button
            onClick={onOpenSettings}
            aria-label="Open AI Assistant Settings"
            className="p-2 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
            title="AI Settings & API Key"
          >
            <i className="fa-solid fa-sliders text-xs"></i>
          </button>

          {/* Dark / Light Mode Switcher */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Dark/Light Mode"
            className="p-2 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
          >
            <i className={isDark ? "fa-solid fa-moon text-xs" : "fa-solid fa-sun text-xs text-amber-500"}></i>
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Navigation"
            className="md:hidden p-2 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            <i className={mobileMenuOpen ? "fa-solid fa-xmark text-xs" : "fa-solid fa-bars text-xs"}></i>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 px-4 py-4 space-y-3 font-mono text-xs">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
