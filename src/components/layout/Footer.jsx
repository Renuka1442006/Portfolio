import React from 'react';
import { Mail, ArrowUp, Heart, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { PORTFOLIO_DATA } from '../../data/portfolioData';


export default function Footer({ onTriggerEasterEgg }) {
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-purple-200/50 dark:border-purple-900/40 py-12 px-4 sm:px-8 bg-white/30 dark:bg-slate-950/40 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left identity & tagline */}
        <div className="text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <button
              onClick={onTriggerEasterEgg}
              className="w-7 h-7 rounded-lg bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center text-xs font-bold shadow hover:rotate-12 transition-transform cursor-pointer"
              title="Click for surprise!"
            >
              R
            </button>
            <span className="font-extrabold text-lg text-slate-900 dark:text-white">
              Designed & Built by <span className="text-gradient">Renuka</span>
            </span>
          </div>
          <p className="text-xs font-semibold text-purple-700 dark:text-purple-300">
            Keep Learning. Keep Building. Keep Growing. 🚀
          </p>
        </div>

        {/* Center Social Icons */}
        <div className="flex items-center space-x-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-2xl glass-panel text-slate-700 dark:text-purple-300 hover:text-pink-500 hover:scale-110 transition-transform"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-2xl glass-panel text-slate-700 dark:text-purple-300 hover:text-sky-500 hover:scale-110 transition-transform"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="p-3 rounded-2xl glass-panel text-slate-700 dark:text-purple-300 hover:text-purple-500 hover:scale-110 transition-transform"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>


        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md hover:scale-110 transition-transform flex items-center space-x-1 text-xs font-bold"
        >
          <span>Top</span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-8 text-center text-[11px] text-slate-500 dark:text-purple-400/60">
        © {new Date().getFullYear()} Renuka — All Rights Reserved. Built with React, Three.js & Tailwind CSS.
      </div>
    </footer>
  );
}
