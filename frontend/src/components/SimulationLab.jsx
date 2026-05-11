// SimulationLab.jsx — The 3-panel centrepiece
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSimulation } from '../hooks/useSimulation';
import CircuitDiagram from './CircuitDiagram';
import ResultsDashboard from './ResultsDashboard';

const ORACLES = [
  { value: 'constant_0', label: 'Constant-0', math: 'f(x) = 0', desc: 'Always returns 0', color: '#00e5ff' },
  { value: 'constant_1', label: 'Constant-1', math: 'f(x) = 1', desc: 'Always returns 1', color: '#00b8d4' },
  { value: 'balanced_xor', label: 'Balanced (XOR)', math: 'f(x) = x', desc: 'Identity function', color: '#b84fff' },
  { value: 'balanced_not', label: 'Balanced (NOT)', math: 'f(x) = ¬x', desc: 'Complement function', color: '#8b3dff' },
];

// Electricity burst animation
function ElectricityBurst() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
      {[...Array(8)].map((_, i) => (
        <motion.div key={i}
          className="absolute w-1 h-1 rounded-full bg-[#00e5ff]"
          style={{ left: '50%', top: '50%' }}
          initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
          animate={{
            scale: [0, 1, 0],
            x: Math.cos((i * Math.PI * 2) / 8) * 60,
            y: Math.sin((i * Math.PI * 2) / 8) * 60,
            opacity: [1, 0.8, 0],
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

// Loading decoherence animation
function QuantumLoader() {
  return (
    <div className="flex flex-col items-center gap-6 py-12">
      <div className="relative w-20 h-20">
        {[0, 1, 2].map((i) => (
          <motion.div key={i}
            className="absolute inset-0 rounded-full border border-[#00e5ff]"
            animate={{ scale: [1, 1.5 + i * 0.3, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 1.5, delay: i * 0.4, repeat: Infinity }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[#00e5ff] font-display text-lg">⚛</span>
        </div>
      </div>
      <div className="font-mono text-sm" style={{ color: '#7ab3cc' }}>
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          Collapsing wavefunction...
        </motion.span>
      </div>
    </div>
  );
}

export default function SimulationLab({ onResult }) {
  const [oracleType, setOracleType] = useState('constant_0');
  const [mode, setMode] = useState('statevector');
  const [shots, setShots] = useState(1024);
  const [burst, setBurst] = useState(false);

  const { loading, result, error, animating, runSimulation } = useSimulation();

  const handleRun = async () => {
    setBurst(true);
    setTimeout(() => setBurst(false), 800);
    const data = await runSimulation({ oracleType, shots, mode });
    if (data && onResult) onResult(data);
  };

  const selectedOracle = ORACLES.find((o) => o.value === oracleType);

  return (
    <section id="lab" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-tag justify-center">Run the Circuit</div>
          <h2 className="heading-lg font-display mt-4">Simulation Lab</h2>
          <p className="mt-3 text-[#7ab3cc] max-w-xl mx-auto">
            Choose an oracle, configure parameters, and run a real Qiskit simulation.
          </p>
        </div>

        {/* 3-panel layout */}
        <div className="grid lg:grid-cols-[280px_1fr_360px] gap-6 items-start">

          {/* ── LEFT PANEL: Circuit Builder ── */}
          <div className="glass-strong rounded-2xl p-6 space-y-6">
            <h3 className="font-display text-sm tracking-widest uppercase glow-text-cyan">Circuit Builder</h3>

            {/* Oracle selector */}
            <div>
              <label className="font-mono text-xs tracking-widest uppercase mb-3 block" style={{ color: '#3d6b85' }}>
                Oracle Type
              </label>
              <div className="space-y-2">
                {ORACLES.map((o) => (
                  <motion.button
                    key={o.value}
                    onClick={() => setOracleType(o.value)}
                    whileHover={{ x: 4 }}
                    className="w-full text-left p-3 rounded-lg border transition-all duration-200"
                    style={{
                      borderColor: oracleType === o.value ? o.color : 'rgba(0,229,255,0.1)',
                      background: oracleType === o.value ? `${o.color}15` : 'transparent',
                    }}>
                    <div className="font-mono text-sm" style={{ color: oracleType === o.value ? o.color : '#7ab3cc' }}>
                      {o.label}
                    </div>
                    <div className="font-mono text-xs mt-0.5" style={{ color: '#3d6b85' }}>
                      {o.math} · {o.desc}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Mode toggle */}
            <div>
              <label className="font-mono text-xs tracking-widest uppercase mb-3 block" style={{ color: '#3d6b85' }}>
                Simulation Mode
              </label>
              <div className="flex rounded-lg overflow-hidden border border-[rgba(0,229,255,0.2)]">
                {['statevector', 'sampling'].map((m) => (
                  <button key={m} onClick={() => setMode(m)}
                    className="flex-1 py-2 font-mono text-xs transition-all duration-200"
                    style={{
                      background: mode === m ? 'rgba(0,229,255,0.15)' : 'transparent',
                      color: mode === m ? '#00e5ff' : '#3d6b85',
                    }}>
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Shots slider */}
            <div>
              <label className="font-mono text-xs tracking-widest uppercase mb-3 flex justify-between" style={{ color: '#3d6b85' }}>
                <span>Shots</span>
                <span className="glow-text-cyan">{shots}</span>
              </label>
              <input type="range" min="1" max="1024" value={shots}
                onChange={(e) => setShots(Number(e.target.value))}
                className="w-full accent-[#00e5ff]" />
              <div className="flex justify-between font-mono text-xs mt-1" style={{ color: '#3d6b85' }}>
                <span>1</span><span>1024</span>
              </div>
            </div>

            {/* Run button */}
            <motion.button
              onClick={handleRun}
              disabled={loading}
              className="btn-quantum w-full relative overflow-hidden"
              whileHover={!loading ? { scale: 1.02 } : {}}
              whileTap={!loading ? { scale: 0.97 } : {}}
            >
              {burst && <ElectricityBurst />}
              <span className="relative z-10">
                {loading ? '⚛ Running...' : '⚡ Run Simulation'}
              </span>
            </motion.button>

            {error && (
              <div className="glass rounded-lg p-3 text-xs font-mono border border-red-500/30 text-red-400">
                ⚠ {error}
              </div>
            )}
          </div>

          {/* ── CENTRE PANEL: Live Circuit ── */}
          <div className="glass-strong rounded-2xl p-6 space-y-6">
            <h3 className="font-display text-sm tracking-widest uppercase glow-text-cyan">Live Circuit</h3>

            <div className="glass rounded-xl p-4">
              <CircuitDiagram oracleType={oracleType} animating={animating} />
            </div>

            {/* Oracle detail */}
            <div className="glass rounded-xl p-4">
              <p className="font-mono text-xs mb-2 tracking-widest uppercase" style={{ color: '#3d6b85' }}>
                Selected Oracle
              </p>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: selectedOracle?.color }} />
                <span className="font-mono text-sm" style={{ color: selectedOracle?.color }}>
                  {selectedOracle?.label}
                </span>
                <span className="font-mono text-xs" style={{ color: '#3d6b85' }}>
                  — {selectedOracle?.math}
                </span>
              </div>
            </div>

            {/* ASCII circuit */}
            {result && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="glass rounded-xl p-4">
                <p className="font-mono text-xs mb-2 tracking-widest uppercase" style={{ color: '#3d6b85' }}>
                  Qiskit ASCII Diagram
                </p>
                <pre className="font-mono text-xs overflow-x-auto"
                  style={{ color: '#00e5ff', whiteSpace: 'pre', lineHeight: 1.6 }}>
                  {result.circuit_diagram_ascii}
                </pre>
              </motion.div>
            )}
          </div>

          {/* ── RIGHT PANEL: Results ── */}
          <div className="glass-strong rounded-2xl p-6">
            <h3 className="font-display text-sm tracking-widest uppercase glow-text-cyan mb-4">Results</h3>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <QuantumLoader />
                </motion.div>
              ) : result ? (
                <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <ResultsDashboard result={result} />
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="text-5xl mb-4 opacity-30">⚗️</div>
                  <p className="font-mono text-sm" style={{ color: '#3d6b85' }}>
                    Configure and run the circuit<br />to see results here
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
