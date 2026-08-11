import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Send, CheckCircle, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import Mail3DCanvas from '../3d/Mail3DCanvas';
import { PORTFOLIO_DATA } from '../../data/portfolioData';


export default function ContactSection() {
  const { personal } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const contactLinks = [
    { label: "Email", val: "renuka1442006@gmail.com", icon: Mail, href: `mailto:${personal.email}`, color: "text-pink-500" },
    { label: "LinkedIn", val: "Renuka's LinkedIn Profile", icon: LinkedinIcon, href: "https://www.linkedin.com/in/renuka-khune/", color: "text-sky-500" },
    { label: "GitHub", val: "Renuka's Repositories", icon: GithubIcon, href:"https://github.com/Renuka1442006", color: "text-purple-500" },
    { label: "Resume", val: "Download Official PDF", icon: FileText, href: personal.resume, color: "text-amber-500" }
  ];


  return (
    <section id="contact" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Background Soft Glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-pink-300/20 dark:bg-pink-900/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
          GET IN TOUCH
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          Let's Build Something <span className="text-gradient">Amazing Together 🚀</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Have an idea, opportunity, project, or just want to connect? I'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Contact Details & 3D Envelope */}
        <div className="lg:col-span-5 space-y-8">
          <Mail3DCanvas />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactLinks.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card p-4 rounded-2xl border border-purple-200/50 dark:border-purple-800/40 flex items-center space-x-3 hover:scale-105 transition-transform"
                >
                  <div className={`p-2.5 rounded-xl bg-purple-100 dark:bg-purple-950 ${item.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{item.label}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-purple-300 truncate max-w-[140px]">{item.val}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-purple-300/50 dark:border-purple-800/50 shadow-2xl relative">
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-700 dark:text-emerald-300 flex items-center space-x-3 text-sm font-semibold"
              >
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Thank you! Your message has been sent successfully. I will get back to you soon!</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-purple-200 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Johnson"
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-slate-950/70 border border-purple-200 dark:border-purple-800 text-slate-900 dark:text-white outline-none focus:border-pink-500 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-purple-200 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-slate-950/70 border border-purple-200 dark:border-purple-800 text-slate-900 dark:text-white outline-none focus:border-pink-500 text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-purple-200 mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Renuka, I'd love to discuss a project / internship opportunity..."
                  className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-slate-950/70 border border-purple-200 dark:border-purple-800 text-slate-900 dark:text-white outline-none focus:border-pink-500 text-sm transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 shadow-lg hover:shadow-pink-500/25 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 glow-pill"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
