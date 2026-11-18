import React, { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="w-[280px] h-[380px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col items-center justify-center text-center space-y-3 shadow-lg">
          <img
            src="/assets/img/graduation.jpg"
            alt="Arief Mochammad Akbar"
            className="w-28 h-28 rounded-full object-cover border-2 border-emerald-500 shadow-md"
          />
          <div className="space-y-1">
            <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">Arief Mochammad Akbar</h4>
            <p className="text-xs text-zinc-500 font-mono">Front-End & AI Engineer</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            SIJA • UNPAM
          </span>
        </div>
      );
    }

    return this.props.children;
  }
}
