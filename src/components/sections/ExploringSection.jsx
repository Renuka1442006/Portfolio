import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function ExploringSection() {
  const { currentlyExploring } = PORTFOLIO_DATA;

  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300">
          FUTURE HORIZON
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Currently <span className="text-gradient">Exploring 🚀</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base italic">
          "I believe learning never stops. Every project, problem, and new technology is another opportunity to become better."
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentlyExploring.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass-card p-6 rounded-3xl border border-purple-200/50 dark:border-purple-800/40 group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-900 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-purple-200 mt-2 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
