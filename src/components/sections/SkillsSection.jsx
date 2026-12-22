import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Wrench } from 'lucide-react';
import SkillOrbitCanvas from '../3d/SkillOrbitCanvas';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

const groupIcons = [Code2, Globe, Database, Wrench];

export default function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-14 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Compact Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300">
          TECHNICAL TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Core <span className="text-gradient">Skills</span>
        </h2>
      </div>

      {/* 3D Interactive Skill Orbit Canvas */}
      <div className="mb-10">
        <SkillOrbitCanvas />
      </div>

      {/* Compact Grouped Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((group, idx) => {
          const Icon = groupIcons[idx % groupIcons.length];
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass-card p-5 rounded-3xl border border-purple-200/50 dark:border-purple-800/40"
            >
              <div className="flex items-center space-x-2.5 mb-3.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-100/80 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200 border border-purple-200/60 dark:border-purple-800/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
