import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, Rocket, Code2, Brain, Briefcase, ChevronRight, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

const iconMap = {
  graduation: GraduationCap,
  university: GraduationCap,
  code: Code2,
  rocket: Rocket,
  brain: Brain,
  briefcase: Briefcase
};

export default function JourneySection() {
  const { journey } = PORTFOLIO_DATA;
  const [selectedMilestone, setSelectedMilestone] = useState(null);

  return (
    <section id="journey" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
          EVOLUTION
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          My Engineering <span className="text-gradient">Journey</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Click any milestone to inspect what I learned, tools used, and key achievements!
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        {/* Animated Vertical Line */}
        <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-400 via-purple-500 to-sky-400 -translate-x-1/2 rounded-full shadow-lg opacity-70" />

        <div className="space-y-12">
          {journey.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Code2;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Center Glowing 3D Node */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <button
                    onClick={() => setSelectedMilestone(item)}
                    className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-lg hover:scale-125 transition-transform duration-300 ring-4 ring-purple-200 dark:ring-purple-900"
                    title="Click for details"
                  >
                    <IconComponent className="w-5 h-5" />
                  </button>
                </div>

                {/* Card Content Column */}
                <div className={`w-full sm:w-[45%] pl-16 sm:pl-0 ${isEven ? 'sm:text-right sm:pr-8' : 'sm:pl-8'}`}>
                  <div
                    onClick={() => setSelectedMilestone(item)}
                    className="glass-card p-6 rounded-3xl cursor-pointer group hover:border-pink-400 transition-all border border-purple-200/50 dark:border-purple-800/40"
                  >
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300 mb-2">
                      {item.period}
                    </span>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-purple-600 dark:text-purple-300 mb-3">
                      {item.institution}
                    </p>

                    <p className="text-sm text-slate-600 dark:text-purple-200 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="mt-4 flex items-center text-xs font-bold text-pink-500 dark:text-pink-300 group-hover:translate-x-1 transition-transform">
                      <span>View Details & Learnings</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Milestone Modal */}
      <AnimatePresence>
        {selectedMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedMilestone(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel p-8 max-w-lg w-full rounded-3xl relative border border-purple-300 dark:border-purple-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl space-y-6"
            >
              <button
                onClick={() => setSelectedMilestone(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 hover:scale-110"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300">
                  {selectedMilestone.period}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
                  {selectedMilestone.title}
                </h3>
                <p className="text-sm font-semibold text-purple-600 dark:text-purple-300">
                  {selectedMilestone.institution}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Overview</h4>
                <p className="text-sm text-slate-700 dark:text-purple-200 leading-relaxed">
                  {selectedMilestone.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies & Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMilestone.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-purple-100 dark:border-purple-800/40 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">Key Achievements & Impact</h4>
                <p className="text-sm font-medium text-slate-800 dark:text-purple-100">
                  🏆 {selectedMilestone.achievements}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
