import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, Eraser, RotateCcw, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function CreativeSection() {
  const { creativeSide } = PORTFOLIO_DATA;
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#F472B6');
  const [lineWidth, setLineWidth] = useState(4);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set default canvas size
    canvas.width = canvas.parentElement.clientWidth || 600;
    canvas.height = 240;

    // Draw initial creative placeholder note
    ctx.font = '14px Inter, sans-serif';
    ctx.fillStyle = '#C084FC';
    ctx.fillText('✨ Interactive Creative Canvas — Express your idea here!', 20, 30);
  }, []);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    ctx.beginPath();
    ctx.moveTo(
      (e.clientX || e.touches[0].clientX) - rect.left,
      (e.clientY || e.touches[0].clientY) - rect.top
    );
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.lineTo(
      (e.clientX || e.touches[0].clientX) - rect.left,
      (e.clientY || e.touches[0].clientY) - rect.top
    );
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <section id="creative" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300">
          ART & EXPRESSION
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Beyond <span className="text-gradient">Technology 🎨</span>
        </h2>
        <p className="text-slate-600 dark:text-purple-200 text-sm sm:text-base">
          {creativeSide.intro}
        </p>
      </div>

      {/* Creative Interests Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {creativeSide.interests.map((interest, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -6, rotateZ: idx % 2 === 0 ? 1 : -1 }}
            className="glass-card p-6 rounded-3xl border border-purple-200/50 dark:border-purple-800/40 group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-500 text-white flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              {interest.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition-colors">
              {interest.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-purple-200 mt-2 leading-relaxed">
              {interest.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Interactive Canvas Workspace */}
      <div className="max-w-3xl mx-auto glass-panel p-6 rounded-3xl border border-purple-300/50 dark:border-purple-800/50 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5 text-pink-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Mini Digital Doodle Pad
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            {/* Color Pickers */}
            {['#F472B6', '#C084FC', '#38BDF8', '#4ADE80', '#FDBA74'].map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-purple-500' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}

            <button
              onClick={clearCanvas}
              className="p-1.5 rounded-lg bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-300 hover:scale-110 transition-transform ml-2"
              title="Clear Canvas"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* HTML5 Canvas Element */}
        <div className="w-full bg-white dark:bg-slate-950 rounded-2xl overflow-hidden border border-purple-200 dark:border-purple-800 shadow-inner cursor-crosshair">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="w-full h-[240px] block touch-none"
          />
        </div>
      </div>
    </section>
  );
}
