// Step5.jsx — Classical vs Quantum comparison
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlockMath } from 'react-katex';

function ClassicalDemo() {
  const [step, setStep] = useState(0);
  const steps = [
    { label: 'Query f(0)', result: 'f(0) = 0', color: '#7ab3cc' },
    { label: 'Query f(1)', result: 'f(1) = 0', color: '#7ab3cc' },
    { label: 'Compare', result: '0 = 0 → CONSTANT', color: '#00e5ff' },
  ];

  return (
    <div className="space-y-3">
      {steps.map((s, i) => (
        <motion.div key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: i <= step ? 1 : 0.2, x: 0 }}
          className="glass rounded-lg px-4 py-3 flex items-center gap-4">
          <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-mono
            ${i <= step ? 'border-[#00e5ff] text-[#00e5ff]' : 'border-[#3d6b85] text-[#3d6b85]'}`}>
            {i + 1}
          </div>
          <div>
            <div className="font-mono text-xs" style={{ color: '#3d6b85' }}>{s.label}</div>
            <div className="font-mono text-sm mt-0.5" style={{ color: i <= step ? s.color : '#3d6b85' }}>
              {i <= step ? s.result : '...'}
            </div>
          </div>
        </motion.div>
      ))}
      <button
        onClick={() => setStep((s) => Math.min(2, s + 1))}
        disabled={step === 2}
        className="btn-outline-quantum text-xs py-2 px-4 w-full mt-2 disabled:opacity-40">
        {step === 2 ? '✓ Done (2 queries used)' : 'Next Query →'}
      </button>
      {step > 0 && (
        <button onClick={() => setStep(0)} className="text-xs font-mono w-full text-center"
          style={{ color: '#3d6b85' }}>Reset</button>
      )}
    </div>
  );
}

function QuantumDemo() {
  const [ran, setRan] = useState(false);

  return (
    <div className="space-y-3">
      <motion.div className="glass rounded-lg px-4 py-3">
        <div className="font-mono text-xs mb-1" style={{ color: '#3d6b85' }}>Prepare |0⟩|1⟩ → H⊗H</div>
        <div className="font-mono text-sm" style={{ color: '#b84fff' }}>
          |+⟩|−⟩ (superposition of ALL inputs at once)
        </div>
      </motion.div>
      <motion.div className="glass rounded-lg px-4 py-3">
        <div className="font-mono text-xs mb-1" style={{ color: '#3d6b85' }}>Apply Oracle U_f once</div>
        <div className="font-mono text-sm" style={{ color: '#00e5ff' }}>Phase kickback encodes f(0) ⊕ f(1)</div>
      </motion.div>
      <motion.div className="glass rounded-lg px-4 py-3">
        <div className="font-mono text-xs mb-1" style={{ color: '#3d6b85' }}>Apply H, Measure</div>
        <div className="font-mono text-sm" style={{ color: ran ? '#00ff88' : '#3d6b85' }}>
          {ran ? '|0⟩ measured → CONSTANT ✓' : '...waiting'}
        </div>
      </motion.div>

      <motion.button
        onClick={() => setRan(true)}
        disabled={ran}
        whileHover={!ran ? { scale: 1.02 } : {}}
        whileTap={!ran ? { scale: 0.97 } : {}}
        className="btn-quantum text-xs py-3 px-4 w-full disabled:opacity-60 mt-2">
        {ran ? '⚡ Done — 1 Query Used!' : '⚡ Run Quantum Circuit'}
      </motion.button>
      {ran && <button onClick={() => setRan(false)} className="text-xs font-mono w-full text-center"
        style={{ color: '#3d6b85' }}>Reset</button>}
    </div>
  );
}

export default function Step5() {
  return (
    <div>
      <div className="section-tag">Step 5 · Speedup</div>
      <h3 className="heading-lg font-display mt-3 mb-6">Why It's Faster</h3>
      <p className="text-[#7ab3cc] leading-relaxed mb-10 max-w-2xl">
        The Deutsch Algorithm is the first proof in history that a quantum computer can
        outperform a classical computer on a concrete task.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="glass-strong rounded-2xl p-7">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">🖥️</span>
            <div>
              <h4 className="font-display text-sm tracking-widest uppercase" style={{ color: '#7ab3cc' }}>Classical</h4>
              <div className="font-mono text-xs mt-0.5" style={{ color: '#3d6b85' }}>Must evaluate sequentially</div>
            </div>
          </div>
          <ClassicalDemo />
          <div className="glass rounded-xl p-4 mt-4 text-center">
            <BlockMath math="\text{Queries needed: } O(2)" />
          </div>
        </div>

        <div className="glass-strong rounded-2xl p-7 glow-border-cyan">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">⚛️</span>
            <div>
              <h4 className="font-display text-sm tracking-widest uppercase glow-text-cyan">Quantum</h4>
              <div className="font-mono text-xs mt-0.5" style={{ color: '#3d6b85' }}>Evaluates all inputs simultaneously</div>
            </div>
          </div>
          <QuantumDemo />
          <div className="glass rounded-xl p-4 mt-4 text-center">
            <BlockMath math="\text{Queries needed: } O(1)" />
          </div>
        </div>
      </div>

      {/* Big statement */}
      <motion.div
        className="text-center py-12"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="font-display text-5xl md:text-7xl font-black tracking-tight glow-text-cyan mb-4">
          1 Query.
        </div>
        <div className="font-display text-5xl md:text-7xl font-black tracking-tight glow-text-violet mb-8">
          Always.
        </div>
        <p className="font-mono text-lg" style={{ color: '#7ab3cc' }}>
          No matter what the oracle hides,<br />the quantum algorithm always answers in exactly one query.
        </p>
      </motion.div>

      <div className="glass rounded-xl p-6 text-center">
        <BlockMath math="\text{Deutsch speedup: } \frac{2 \text{ classical queries}}{1 \text{ quantum query}} = 2\times" />
        <p className="text-[#7ab3cc] text-sm mt-2">
          This 2× factor was the spark. Deutsch-Jozsa extended it to exponential speedup.
        </p>
      </div>
    </div>
  );
}
