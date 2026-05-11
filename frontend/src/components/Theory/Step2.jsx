// Step2.jsx — Quantum Superposition + Interactive Bloch Sphere
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlockMath, InlineMath } from 'react-katex';

// SVG Bloch Sphere component
function BlochSphere({ state }) {
  const states = {
    '0': { theta: 0, label: '|0⟩', color: '#00e5ff', description: 'North pole — classical 0' },
    '1': { theta: Math.PI, label: '|1⟩', color: '#b84fff', description: 'South pole — classical 1' },
    '+': { theta: Math.PI / 2, label: '|+⟩', color: '#00ff88', description: 'Equator — superposition (H|0⟩)' },
    '-': { theta: Math.PI / 2, label: '|−⟩', color: '#ffd700', description: 'Equator — superposition (H|1⟩)' },
  };

  const s = states[state] || states['0'];
  const phi = state === '-' ? Math.PI : 0;

  // 3D to 2D projection (isometric-ish Bloch sphere)
  const cx = 100, cy = 100, r = 72;
  const bx = cx + r * Math.sin(s.theta) * Math.cos(phi);
  const by = cy - r * Math.cos(s.theta);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 220" className="w-52 h-52">
        {/* Sphere outline */}
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.35}
          fill="none" stroke="rgba(0,229,255,0.15)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={r}
          fill="rgba(0,229,255,0.03)" stroke="rgba(0,229,255,0.2)" strokeWidth="1.5" />

        {/* Axes */}
        <line x1={cx} y1={cy - r - 10} x2={cx} y2={cy + r + 10}
          stroke="rgba(0,229,255,0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={cx - r - 10} y1={cy} x2={cx + r + 10} y2={cy}
          stroke="rgba(0,229,255,0.2)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Axis labels */}
        <text x={cx} y={cy - r - 14} textAnchor="middle" fill="#00e5ff" fontSize="10" fontFamily="JetBrains Mono">|0⟩</text>
        <text x={cx} y={cy + r + 22} textAnchor="middle" fill="#b84fff" fontSize="10" fontFamily="JetBrains Mono">|1⟩</text>
        <text x={cx + r + 14} y={cy + 4} textAnchor="middle" fill="rgba(0,229,255,0.5)" fontSize="9" fontFamily="JetBrains Mono">|+⟩</text>

        {/* State vector arrow */}
        <motion.line
          key={state}
          x1={cx} y1={cy}
          x2={bx} y2={by}
          stroke={s.color}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 6px ${s.color})` }}
        />

        {/* Arrowhead */}
        <motion.circle
          key={`dot-${state}`}
          cx={bx} cy={by} r={5}
          fill={s.color}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          style={{ filter: `drop-shadow(0 0 8px ${s.color})` }}
        />

        {/* State label */}
        <motion.text
          key={`label-${state}`}
          x={bx + (bx > cx ? 10 : -10)}
          y={by + (by < cy ? -8 : 14)}
          textAnchor={bx > cx ? 'start' : 'end'}
          fill={s.color}
          fontSize="13"
          fontFamily="JetBrains Mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {s.label}
        </motion.text>
      </svg>

      <AnimatePresence mode="wait">
        <motion.p
          key={state}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="text-center text-xs font-mono mt-1"
          style={{ color: s.color }}
        >
          {s.description}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function Step2() {
  const [qubitState, setQubitState] = useState('0');

  const applyH = () => {
    setQubitState((s) => (s === '0' ? '+' : s === '1' ? '-' : s === '+' ? '0' : '1'));
  };
  const applyX = () => {
    setQubitState((s) => (s === '0' ? '1' : s === '1' ? '0' : s === '+' ? '+' : '-'));
  };

  return (
    <div>
      <div className="section-tag">Step 2 · Quantum Mechanics</div>
      <h3 className="heading-lg font-display mt-3 mb-6">
        Superposition
      </h3>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-[#7ab3cc] leading-relaxed mb-4">
            A classical bit is either 0 or 1. A quantum bit (qubit) can exist in a
            <strong style={{ color: '#00e5ff' }}> superposition</strong> — both simultaneously.
          </p>
        <p className="text-[#7ab3cc] leading-relaxed mb-6">
          The Hadamard gate H is the key ingredient. It maps:
        </p>

        <div className="space-y-3 mb-6">
          <div className="glass p-4 rounded-xl">
            <BlockMath math="H|0\rangle = \frac{|0\rangle + |1\rangle}{\sqrt{2}} = |{+}\rangle" />
          </div>
          <div className="glass p-4 rounded-xl">
            <BlockMath math="H|1\rangle = \frac{|0\rangle - |1\rangle}{\sqrt{2}} = |{-}\rangle" />
          </div>
        </div>

        <p className="text-[#7ab3cc] leading-relaxed text-sm mb-6">
          The state <InlineMath math="|{-}\rangle" /> is key for the Deutsch algorithm —
          it enables <strong style={{ color: '#b84fff' }}>phase kickback</strong> from the oracle.
        </p>

        {/* Gate buttons */}
        <div className="glass-strong rounded-xl p-5">
          <p className="font-mono text-xs mb-3 tracking-widest uppercase" style={{ color: '#3d6b85' }}>
            ▸ Apply Gates to the Qubit
          </p>
          <div className="flex gap-3 flex-wrap">
            {[
              { label: 'H (Hadamard)', action: applyH, color: '#00e5ff' },
              { label: 'X (NOT)', action: applyX, color: '#b84fff' },
              { label: 'Reset |0⟩', action: () => setQubitState('0'), color: '#7ab3cc' },
              { label: 'Set |1⟩', action: () => setQubitState('1'), color: '#7ab3cc' },
            ].map((btn) => (
              <motion.button
                key={btn.label}
                onClick={btn.action}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded text-xs font-mono border transition-all duration-200"
                style={{ borderColor: btn.color, color: btn.color, background: `${btn.color}10` }}
              >
                {btn.label}
              </motion.button>
            ))}
          </div>

          <div className="mt-3 font-mono text-sm">
            Current state: <span className="glow-text-cyan">{
              { '0': '|0⟩', '1': '|1⟩', '+': '|+⟩ = (|0⟩+|1⟩)/√2', '-': '|−⟩ = (|0⟩−|1⟩)/√2' }[qubitState]
            }</span>
          </div>
        </div>
      </div>

      {/* Bloch sphere */}
      <div className="flex flex-col items-center gap-6">
        <p className="font-mono text-xs tracking-widest uppercase" style={{ color: '#3d6b85' }}>
          ▸ Bloch Sphere Visualization
        </p>
        <div className="glass-strong rounded-2xl p-8 glow-border-cyan">
          <BlochSphere state={qubitState} />
        </div>
      </div>
    </div>
  </div>
  );
}
