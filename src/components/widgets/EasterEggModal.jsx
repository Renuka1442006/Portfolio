import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Trophy, X } from 'lucide-react';

export default function EasterEggModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      // Fire confetti burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="glass-panel max-w-sm w-full p-8 rounded-3xl text-center relative border border-pink-300 dark:border-pink-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl space-y-4"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-400 via-purple-500 to-amber-300 text-white flex items-center justify-center text-3xl mx-auto shadow-lg animate-bounce">
            🎉
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 inline-block">
            SECRET EASTER EGG DISCOVERED!
          </span>

          <h3 className="text-2xl font-black text-slate-900 dark:text-white">
            Curious Developer Badge 🏆
          </h3>

          <p className="text-xs text-slate-600 dark:text-purple-200 leading-relaxed">
            "You unlocked Renuka's secret developer easter egg! Curiosity is the single most valuable trait of a successful software engineer."
          </p>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 shadow-md"
          >
            Keep Exploring 🚀
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
