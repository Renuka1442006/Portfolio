import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Database, Rocket, Cpu, CornerDownLeft, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function CodingSection() {
  const { codingStats } = PORTFOLIO_DATA;
  const [inputCommand, setInputCommand] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'sys', text: 'Renuka Developer Terminal v2.5' },
    { type: 'sys', text: 'Type "help" to view interactive commands.' },
    { type: 'output', text: '> learning...\n> solving...\n> building...\n> improving...\n> repeat();' }
  ]);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = inputCommand.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setTerminalHistory([]);
      setInputCommand('');
      return;
    }

    const found = codingStats.terminalCommands.find((c) => c.cmd === cmd);
    let outputText = found
      ? found.output
      : `Command not recognized: "${cmd}". Type "help" for valid commands.`;

    setTerminalHistory((prev) => [
      ...prev,
      { type: 'cmd', text: `renuka@dev:~$ ${cmd}` },
      { type: 'output', text: outputText }
    ]);
    setInputCommand('');
  };

  const statCards = [
    { label: "DSA Problems Solved", value: codingStats.dsaSolved, icon: Code, color: "from-pink-500 to-rose-500" },
    { label: "SQL Problems Solved", value: codingStats.sqlSolved, icon: Database, color: "from-purple-500 to-indigo-500" },
    { label: "Projects Built", value: codingStats.projectsBuilt, icon: Rocket, color: "from-sky-500 to-blue-500" },
    { label: "Technologies Learned", value: codingStats.technologiesLearned, icon: Cpu, color: "from-amber-400 to-orange-500" }
  ];

  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
          PROBLEM SOLVING & CLI
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          I Love <span className="text-gradient">Solving Problems</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          Track record in algorithm practice, data structures, and interactive CLI interaction.
        </p>
      </div>

      {/* Editable Stats Counters Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {statCards.map((stat, idx) => {
          const IconComp = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-3xl border border-purple-200/50 dark:border-purple-800/40 text-center relative overflow-hidden group"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-transform`}>
                <IconComp className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-purple-600 dark:text-purple-300">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Developer Terminal Box */}
      <div className="max-w-3xl mx-auto rounded-3xl glass-panel border border-purple-300/50 dark:border-purple-800/50 overflow-hidden shadow-2xl bg-slate-950/90 text-slate-100 font-mono text-sm">
        {/* Terminal Header Bar */}
        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-slate-400 font-sans ml-2 flex items-center space-x-1">
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>renuka@dev-portfolio:~$</span>
            </span>
          </div>
          <span className="text-[10px] text-purple-400 font-sans bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
            Interactive CLI
          </span>
        </div>

        {/* Terminal Body Output */}
        <div className="p-6 h-64 overflow-y-auto space-y-3 scrollbar-thin">
          {terminalHistory.map((item, i) => (
            <div key={i} className="leading-relaxed">
              {item.type === 'cmd' ? (
                <p className="text-pink-400 font-bold">{item.text}</p>
              ) : item.type === 'sys' ? (
                <p className="text-purple-300 text-xs">{item.text}</p>
              ) : (
                <p className="text-emerald-300 text-xs sm:text-sm whitespace-pre-wrap pl-2 border-l-2 border-emerald-500/40">{item.text}</p>
              )}
            </div>
          ))}
        </div>

        {/* Command Form Input */}
        <form onSubmit={handleCommandSubmit} className="bg-slate-900/90 px-4 py-3 border-t border-slate-800 flex items-center space-x-2">
          <span className="text-pink-400 font-bold">renuka@dev:~$</span>
          <input
            type="text"
            value={inputCommand}
            onChange={(e) => setInputCommand(e.target.value)}
            placeholder="Type 'help', 'skills', 'projects', 'about'..."
            className="flex-1 bg-transparent text-pink-200 outline-none text-sm placeholder-slate-600 font-mono"
          />
          <button type="submit" className="p-1.5 rounded bg-purple-600 hover:bg-purple-500 text-white text-xs">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
