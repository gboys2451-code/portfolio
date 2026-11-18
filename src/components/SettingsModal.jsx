import React, { useState, useEffect } from 'react';

export default function SettingsModal({ isOpen, onClose, onShowToast }) {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    if (isOpen) {
      setApiKey(localStorage.getItem('gemini_api_key') || '');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    const clean = apiKey.trim();
    if (clean) {
      localStorage.setItem('gemini_api_key', clean);
      onShowToast("Gemini API key saved successfully.", true);
    } else {
      localStorage.removeItem('gemini_api_key');
      onShowToast("API Key cleared. Using fast local engine.", true);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl max-w-md w-full p-6 space-y-4 font-mono text-xs shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h3 className="text-zinc-900 dark:text-zinc-100 font-bold">AI Assistant Configuration</h3>
          <button
            onClick={onClose}
            aria-label="Close configuration modal"
            className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
          By default, this portfolio assistant operates using an instant, high-precision local knowledge engine (no key required). You can optionally paste your personal Google Gemini API key below to enable direct generative model queries.
        </p>

        <div>
          <label htmlFor="geminiApiKeyInput" className="block text-zinc-700 dark:text-zinc-300 mb-1">
            Gemini API Key (Optional)
          </label>
          <input
            type="password"
            id="geminiApiKeyInput"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="AIzaSy..."
            className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-md p-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-500 font-mono"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSave}
            className="flex-1 py-2 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 rounded-md font-bold hover:opacity-90 transition cursor-pointer"
          >
            Save Key
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-md cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
