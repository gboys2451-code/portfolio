import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="space-y-8 pt-12 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="flex items-center gap-3 font-mono text-xs text-emerald-600 dark:text-emerald-500">
        <span>02.</span>
        <span className="uppercase tracking-widest font-semibold">Education & Verified Credentials</span>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-3 space-y-9 pl-6">
        {/* Item 1: Pamulang University */}
        <div className="relative group">
          <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-zinc-50 dark:ring-zinc-950"></div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">Universitas Pamulang</h3>
            <span className="font-mono text-xs text-zinc-500">2026 — Present</span>
          </div>
          <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-2">Bachelor of Computer Science / Informatics Engineering (S1)</p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            Concentrating on advanced software engineering paradigms, data structures, algorithmic complexity, relational database systems, and full-stack web architectures.
          </p>
        </div>

        {/* Item 2: SMK Bina Putera Nusantara */}
        <div className="relative group">
          <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-400 dark:bg-zinc-700 ring-4 ring-zinc-50 dark:ring-zinc-950"></div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">SMK Bina Putera Nusantara Tasikmalaya</h3>
            <span className="font-mono text-xs text-zinc-500">2022 — 2026</span>
          </div>
          <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-2">Sistem Informasi, Jaringan & Aplikasi (SIJA — 4-Year Technical Program)</p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
            Completed extensive 4-year vocational technical program mastering web markup standards, responsive DOM manipulation, Linux server administration, TCP/IP networking, and database structures.
          </p>
        </div>

        {/* Item 3: Verified Industry Certifications */}
        <div className="relative group">
          <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-zinc-50 dark:ring-zinc-950"></div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">Industry Certifications & Authorizations</h3>
            <span className="font-mono text-xs text-zinc-500">Verified Credentials</span>
          </div>
          <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-3">Google Partner & Specialized AI Training</p>
          
          {/* Certification Badges Grid */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl pt-1">
            {/* Dicoding Card */}
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-200 dark:border-emerald-500/20">
                  <i className="fa-solid fa-check-circle mr-1"></i>Verified
                </span>
                <span className="text-[11px] font-mono text-zinc-400">Dicoding</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Front-End Web Developer</h4>
                <p className="text-xs text-zinc-500 mt-1">Single Page Applications, Asynchronous JavaScript, Shadow DOM & Custom Web Components.</p>
              </div>
              <a
                href="/assets/Dicoding%20Academy%20Certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100 hover:text-emerald-500 transition"
              >
                <span>View PDF Certificate</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </a>
            </div>

            {/* DevCoach Card */}
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-200 dark:border-emerald-500/20">
                  <i className="fa-solid fa-check-circle mr-1"></i>Verified
                </span>
                <span className="text-[11px] font-mono text-zinc-400">DevCoach AI</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">AI Agent Developer Specialization</h4>
                <p className="text-xs text-zinc-500 mt-1">LLM tool integration, autonomous developer agents & generative UI workflows.</p>
              </div>
              <a
                href="/assets/DevCoach%20AI%20Agent.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100 hover:text-emerald-500 transition"
              >
                <span>View PDF Certificate</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
