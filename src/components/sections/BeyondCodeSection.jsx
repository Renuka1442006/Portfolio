import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, ShieldCheck, Trophy, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function BeyondCodeSection() {
  const { beyondCode } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
          COMMUNITY & LEADERSHIP
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Beyond <span className="text-gradient">Code</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Active volunteerism, prestigious scholarship programs, and high-intensity technical hackathons.
        </p>
      </div>

      {/* 3D Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {beyondCode.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-card p-7 rounded-3xl relative border border-purple-200/60 dark:border-purple-800/40 group overflow-hidden"
          >
            {/* Top 3D Animated Trophy / Badge Icon */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-400 via-purple-500 to-sky-400 text-white flex items-center justify-center text-2xl shadow-lg mb-6 group-hover:rotate-12 transition-transform">
              {idx === 0 ? <Users className="w-7 h-7" /> : idx === 1 ? <Award className="w-7 h-7" /> : <Trophy className="w-7 h-7" />}
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300 inline-block mb-3">
              {exp.badge}
            </span>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
              {exp.organization}
            </h3>

            <p className="text-xs font-bold text-purple-600 dark:text-purple-300 mb-4">
              {exp.role} • {exp.period}
            </p>

            <p className="text-sm text-slate-600 dark:text-purple-200 leading-relaxed mb-6">
              {exp.desc}
            </p>

            {/* Highlights List */}
            <div className="pt-4 border-t border-purple-100 dark:border-purple-800/40">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Takeaways</h4>
              <div className="flex flex-wrap gap-1.5">
                {exp.highlights.map((item, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-purple-100/70 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300"
                  >
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
