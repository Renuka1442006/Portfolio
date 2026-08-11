import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, Sparkles, PlusCircle } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import ProjectModal from '../widgets/ProjectModal';


export default function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
          PROVEN PORTFOLIO
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Things I've <span className="text-gradient">Built</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Crafted with modern full-stack architectures, clean UI designs, and problem-solving mindsets.
        </p>
      </div>

      {/* 3D Floating Project Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ y: -8 }}
            className="glass-card p-6 sm:p-8 rounded-3xl relative border border-purple-200/60 dark:border-purple-800/40 flex flex-col justify-between group overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-pink-400/10 to-purple-500/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

            <div>
              {/* Badge & Category */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-800">
                  {project.category}
                </span>
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-300 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{project.badge}</span>
                </span>
              </div>

              {/* Title & Short Description */}
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors mb-3">
                {project.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-purple-200 leading-relaxed mb-6">
                {project.shortDesc}
              </p>

              {/* Features List Highlights */}
              <div className="space-y-1.5 mb-6">
                {project.features.slice(0, 3).map((feature, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs font-medium text-slate-700 dark:text-purple-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-purple-100 dark:border-purple-800/40">
              <button
                onClick={() => setSelectedProject(project)}
                className="text-xs font-bold text-pink-600 dark:text-pink-300 hover:underline flex items-center space-x-1"
              >
                <span>Full Details & Architecture</span>
                <Layers className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center space-x-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 hover:scale-110 transition-transform"
                  title="GitHub Repository"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>


                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-md flex items-center space-x-1.5 hover:scale-105 transition-all"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View More Projects Button */}
      <div className="text-center mt-12">
        <button
          onClick={() => setShowAllModal(true)}
          className="px-8 py-3.5 rounded-2xl text-sm font-bold text-slate-800 dark:text-purple-100 glass-panel border border-purple-300 dark:border-purple-700 hover:bg-purple-100/50 dark:hover:bg-purple-900/50 transition-all inline-flex items-center space-x-2 glow-pill"
        >
          <PlusCircle className="w-4 h-4 text-pink-500" />
          <span>View More Projects Gallery</span>
        </button>
      </div>

      {/* Single Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Expanded Projects Gallery Modal */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel p-8 max-w-4xl w-full max-h-[85vh] overflow-y-auto rounded-3xl relative border border-purple-300 dark:border-purple-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-purple-200 dark:border-purple-800">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-pink-500" />
                <span>Renuka's Projects Gallery</span>
              </h3>
              <button
                onClick={() => setShowAllModal(false)}
                className="px-3 py-1.5 rounded-xl bg-pink-100 text-pink-600 font-bold text-xs"
              >
                Close Gallery
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div key={proj.id} className="p-5 rounded-2xl glass-card border border-purple-200 dark:border-purple-800">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-300">
                    {proj.category}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">{proj.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-purple-200 mt-1">{proj.shortDesc}</p>
                  <button
                    onClick={() => {
                      setShowAllModal(false);
                      setSelectedProject(proj);
                    }}
                    className="mt-3 text-xs font-bold text-pink-500 hover:underline flex items-center space-x-1"
                  >
                    <span>View Specifications →</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
