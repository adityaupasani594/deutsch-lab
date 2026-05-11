// Step3.jsx — Animated Deutsch Circuit build-up
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlockMath, InlineMath } from 'react-katex';

const CIRCUIT_STEPS = [
  {
    id: 0,
    label: 'Initial State',
    math: '|0\\rangle|1\\rangle',
    desc: 'Two qubits initialized: input |0⟩ and ancilla |1⟩.',
    gates: [],
  },
  {
    id: 1,
    label: 'Hadamard on both',
    math: '\\frac{1}{2}(|0\\rangle+|1\\rangle)(|0\\rangle-|1\\rangle)',
    desc: 'H gates create superposition. The ancilla |1⟩ → |−⟩, enabling phase kickback.',
    gates: ['H0', 'H1'],
  },
  {
    id: 2,
    label: 'Oracle U_f',
    math: '\\frac{(-1)^{f(0)}|0\\rangle + (-1)^{f(1)}|1\\rangle}{\\sqrt{2}} \\otimes |{-}\\rangle',
    desc: 'The oracle encodes f into relative phases — without revealing the values directly.',
    gates: ['H0', 'H1', 'UF'],
  },
  {
    id: 3,
    label: 'Final Hadamard',
    math: '|f(0) \\oplus f(1)\\rangle \\otimes |{-}\\rangle',
    desc: 'The last H on qubit 0 uses interference. Constant → |0⟩, Balanced → |1⟩.',
    gates: ['H0', 'H1', 'UF', 'H0b'],
  },
  {
    id: 4,
    label: 'Measure qubit 0',
    math: '\\text{Result} = f(0) \\oplus f(1)',
    desc: 'Measuring |0⟩ → constant. Measuring |1⟩ → balanced. One query. Done.',
    gates: ['H0', 'H1', 'UF', 'H0b', 'M'],
  },
];

function CircuitSVG({ activeGates }) {
  const w = 520, h = 160;
  const q0y = 55, q1y = 115;
  const gateX = { H0: 110, H1: 110, UF: 230, H0b: 330, M: 420 };

  const isActive = (g) => activeGates.includes(g);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-xl mx-auto">
      {/* Wires */}
      <line x1="30" y1={q0y} x2={w - 20} y2={q0y} stroke="rgba(0,229,255,0.25)" strokeWidth="1.5" />
      <line x1="30" y1={q1y} x2={w - 20} y2={q1y} stroke="rgba(0,229,255,0.25)" strokeWidth="1.5" />

      {/* Animated wire flows */}
      {isActive('H0') && (
        <line x1="30" y1={q0y} x2={w - 20} y2={q0y}
          stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="6 6"
          style={{ animation: 'flow-right 1.2s linear infinite' }} />
      )}
      {isActive('H1') && (
        <line x1="30" y1={q1y} x2={w - 20} y2={q1y}
          stroke="#b84fff" strokeWidth="1.5" strokeDasharray="6 6"
          style={{ animation: 'flow-right 1.2s linear infinite 0.3s' }} />
      )}

      {/* Qubit labels */}
      <text x="10" y={q0y + 5} fill="#00e5ff" fontSize="12" fontFamily="JetBrains Mono">|0⟩</text>
      <text x="10" y={q1y + 5} fill="#b84fff" fontSize="12" fontFamily="JetBrains Mono">|1⟩</text>

      {/* H gate on q0 */}
      {isActive('H0') && (
        <motion.g key="H0" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}>
          <rect x={gateX.H0 - 16} y={q0y - 14} width="32" height="28" rx="3"
            fill="#020408" stroke="#00e5ff" strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 6px #00e5ff)' }} />
          <text x={gateX.H0} y={q0y + 6} textAnchor="middle" fill="#00e5ff"
            fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">H</text>
        </motion.g>
      )}

      {/* H gate on q1 */}
      {isActive('H1') && (
        <motion.g key="H1" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.15 }}>
          <rect x={gateX.H1 - 16} y={q1y - 14} width="32" height="28" rx="3"
            fill="#020408" stroke="#b84fff" strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 6px #b84fff)' }} />
          <text x={gateX.H1} y={q1y + 6} textAnchor="middle" fill="#b84fff"
            fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">H</text>
        </motion.g>
      )}

      {/* Oracle U_f */}
      {isActive('UF') && (
        <motion.g key="UF" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}>
          <rect x={gateX.UF - 24} y={q0y - 14} width="48" height={q1y - q0y + 28} rx="4"
            fill="rgba(0,255,136,0.08)" stroke="#00ff88" strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 8px #00ff88)' }} />
          <text x={gateX.UF} y={(q0y + q1y) / 2 + 5} textAnchor="middle" fill="#00ff88"
            fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">U_f</text>
        </motion.g>
      )}

      {/* Final H on q0 */}
      {isActive('H0b') && (
        <motion.g key="H0b" initial={{ scale: 0, rotate: 180 }} animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 180, delay: 0.2 }}>
          <rect x={gateX.H0b - 16} y={q0y - 14} width="32" height="28" rx="3"
            fill="#020408" stroke="#00e5ff" strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 8px #00e5ff)' }} />
          <text x={gateX.H0b} y={q0y + 6} textAnchor="middle" fill="#00e5ff"
            fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">H</text>
        </motion.g>
      )}

      {/* Measurement */}
      {isActive('M') && (
        <motion.g key="M" initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, delay: 0.3 }}>
          <rect x={gateX.M - 18} y={q0y - 14} width="36" height="28" rx="3"
            fill="rgba(255,215,0,0.1)" stroke="#ffd700" strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 6px #ffd700)' }} />
          <text x={gateX.M} y={q0y + 6} textAnchor="middle" fill="#ffd700"
            fontSize="18" fontFamily="JetBrains Mono">⊙</text>
        </motion.g>
      )}
    </svg>
  );
}

