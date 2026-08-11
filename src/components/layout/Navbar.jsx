import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Sparkles, MessageSquareHeart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function Navbar({ isDarkMode, setIsDarkMode, onOpenAskAI }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Journey', href: '#journey' },
    { name: 'Experience', href: '#experience' },
    { name: 'Creative', href: '#creative' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 transition-all duration-300">
      <nav
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          isScrolled
            ? 'glass-panel py-3 px-6 shadow-xl border-purple-300/40 dark:border-purple-800/40'
            : 'bg-white/40 dark:bg-slate-900/40 backdrop-blur-md py-4 px-6 border border-white/40 dark:border-purple-900/30'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center space-x-2 text-xl font-bold tracking-tight text-gradient interactive-hover"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-pink-400 via-purple-500 to-sky-400 flex items-center justify-center text-white text-sm shadow-md">
              R
            </span>
            <span>RENuka</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1 font-medium text-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-slate-700 dark:text-purple-200 hover:text-pink-600 dark:hover:text-pink-300 hover:bg-pink-100/50 dark:hover:bg-purple-900/40 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons & Theme Switcher */}
          <div className="flex items-center space-x-3">
            {/* Ask AI Widget Button */}
            <button
              onClick={onOpenAskAI}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm hover:shadow-md hover:scale-105 transition-all"
              title="Ask Portfolio Bot"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask Portfolio 🤖</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 hover:scale-110 transition-transform"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-purple-600" />}
            </button>

            {/* CTA Button */}
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-xl text-white bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 shadow-md hover:shadow-lg hover:brightness-110 transition-all glow-pill"
            >
              Let's Connect
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pt-4 border-t border-purple-200/40 dark:border-purple-800/40 flex flex-col space-y-2 overflow-hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-purple-200 hover:bg-pink-100/50 dark:hover:bg-purple-900/40"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAskAI();
                  }}
                  className="flex items-center space-x-2 text-xs font-semibold px-4 py-2 rounded-xl bg-purple-500 text-white"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ask My Portfolio 🤖</span>
                </button>

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-bold px-4 py-2 rounded-xl text-white bg-gradient-to-r from-pink-500 to-purple-500"
                >
                  Let's Connect
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
