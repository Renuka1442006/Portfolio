import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SkillOrbitCanvas from '../3d/SkillOrbitCanvas';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function SkillsSection() {
  const { skills, currentlyExploring } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryTabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'programming', label: 'Programming' },
    { id: 'web', label: 'Web Dev' },
    { id: 'database', label: 'Database' },
    { id: 'cs', label: 'CS Fundamentals' },
    { id: 'tools', label: 'Tools & Cloud' }
  ];

  const getFilteredSkills = () => {
    if (activeCategory === 'all') {
      return [
        ...skills.programming,
        ...skills.web,
        ...skills.database,
        ...skills.cs,
        ...skills.tools
      ];
    }
    return skills[activeCategory] || [];
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300">
          TECHNICAL TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          3D Skills <span className="text-gradient">Universe</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Explore my core stack, frameworks, database systems, and computer science concepts.
        </p>
      </div>

      {/* Feature 2: 3D Interactive Skill Orbit Canvas */}
      <div className="mb-16">
        <SkillOrbitCanvas />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id)}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === tab.id
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md scale-105'
                : 'glass-panel text-slate-700 dark:text-purple-200 hover:bg-purple-100/50 dark:hover:bg-purple-900/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Skills Floating Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {getFilteredSkills().map((skill, idx) => (
          <motion.div
            key={skill.name + idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: (idx % 6) * 0.05 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass-card p-5 rounded-3xl relative border border-purple-200/50 dark:border-purple-800/40 group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${skill.color}20` }}
                >
                  <span style={{ color: skill.color }}>●</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
                  {skill.name}
                </h3>
              </div>

              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                {skill.level}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-purple-200 leading-relaxed">
              {skill.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Currently Learning Highlight Banner */}
      <div className="mt-16 glass-panel p-8 rounded-3xl border border-pink-300/50 dark:border-pink-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-pink-400/20 to-purple-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500 text-white mb-2 inline-block shadow-sm">
              Currently Learning 🚀
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Continuous Improvement & Tech Expansion
            </h3>
            <p className="text-sm text-slate-600 dark:text-purple-200 mt-1 max-w-xl">
              "I believe learning never stops. Every project, problem, and new technology is another opportunity to become better."
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentlyExploring.slice(0, 4).map((item, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl text-xs font-bold glass-card border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 flex items-center space-x-1"
              >
                <span>{item.icon}</span>
                <span>{item.title}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
