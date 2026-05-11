import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Animated quantum circuit SVG background
function QuantumCircuitBg() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="glow-filter">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Horizontal wires */}
      {[15, 35, 55, 75].map((y, i) => (
        <g key={`wire-${i}`}>
          <line x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`}
            stroke="rgba(0,229,255,0.15)" strokeWidth="1" />
          <line x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`}
            stroke="rgba(0,229,255,0.4)" strokeWidth="1"
            strokeDasharray="8 40"
            style={{ animation: `flow-right ${2 + i * 0.5}s linear infinite` }} />
        </g>
      ))}

      {/* Gate boxes */}
      {[
        { x: '12%', y: '12%', label: 'H', color: '#00e5ff' },
        { x: '28%', y: '32%', label: 'X', color: '#b84fff' },
        { x: '45%', y: '52%', label: 'H', color: '#00e5ff' },
        { x: '60%', y: '12%', label: 'U_f', color: '#00ff88' },
        { x: '75%', y: '72%', label: 'H', color: '#00e5ff' },
        { x: '88%', y: '32%', label: 'M', color: '#ffd700' },
        { x: '20%', y: '70%', label: 'H', color: '#00e5ff' },
        { x: '55%', y: '25%', label: 'CNOT', color: '#ff6b35' },
      ].map((gate, i) => (
        <g key={`gate-${i}`} filter="url(#glow-filter)"
          style={{ animation: `pulse-cyan ${2 + (i % 3) * 0.7}s ease-in-out infinite` }}>
          <rect
            x={gate.x} y={gate.y} width="48" height="28" rx="3"
            fill="rgba(0,0,0,0.6)" stroke={gate.color} strokeWidth="1.5"
            transform="translate(-24,-14)"
          />
          <text x={gate.x} y={gate.y}
            textAnchor="middle" dominantBaseline="middle"
            fill={gate.color} fontSize="11" fontFamily="JetBrains Mono, monospace"
          >{gate.label}</text>
        </g>
      ))}

      {/* Qubit nodes */}
      {[
        { cx: '5%', cy: '15%' }, { cx: '5%', cy: '35%' },
        { cx: '5%', cy: '55%' }, { cx: '5%', cy: '75%' },
        { cx: '95%', cy: '15%' }, { cx: '95%', cy: '35%' },
      ].map((node, i) => (
        <circle key={`node-${i}`} {...node} r="6"
          fill="rgba(0,229,255,0.1)" stroke="rgba(0,229,255,0.6)" strokeWidth="1.5"
          style={{ animation: `pulse-cyan ${1.5 + i * 0.4}s ease-in-out infinite` }}
          filter="url(#glow-filter)"
        />
      ))}

      {/* Vertical connections */}
      {[
        { x: '28%', y1: '15%', y2: '35%' },
        { x: '60%', y1: '15%', y2: '55%' },
      ].map((v, i) => (
        <line key={`vert-${i}`} x1={v.x} y1={v.y1} x2={v.x} y2={v.y2}
          stroke="rgba(255,107,53,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
      ))}
    </svg>
  );
}

// Typewriter hook
function useTypewriter(texts, speed = 50) {
  const [displayed, setDisplayed] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (charIdx < texts[textIdx].length) {
      const t = setTimeout(() => {
        setDisplayed((d) => d + texts[textIdx][charIdx]);
        setCharIdx((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed('');
        setCharIdx(0);
        setTextIdx((i) => (i + 1) % texts.length);
      }, 2800);
      return () => clearTimeout(t);
    }
  }, [charIdx, textIdx, texts, speed]);

  return displayed;
}

export default function Hero() {
  const typewriterText = useTypewriter([
    'Superposition enables parallel evaluation',
    'Interference selects the answer in one step',
    'Quantum beats classical — always',
    '1 query. Never 2.',
  ], 45);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background circuit */}
      <QuantumCircuitBg />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020408]" />
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,229,255,0.06) 0%, transparent 70%)' }} />

      {/* Floating equation */}
      <motion.div
        className="absolute top-1/4 right-10 font-mono text-lg opacity-30 glow-text-cyan pointer-events-none"
        animate={{ y: [0, -15, 0], rotate: [0, 3, -3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        f(0) ⊕ f(1)
      </motion.div>
      <motion.div
        className="absolute bottom-1/3 left-12 font-mono text-sm opacity-20 glow-text-violet pointer-events-none"
        animate={{ y: [0, 12, 0], rotate: [0, -2, 2, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        |ψ⟩ = α|0⟩ + β|1⟩
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="section-tag justify-center mb-6"
        >
          Interactive Virtual Lab · Quantum Computing
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="heading-xl font-display mb-6"
        >
          Can a quantum computer solve in one step
          <br />
          <span className="glow-text-cyan">what takes a classical computer two?</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="h-8 mb-12"
        >
          <span className="font-mono text-lg" style={{ color: '#7ab3cc' }}>
            {typewriterText}
            <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-1 animate-pulse" />
          </span>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
            <Link
              to="/theory"
              className="btn-quantum"
            >
              Start Learning
            </Link>

            <Link
              to="/lab"
              className="btn-outline-quantum flex items-center gap-2 group"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-12 group-hover:scale-110">
                <path d="M9 3v15M15 3v15M3 8h18M3 16h18"/>
              </svg>
              Open Circuit Builder
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color: '#3d6b85' }}>
            Scroll to begin
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-[#3d6b85] flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-[#00e5ff] opacity-70" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
