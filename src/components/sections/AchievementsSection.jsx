import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function AchievementsSection() {
  const { achievements } = PORTFOLIO_DATA;

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">
          RECOGNITION
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Key <span className="text-gradient">Achievements</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Milestones across hackathons, problem-solving, project builds, and leadership.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass-card p-6 rounded-3xl border border-purple-200/50 dark:border-purple-800/40 flex items-start space-x-4 group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center text-2xl shrink-0 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all">
              {item.icon}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-purple-200 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
