import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Hammer, Puzzle, TrendingUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

const iconMap = {
  BookOpen: BookOpen,
  Hammer: Hammer,
  Puzzle: Puzzle,
  TrendingUp: TrendingUp
};

export default function PhilosophySection() {
  const { philosophy } = PORTFOLIO_DATA;

  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
          DEVELOPER MINDSET
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          How I <span className="text-gradient">Think</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Four foundational pillars guiding my engineering principles and problem-solving approach.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {philosophy.map((item, idx) => {
          const IconComponent = iconMap[item.icon] || BookOpen;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card p-8 rounded-3xl relative border border-purple-200/60 dark:border-purple-800/40 group overflow-hidden"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-400 via-purple-500 to-sky-400 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <IconComponent className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-300">
                    Pillar #{idx + 1}
                  </span>
                </div>
              </div>

              <blockquote className="text-base font-bold italic text-purple-700 dark:text-pink-300 mb-3 leading-snug">
                "{item.quote}"
              </blockquote>

              <p className="text-sm text-slate-600 dark:text-purple-200 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
