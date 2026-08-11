import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, User, HelpCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function AskPortfolioModal({ isOpen, onClose }) {
  const { aiKnowledge } = PORTFOLIO_DATA;
  const [messages, setMessages] = useState([
    { sender: 'bot', text: aiKnowledge.greetings }
  ]);
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const handleAsk = (qText) => {
    const question = qText || query;
    if (!question.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: question }];
    
    // Find answer matching knowledge base
    const lower = question.toLowerCase();
    let reply = "I'm Renuka's AI assistant! Renuka is a BTech IT student, Java & Full-Stack developer. Ask about her skills, projects, learning goals, or contact info!";

    if (lower.includes('tech') || lower.includes('skill') || lower.includes('know') || lower.includes('stack')) {
      reply = aiKnowledge.faqs[0].a;
    } else if (lower.includes('project') || lower.includes('build') || lower.includes('work') || lower.includes('publicplus')) {
      reply = aiKnowledge.faqs[1].a;
    } else if (lower.includes('learn') || lower.includes('explor') || lower.includes('future')) {
      reply = aiKnowledge.faqs[2].a;
    } else if (lower.includes('contact') || lower.includes('email') || lower.includes('hire') || lower.includes('reach')) {
      reply = aiKnowledge.faqs[3].a;
    } else if (lower.includes('job') || lower.includes('intern') || lower.includes('role')) {
      reply = aiKnowledge.faqs[4].a;
    }

    setMessages([...newMessages, { sender: 'bot', text: reply }]);
    setQuery('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="glass-panel w-full max-w-md rounded-3xl border border-purple-300 dark:border-purple-700 bg-white/95 dark:bg-slate-900/95 shadow-2xl overflow-hidden flex flex-col h-[520px]"
        >
          {/* Bot Header */}
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight flex items-center space-x-1">
                  <span>Portfolio AI Assistant</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </h3>
                <span className="text-[10px] text-purple-100 opacity-90">Instant Answers about Renuka</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick FAQ Suggestion Pills */}
          <div className="p-3 bg-purple-50 dark:bg-purple-950/50 border-b border-purple-100 dark:border-purple-800/40 flex overflow-x-auto gap-2 scrollbar-none">
            {aiKnowledge.faqs.map((faq, i) => (
              <button
                key={i}
                onClick={() => handleAsk(faq.q)}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700 whitespace-nowrap shrink-0 hover:bg-pink-100"
              >
                {faq.q}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start space-x-2 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-pink-500 text-white'
                      : 'bg-purple-600 text-white'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`p-3 rounded-2xl text-xs sm:text-sm max-w-[80%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-pink-500 text-white rounded-tr-none'
                      : 'glass-card border border-purple-200 dark:border-purple-800 text-slate-800 dark:text-purple-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="p-3 border-t border-purple-100 dark:border-purple-800/40 bg-white/50 dark:bg-slate-900/50 flex items-center space-x-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about skills, projects, contact..."
              className="flex-1 px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-950 border border-purple-200 dark:border-purple-800 outline-none text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