export default function Step3() {
  const [step, setStep] = useState(0);
  const current = CIRCUIT_STEPS[step];

  return (
    <div>
      <div className="section-tag">Step 3 · Circuit</div>
      <h3 className="heading-lg font-display mt-3 mb-6">The Deutsch Circuit</h3>
      <p className="text-[#7ab3cc] leading-relaxed mb-8 max-w-2xl">
        Step through the circuit gate by gate. Watch the quantum state evolve
        and see the mathematical state vector at each stage.
      </p>

      {/* Circuit diagram */}
      <div className="glass-strong rounded-2xl p-8 mb-6">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CircuitSVG activeGates={current.gates} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* State display */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="glass rounded-xl p-5">
          <p className="section-tag text-xs mb-2">{current.label}</p>
          <div className="overflow-x-auto">
            <BlockMath math={current.math} />
          </div>
        </div>
        <div className="glass rounded-xl p-5">
          <p className="font-mono text-xs mb-2 tracking-widest uppercase" style={{ color: '#3d6b85' }}>What's happening</p>
          <p className="text-[#7ab3cc] text-sm leading-relaxed">{current.desc}</p>
        </div>
      </div>

      {/* Step controls */}
      <div className="flex items-center gap-4">
        <button onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="btn-outline-quantum px-6 py-2 text-xs disabled:opacity-30">← Back</button>

        {/* Progress dots */}
        <div className="flex gap-2 flex-1 justify-center">
          {CIRCUIT_STEPS.map((s, i) => (
            <motion.button key={i} onClick={() => setStep(i)}
              className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
              style={{ background: i === step ? '#00e5ff' : 'rgba(0,229,255,0.2)' }}
              whileHover={{ scale: 1.5 }}
            />
          ))}
        </div>

        <button
          onClick={() => setStep(Math.min(CIRCUIT_STEPS.length - 1, step + 1))}
          disabled={step === CIRCUIT_STEPS.length - 1}
          className="btn-outline-quantum px-6 py-2 text-xs disabled:opacity-30">Next →</button>
      </div>
    </div>
  );
}
