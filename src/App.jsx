import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import CustomCursor from './components/layout/CustomCursor';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import JourneySection from './components/sections/JourneySection';
import BeyondCodeSection from './components/sections/BeyondCodeSection';
import AchievementsSection from './components/sections/AchievementsSection';
import PhilosophySection from './components/sections/PhilosophySection';
import ExploringSection from './components/sections/ExploringSection';
import CodingSection from './components/sections/CodingSection';
import CreativeSection from './components/sections/CreativeSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/layout/Footer';
import AskPortfolioModal from './components/widgets/AskPortfolioModal';
import EasterEggModal from './components/widgets/EasterEggModal';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAskAIOpen, setIsAskAIOpen] = useState(false);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);
  const [keySequence, setKeySequence] = useState('');

  // Synchronize dark class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Konami Code listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      const newSeq = (keySequence + e.key.toLowerCase()).slice(-6);
      setKeySequence(newSeq);
      if (newSeq === 'konami') {
        setIsEasterEggOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keySequence]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-purple-100 relative transition-colors duration-400 font-sans selection:bg-pink-500 selection:text-white bg-grid-pattern">
      {/* Custom Mouse Cursor */}
      <CustomCursor />

      {/* Glass Floating Navigation Bar */}
      <Navbar
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenAskAI={() => setIsAskAIOpen(true)}
      />

      {/* Main Page Content */}
      <main className="relative z-10">
        <HeroSection onOpenAskAI={() => setIsAskAIOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <BeyondCodeSection />
        <AchievementsSection />
        <PhilosophySection />
        <ExploringSection />
        <CodingSection />
        <CreativeSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onTriggerEasterEgg={() => setIsEasterEggOpen(true)} />

      {/* Floating Bottom-Right Ask AI Widget Trigger */}
      <button
        onClick={() => setIsAskAIOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 text-white font-bold text-xs shadow-2xl hover:scale-110 transition-all flex items-center space-x-2 glow-pill cursor-pointer"
        title="Ask My Portfolio"
      >
        <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
        <span>Ask Portfolio 🤖</span>
      </button>

      {/* Modals */}
      <AskPortfolioModal
        isOpen={isAskAIOpen}
        onClose={() => setIsAskAIOpen(false)}
      />

      <EasterEggModal
        isOpen={isEasterEggOpen}
        onClose={() => setIsEasterEggOpen(false)}
      />
    </div>
  );
}
