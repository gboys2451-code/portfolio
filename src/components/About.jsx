import React from 'react';

export default function About() {
  return (
    <section id="about" className="space-y-6 pt-12 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="flex items-center gap-3 font-mono text-xs text-emerald-600 dark:text-emerald-500">
        <span>01.</span>
        <span className="uppercase tracking-widest font-semibold">About & Engineering Philosophy</span>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-8 space-y-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <p>
            I am an undergraduate Informatics Engineering student at Universitas Pamulang with deep practical roots forged during a comprehensive 4-year vocational program in <strong className="text-zinc-900 dark:text-zinc-100">Sistem Informasi, Jaringan, dan Aplikasi (SIJA)</strong> at SMK Bina Putera Nusantara Tasikmalaya.
          </p>
          <p>
            My engineering philosophy centers on <strong className="text-zinc-900 dark:text-zinc-100">predictable state management, clean component hierarchies, and zero-compromise UX performance</strong>. I don't just assemble interfaces—I optimize for minimal Cumulative Layout Shifts (CLS), rapid First Contentful Paint (FCP), and accessible markup conforming to WCAG standards.
          </p>
          <p>
            Complementing my core web stack, I actively study AI workflows: crafting autonomous agent tools with Gemini & LangChain, prompt orchestration, and building interactive web clients that bridge machine learning models with human-centric interfaces.
          </p>
        </div>

        {/* Quick Facts Box */}
        <div className="md:col-span-4 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-4 font-mono text-xs shadow-sm">
          <div className="text-zinc-500 font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">/ quick_facts.json</div>
          <ul className="space-y-2.5 text-zinc-600 dark:text-zinc-400">
            <li><span className="text-emerald-600 dark:text-emerald-400 font-medium">Degree:</span> S1 Teknik Informatika (UNPAM)</li>
            <li><span className="text-emerald-600 dark:text-emerald-400 font-medium">Vocational:</span> SIJA (4-Year Curriculum)</li>
            <li><span className="text-emerald-600 dark:text-emerald-400 font-medium">Focus:</span> Front-End & AI Integration</li>
            <li><span className="text-emerald-600 dark:text-emerald-400 font-medium">Languages:</span> JS/TS, Python, PHP, C++</li>
            <li><span className="text-emerald-600 dark:text-emerald-400 font-medium">Status:</span> Open for Contracts & Full-time</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
