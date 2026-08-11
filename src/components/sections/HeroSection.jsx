import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles, Send } from 'lucide-react';
import HeroCanvas from '../3d/HeroCanvas';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function HeroSection({ onOpenAskAI }) {
  const { personal, heroKeywords } = PORTFOLIO_DATA;
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % personal.dynamicSubtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [personal.dynamicSubtitles.length]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto flex items-center">
      {/* Soft Animated Background Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300/30 dark:bg-pink-900/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300/30 dark:bg-purple-900/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 space-y-6"
        >
          {/* Greeting Pill */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-pink-300/50 dark:border-pink-800/50 text-xs sm:text-sm font-medium text-pink-600 dark:text-pink-300">
            <span className="animate-bounce">👋</span>
            <span>Hi, I'm <strong className="font-bold text-purple-700 dark:text-purple-300">Renuka</strong></span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Creative Developer <br />
            <span className="text-gradient">Building Ideas Into Reality.</span>
          </h1>

          {/* Dynamic Animated Subtitle */}
          <div className="h-8 flex items-center">
            <motion.p
              key={subtitleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-base sm:text-lg font-semibold text-purple-700 dark:text-purple-300"
            >
              🚀 {personal.dynamicSubtitles[subtitleIndex]}
            </motion.p>
          </div>

          {/* Intro Description */}
          <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base leading-relaxed max-w-xl">
            {personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 shadow-lg hover:shadow-pink-500/25 hover:scale-105 transition-all flex items-center space-x-2 glow-pill"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 rounded-2xl text-sm font-bold text-slate-800 dark:text-purple-100 glass-panel border border-purple-300 dark:border-purple-700 hover:bg-purple-100/50 dark:hover:bg-purple-900/50 transition-all flex items-center space-x-2"
            >
              <Send className="w-4 h-4 text-purple-500" />
              <span>Let's Connect</span>
            </a>

            <a
              href={"https://drive.google.com/file/d/1vzgHV87_dWt_iZPsXbh1F1d4CZ4DVSeG/view?usp=drivesdk"}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-purple-700 dark:text-purple-300 glass-card flex items-center space-x-1.5 hover:text-pink-600 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Ask AI quick banner */}
          <div className="pt-4 flex items-center space-x-3 text-xs text-slate-500 dark:text-purple-300/70">
            <button
              onClick={onOpenAskAI}
              className="underline text-purple-600 dark:text-pink-300 hover:text-pink-600 flex items-center space-x-1 font-medium"
            >
              <span>Have questions about Renuka?</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400 inline" />
              <span>Ask Portfolio Bot</span>
            </button>
          </div>
        </motion.div>

        {/* Right 3D Scene Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 relative"
        >
          {/* Floating Keyword Badges around 3D Scene */}
          <div className="absolute top-2 left-4 z-20 px-3 py-1 rounded-full bg-pink-100/80 dark:bg-pink-950/80 text-pink-700 dark:text-pink-300 text-xs font-bold tracking-wider shadow-sm animate-float">
            BUILD
          </div>
          <div className="absolute top-8 right-6 z-20 px-3 py-1 rounded-full bg-purple-100/80 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 text-xs font-bold tracking-wider shadow-sm animate-float" style={{ animationDelay: '1s' }}>
            LEARN
          </div>
          <div className="absolute bottom-6 left-6 z-20 px-3 py-1 rounded-full bg-sky-100/80 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 text-xs font-bold tracking-wider shadow-sm animate-float" style={{ animationDelay: '2s' }}>
            CREATE
          </div>
          <div className="absolute bottom-4 right-8 z-20 px-3 py-1 rounded-full bg-peach-100/80 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 text-xs font-bold tracking-wider shadow-sm animate-float" style={{ animationDelay: '3s' }}>
            SOLVE
          </div>

          <HeroCanvas />
        </motion.div>
      </div>
    </section>
  );
}
