import React from 'react';

export default function Toast({ toastInfo }) {
  if (!toastInfo.show) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 transform transition-all duration-300 pointer-events-none">
      <div className="bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs px-4 py-2.5 rounded-lg shadow-2xl flex items-center gap-2.5 border border-zinc-700/50">
        <i
          className={
            toastInfo.isSuccess
              ? "fa-solid fa-circle-check text-emerald-500"
              : "fa-solid fa-triangle-exclamation text-amber-500"
          }
        ></i>
        <span>{toastInfo.message}</span>
      </div>
    </div>
  );
}
