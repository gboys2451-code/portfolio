import React, { lazy, Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

const Lanyard = lazy(() => import('./Lanyard'));

export default function Hero({ onOpenAiDrawer }) {
  return (
    <section id="hero" className="pt-6 sm:pt-14 space-y-8">
      {/* Availability Indicator */}
      <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-sm text-xs font-mono shadow-sm">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-zinc-700 dark:text-zinc-300 font-medium">Open for Front-End & AI Web Engineering Roles</span>
      </div>

      {/* Profile & Main Headline + 3D Lanyard Card */}
      <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
        <div className="space-y-6 max-w-xl">
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight leading-[1.12]">
              Arief Mochammad Akbar
            </h1>
            <p className="text-lg sm:text-2xl font-mono text-zinc-600 dark:text-zinc-400 font-medium">
              Junior Front-End Developer & AI Engineering Practitioner
            </p>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal pt-1">
              Informatics Engineering student at <strong className="text-zinc-900 dark:text-zinc-200">Universitas Pamulang</strong> with a solid 4-year technical foundation in <strong className="text-zinc-900 dark:text-zinc-200">SIJA (Network & Application Systems)</strong> from SMK Bina Putera Nusantara. Specializing in modern reactive front-ends (React, Vue.js, Tailwind CSS) and integrating intelligent AI agent workflows.
            </p>
          </div>

          {/* CTA Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <a
              href="#projects"
              className="px-5 py-3 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold hover:opacity-90 transition flex items-center gap-2 shadow-sm"
            >
              <span>Explore Featured Work</span>
              <i className="fa-solid fa-arrow-down text-[10px]"></i>
            </a>

            <button
              onClick={onOpenAiDrawer}
              className="px-5 py-3 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <i className="fa-solid fa-robot text-emerald-500"></i>
              <span>Chat with AI Assistant</span>
            </button>

            <a
              href="/assets/img/CV_ATS_AriefMochammadAkbar.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/40 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition flex items-center gap-2"
            >
              <i className="fa-solid fa-file-invoice text-xs"></i>
              <span>View CV / Resume</span>
            </a>
          </div>
        </div>

        {/* 3D Interactive Lanyard ID Card (Expanded canvas for seamless, unclipped swing) */}
        <div className="w-full lg:w-[540px] xl:w-[600px] h-[520px] sm:h-[600px] lg:h-[660px] flex-shrink-0 relative flex items-center justify-center">
          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="w-[260px] h-[380px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md p-6 flex flex-col items-center justify-center text-center space-y-4 animate-pulse">
                  <div className="w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
                    <i className="fa-solid fa-spinner fa-spin text-zinc-400"></i>
                  </div>
                  <div className="space-y-2 w-full">
                    <div className="h-3.5 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mx-auto"></div>
                    <div className="h-2.5 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2 mx-auto"></div>
                  </div>
                </div>
              }
            >
              <Lanyard
                frontImage="/assets/img/graduation.jpg"
                backImage="/assets/img/lanyard-back.jpg"
                cardColor="#09090b"
                strapColor="#71717a"
                metal="silver"
                finish="holographic"
                size={0.58}
                interactive={true}
              />
            </Suspense>
          </ErrorBoundary>
          <div className="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 dark:text-zinc-500 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-zinc-200/40 dark:border-zinc-800/40">
              <i className="fa-solid fa-hand-pointer text-emerald-500 text-[9px]"></i>
              <span>Interactive 3D • Drag & click to flip</span>
            </span>
          </div>
        </div>
      </div>

      {/* Quick Specs Grid (3-Second Screen for Recruiters) */}
      <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs text-zinc-500">
        <div>
          <span className="block text-zinc-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider mb-1">Degree Program</span>
          <span className="text-zinc-800 dark:text-zinc-200 font-medium">Universitas Pamulang</span>
        </div>
        <div>
          <span className="block text-zinc-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider mb-1">Vocational Background</span>
          <span className="text-zinc-800 dark:text-zinc-200 font-medium">SMK BPN (SIJA 4-Yr)</span>
        </div>
        <div>
          <span className="block text-zinc-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider mb-1">Core Arsenal</span>
          <span className="text-zinc-800 dark:text-zinc-200 font-medium">React / Vue / Tailwind / AI</span>
        </div>
        <div>
          <span className="block text-zinc-400 dark:text-zinc-500 uppercase text-[10px] tracking-wider mb-1">Location</span>
          <span className="text-zinc-800 dark:text-zinc-200 font-medium">Banten, Indonesia</span>
        </div>
      </div>
    </section>
  );
}
