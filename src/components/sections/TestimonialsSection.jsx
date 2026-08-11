import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, UserCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function TestimonialsSection() {
  const { testimonials } = PORTFOLIO_DATA;
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
          ENDORSEMENTS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          What People <span className="text-gradient">Say</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Feedback from academic professors, Katalyst program guides, and hackathon peers.
        </p>
      </div>

      {/* 3D Carousel Panel */}
      <div className="max-w-3xl mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-8 sm:p-10 rounded-3xl border border-purple-200/60 dark:border-purple-800/40 text-center relative overflow-hidden shadow-2xl"
          >
            <Quote className="w-12 h-12 text-pink-400/40 mx-auto mb-4" />

            <p className="text-base sm:text-lg text-slate-800 dark:text-purple-100 leading-relaxed font-medium italic mb-8">
              "{current.quote}"
            </p>

            <div className="flex items-center justify-center space-x-3">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${current.avatarBg} text-white flex items-center justify-center font-bold text-lg shadow-md`}>
                <UserCheck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {current.author}
                </h4>
                <p className="text-xs text-purple-600 dark:text-purple-300 font-semibold">
                  {current.role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Nav Controls */}
        <div className="flex items-center justify-center space-x-4 mt-8">
          <button
            onClick={prevSlide}
            className="p-3 rounded-2xl glass-panel text-purple-700 dark:text-purple-300 hover:scale-110 transition-transform"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === idx ? 'bg-pink-500 w-8' : 'bg-purple-300 dark:bg-purple-800'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 rounded-2xl glass-panel text-purple-700 dark:text-purple-300 hover:scale-110 transition-transform"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
