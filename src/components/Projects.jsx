import React, { useState } from 'react';
import { projectsData } from '../data/projects';

export default function Projects({ onOpenModal }) {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projectsData.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section id="projects" className="space-y-8 pt-12 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-xs text-emerald-600 dark:text-emerald-500">
          <span>03.</span>
          <span className="uppercase tracking-widest font-semibold">Featured Work & Laboratory</span>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 font-mono text-xs bg-zinc-200/60 dark:bg-zinc-900 p-1 rounded-lg border border-zinc-300 dark:border-zinc-800">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-md transition cursor-pointer ${
              filter === 'all'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('web')}
            className={`px-3 py-1 rounded-md transition cursor-pointer ${
              filter === 'web'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            Web Applications
          </button>
          <button
            onClick={() => setFilter('ai')}
            className={`px-3 py-1 rounded-md transition cursor-pointer ${
              filter === 'ai'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            Machine Learning & Tools
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-300 shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail Mockup Visual */}
              <div
                className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 cursor-pointer flex items-center justify-center"
                onClick={() => onOpenModal(project)}
              >
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-md bg-white text-zinc-950 text-xs font-mono font-bold shadow-lg flex items-center gap-1.5">
                        <i className="fa-solid fa-expand text-[10px]"></i> View Case Study
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-center font-mono space-y-2 p-6">
                    <i className="fa-solid fa-brain text-4xl text-emerald-500 group-hover:scale-110 transition-transform"></i>
                    <div className="text-xs text-zinc-300 font-semibold">{project.title}</div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] border border-emerald-500/30">
                      Scikit-Learn / Python
                    </span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold uppercase text-[11px] tracking-wider">
                    {project.categoryLabel}
                  </span>
                  <span className="text-zinc-500">{project.subheading}</span>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-500 transition">
                  {project.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 pt-1">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Card Actions (Live Demo & GitHub) */}
            <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800/60 font-mono text-xs">
              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold hover:opacity-90 transition flex items-center gap-1.5"
                  >
                    <span>Live Demo</span>
                    <i className="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition flex items-center gap-1.5"
                  >
                    <i className="fa-brands fa-github"></i>
                    <span>{project.demoUrl ? 'Source' : 'Notebook Repo'}</span>
                  </a>
                )}
              </div>
              <button
                onClick={() => onOpenModal(project)}
                className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition text-xs flex items-center gap-1 cursor-pointer"
              >
                <span>Details</span>
                <i className="fa-solid fa-chevron-right text-[10px]"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
