import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import AiDrawer from './components/AiDrawer';
import SettingsModal from './components/SettingsModal';
import Toast from './components/Toast';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toastInfo, setToastInfo] = useState({ show: false, message: '', isSuccess: true });

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Global Keyboard Shortcuts (Cmd+K / Ctrl+K and Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsAiDrawerOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setIsSettingsOpen(false);
        setIsAiDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const showToast = (message, isSuccess = true) => {
    setToastInfo({ show: true, message, isSuccess });
    setTimeout(() => {
      setToastInfo({ show: false, message: '', isSuccess: true });
    }, 3800);
  };

  return (
    <div className="bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200 transition-colors duration-200 font-sans antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-700 dark:selection:text-white relative min-h-screen">
      {/* Global Subtle Grid Texture */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0"></div>

      {/* Sticky Navigation Header */}
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-24 pt-10 pb-24">
        <Hero onOpenAiDrawer={() => setIsAiDrawerOpen(true)} />
        <About />
        <Experience />
        <Projects onOpenModal={(project) => setSelectedProject(project)} />
        <Skills />
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <AiDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onShowToast={showToast}
      />
      <Toast toastInfo={toastInfo} />
    </div>
  );
}
