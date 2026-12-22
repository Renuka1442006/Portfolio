import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function CreativeSection() {
  const { creativeSide } = PORTFOLIO_DATA;

  return (
    <section id="creative" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
          ART & EXPRESSION
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Beyond <span className="text-gradient">Technology 🎨</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          {creativeSide.intro}
        </p>
      </div>

      {/* Creative Interests Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {creativeSide.interests.map((interest, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -6, rotateZ: idx % 2 === 0 ? 1 : -1 }}
            className="glass-card p-6 rounded-3xl border border-purple-200/50 dark:border-purple-800/40 group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              {interest.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
              {interest.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-purple-200 mt-2 leading-relaxed">
              {interest.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
