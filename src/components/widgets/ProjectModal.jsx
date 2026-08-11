import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';


export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 rounded-3xl relative border border-purple-300 dark:border-purple-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl space-y-6"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 hover:scale-110"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header info */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300">
                {project.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-300">
                {project.badge}
              </span>
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {project.title}
            </h3>
          </div>

          {/* 3D Graphic Canvas Placeholder / Mockup Header */}
          <div className="w-full h-48 rounded-2xl bg-gradient-to-tr from-pink-400 via-purple-500 to-sky-400 p-1 flex items-center justify-center shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[2px]" />
            <div className="relative z-10 text-center text-white space-y-2 p-6">
              <Sparkles className="w-10 h-10 mx-auto text-amber-300 animate-pulse" />
              <h4 className="text-2xl font-black tracking-wide">{project.title}</h4>
              <p className="text-xs text-purple-100 font-medium max-w-sm mx-auto">{project.shortDesc}</p>
            </div>
          </div>

          {/* Full Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Project Deep-Dive</h4>
            <p className="text-sm text-slate-700 dark:text-purple-200 leading-relaxed">
              {project.fullDesc}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Architecture & Features</h4>
            <div className="space-y-2">
              {project.features.map((feat, i) => (
                <div key={i} className="flex items-start space-x-2.5 text-sm text-slate-800 dark:text-purple-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-xl text-xs font-bold bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-purple-100 dark:border-purple-800/40 flex items-center space-x-4">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 flex items-center space-x-2 hover:scale-105 transition-transform"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-800 dark:text-purple-100 glass-panel flex items-center space-x-2 hover:bg-purple-100/50 dark:hover:bg-purple-900/50 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Code</span>
            </a>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
