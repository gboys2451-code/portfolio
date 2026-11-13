import React from 'react';

export default function Skills() {
  return (
    <section id="skills" className="space-y-8 pt-12 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="flex items-center gap-3 font-mono text-xs text-emerald-600 dark:text-emerald-500">
        <span>04.</span>
        <span className="uppercase tracking-widest font-semibold">Technical Arsenal & Tooling</span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Frontend & UI */}
        <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <i className="fa-solid fa-code text-emerald-500"></i>
            <span>Front-End & UI Systems</span>
          </div>
          <ul className="space-y-2.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <li className="flex justify-between items-center">
              <span>React.js / Vue.js</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Advanced</span>
            </li>
            <li className="flex justify-between items-center">
              <span>JavaScript (ES6+) / TS</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Advanced</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Tailwind CSS & PostCSS</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Expert</span>
            </li>
            <li className="flex justify-between items-center">
              <span>HTML5, Shadow DOM & A11y</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Expert</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Vite / Webpack Bundling</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Proficient</span>
            </li>
          </ul>
        </div>

        {/* AI & Machine Learning */}
        <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <i className="fa-solid fa-brain text-emerald-500"></i>
            <span>AI & Intelligent Tools</span>
          </div>
          <ul className="space-y-2.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <li className="flex justify-between items-center">
              <span>Python / Pandas</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Scikit-Learn / ML Models</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>LangChain & Gemini API</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Prompt Engineering & RAG</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Jupyter Notebooks</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Proficient</span>
            </li>
          </ul>
        </div>

        {/* Backend & DevOps */}
        <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <i className="fa-solid fa-terminal text-emerald-500"></i>
            <span>Backend & Infrastructure</span>
          </div>
          <ul className="space-y-2.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <li className="flex justify-between items-center">
              <span>PHP / Laravel Framework</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Node.js & Socket.io</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>MySQL Relational DB</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Intermediate</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Git & GitHub Workflows</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Advanced</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Linux CLI & Networking</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold">SIJA Vocational</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
