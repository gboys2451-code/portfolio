import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8 bg-white dark:bg-zinc-950 text-xs font-mono text-zinc-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          &copy; {currentYear} Arief Mochammad Akbar. Engineered with React & Vite.
        </div>
        <div className="flex gap-4">
          <a href="#hero" className="hover:text-zinc-800 dark:hover:text-zinc-200 transition">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
