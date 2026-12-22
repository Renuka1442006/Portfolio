import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import profilePhoto from '../../assets/profile.jpeg';

export default function AboutSection() {
  const { whoAmI, personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-300/20 dark:bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Profile Photograph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-panel max-w-4xl mx-auto mb-16 p-6 sm:p-10 rounded-3xl border border-purple-200/60 dark:border-purple-800/40 flex flex-col md:flex-row items-center gap-8 md:gap-10 relative z-10"
      >
        <div className="shrink-0">
          <div className="w-44 h-56 sm:w-52 sm:h-64 rounded-3xl p-1 bg-gradient-to-tr from-pink-400 via-purple-500 to-sky-400 shadow-lg">
            <img
              src={profilePhoto}
              alt={`${personal.name} — ${personal.heroTitle}`}
              className="w-full h-full object-cover object-[50%_20%] rounded-[20px] bg-white dark:bg-slate-900"
              decoding="async"
            />
          </div>
        </div>

        <div className="text-center md:text-left space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
            WHO AM I?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            More Than Just a <span className="text-gradient">Developer</span>
          </h2>
          <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base leading-relaxed">
            I combine analytical problem solving with visual creativity, adaptability, and continuous curiosity.
          </p>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-300/90 leading-relaxed">
            {personal.bio}
          </p>
        </div>
      </motion.div>

      {/* 3D Interactive Floating Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {whoAmI.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -8, scale: 1.02, rotateZ: idx % 2 === 0 ? 1 : -1 }}
            className="glass-card p-6 rounded-3xl relative group cursor-pointer border border-purple-200/60 dark:border-purple-800/40 overflow-hidden"
          >
            {/* Top Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400 group-hover:h-2 transition-all" />

            <div className="flex items-start space-x-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-100 to-purple-100 dark:from-pink-950/60 dark:to-purple-900/60 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all">
                {card.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-pink-500 dark:group-hover:text-pink-300 transition-colors">
                  {card.title}
                </h3>
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-300">
                  Core Trait
                </span>
              </div>
            </div>

            <p className="text-sm font-medium text-slate-700 dark:text-purple-200 mb-2 leading-relaxed">
              {card.shortDesc}
            </p>

            <p className="text-xs text-slate-500 dark:text-purple-300/80 leading-relaxed border-t border-purple-100 dark:border-purple-900/40 pt-3 mt-3">
              "{card.fullDesc}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
