import React, { useState, useEffect, useRef } from 'react';
import { getLocalAiFallback, callGeminiAPI } from '../data/knowledgeBase';

export default function AiDrawer({ isOpen, onClose, onOpenSettings }) {
  const [messages, setMessages] = useState([
    {
      id: 'initial',
      sender: 'bot',
      text: "Halo! I am Arief's AI Portfolio Assistant. Ask me anything about Arief's education at Universitas Pamulang, his SIJA vocational background, his work in React/Vue/Tailwind, or his ML projects."
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || inputVal).trim();
    if (!text || isLoading) return;

    const userMsg = { id: `user-${Date.now()}`, sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsLoading(true);

    const apiKey = localStorage.getItem('gemini_api_key');

    if (apiKey) {
      try {
        const response = await callGeminiAPI(text, apiKey);
        setMessages((prev) => [
          ...prev,
          { id: `bot-${Date.now()}`, sender: 'bot', text: response }
        ]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          { id: `bot-${Date.now()}`, sender: 'bot', text: getLocalAiFallback(text) }
        ]);
      } finally {
        setIsLoading(false);
      }
    } else {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: `bot-${Date.now()}`, sender: 'bot', text: getLocalAiFallback(text) }
        ]);
        setIsLoading(false);
      }, 350);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  const quickPrompts = [
    { label: 'Summary', prompt: "Summarize Arief's background" },
    { label: 'Tech Stack', prompt: "What is Arief's core tech stack?" },
    { label: 'Key Projects', prompt: "Tell me about Arief's key projects" },
    { label: 'Contact', prompt: "How can I contact Arief for opportunities?" }
  ];

  return (
    <>
      {/* Overlay Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-zinc-950/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Slide-over Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[460px] bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/60 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-zinc-900 dark:text-zinc-100 font-bold">Arief's Portfolio AI Assistant</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close AI Assistant Drawer"
            className="text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 p-1 cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        {/* Suggestion Prompt Chips */}
        <div className="p-3 border-b border-zinc-200 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-zinc-900/20 flex gap-2 overflow-x-auto font-mono text-[11px] whitespace-nowrap">
          {quickPrompts.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip.prompt)}
              className="px-2.5 py-1 rounded bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 transition cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Chat Conversation Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}
            >
              {msg.sender === 'bot' && (
                <div className="w-7 h-7 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0 font-mono text-[10px] font-bold">
                  AI
                </div>
              )}
              <div
                className={
                  msg.sender === 'user'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 rounded-lg p-3 leading-relaxed max-w-[85%] font-mono text-[11px] shadow-sm whitespace-pre-line'
                    : 'bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-3 text-zinc-700 dark:text-zinc-300 leading-relaxed font-mono text-[11px] max-w-[85%] whitespace-pre-line'
                }
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0 font-mono text-[10px] font-bold">
                AI
              </div>
              <div className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-3 text-zinc-500 font-mono text-[11px] flex items-center gap-2">
                <i className="fa-solid fa-spinner fa-spin text-xs"></i>
                <span>Thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Form */}
        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
          <form onSubmit={handleFormSubmit} className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              aria-label="Ask AI Assistant a question"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask about skills, experience, or projects..."
              className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-md px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-500 font-mono"
            />
            <button
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className="px-3.5 py-2 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 rounded-md hover:opacity-90 transition font-mono text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              Send
            </button>
          </form>
          <div className="text-[10px] font-mono text-zinc-500 mt-2 flex items-center justify-between">
            <span>Fast Local Engine + Gemini API Ready</span>
            <button
              onClick={onOpenSettings}
              className="underline hover:text-zinc-700 dark:hover:text-zinc-300 cursor-pointer"
            >
              API Key
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
