import React, { useState } from 'react';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    senderName: '',
    senderEmail: '',
    senderMessage: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { senderName, senderEmail, senderMessage } = formData;

    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      onShowToast("Please fill in all fields.", false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail.trim())) {
      onShowToast("Please enter a valid email address.", false);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ariefakbar2006@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message: senderMessage,
          _subject: `New Portfolio Message from ${senderName}`
        })
      });

      if (response.ok) {
        onShowToast("Message sent successfully! Akbar will reply soon.", true);
        setFormData({ senderName: '', senderEmail: '', senderMessage: '' });
      } else {
        throw new Error("Network response was not ok");
      }
    } catch (err) {
      onShowToast("Failed to send form. Please email directly to ariefakbar2006@gmail.com", false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="space-y-8 pt-12 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="flex items-center gap-3 font-mono text-xs text-emerald-600 dark:text-emerald-500">
        <span>05.</span>
        <span className="uppercase tracking-widest font-semibold">Direct Communication</span>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Let's build something exceptional together.
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Currently exploring front-end engineering positions, web contracts, and collaborative AI product experiments. Feel free to send a direct message or connect via social platforms.
          </p>

          <div className="space-y-3 font-mono text-xs text-zinc-700 dark:text-zinc-300 pt-3">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-envelope text-zinc-400 w-4"></i>
              <a href="mailto:ariefakbar2006@gmail.com" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                ariefakbar2006@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <i className="fa-brands fa-github text-zinc-400 w-4"></i>
              <a href="https://github.com/kaiiooo23" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                github.com/kaiiooo23
              </a>
            </div>
            <div className="flex items-center gap-3">
              <i className="fa-brands fa-linkedin text-zinc-400 w-4"></i>
              <a href="https://www.linkedin.com/in/arief-akbar/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                linkedin.com/in/arief-akbar
              </a>
            </div>
          </div>
        </div>

        {/* Direct Message Form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-4 font-mono text-xs">
            <div>
              <label htmlFor="senderName" className="block text-zinc-600 dark:text-zinc-400 mb-1">Your Name *</label>
              <input
                type="text"
                id="senderName"
                name="senderName"
                value={formData.senderName}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-md p-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-500 transition"
              />
            </div>
            <div>
              <label htmlFor="senderEmail" className="block text-zinc-600 dark:text-zinc-400 mb-1">Your Email *</label>
              <input
                type="email"
                id="senderEmail"
                name="senderEmail"
                value={formData.senderEmail}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-md p-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-500 transition"
              />
            </div>
          </div>

          <div className="font-mono text-xs">
            <label htmlFor="senderMessage" className="block text-zinc-600 dark:text-zinc-400 mb-1">Message *</label>
            <textarea
              id="senderMessage"
              name="senderMessage"
              value={formData.senderMessage}
              onChange={handleChange}
              rows={4}
              required
              placeholder="Tell me about your project, opportunities, or feedback..."
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-md p-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-500 transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-bold hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <i className="fa-solid fa-spinner fa-spin text-xs"></i>
                <span>Sending message...</span>
              </>
            ) : (
              <>
                <i className="fa-solid fa-paper-plane text-xs"></i>
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
