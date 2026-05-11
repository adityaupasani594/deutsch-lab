// Step1.jsx — Classical Oracle Problem
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlockMath, InlineMath } from 'react-katex';

function CoinFlip() {
  const [flipping, setFlipping] = useState(false);
  const [queries, setQueries] = useState([]);
  const [result, setResult] = useState(null);

  const query = (x) => {
    if (flipping || queries.length >= 2) return;
    setFlipping(true);

    setTimeout(() => {
      // Simulate a hidden constant function: f always returns 0
      const fx = 0; // hidden from user
      const newQ = [...queries, { x, fx }];
      setQueries(newQ);
      setFlipping(false);

      if (newQ.length === 2) {
        const isConstant = newQ[0].fx === newQ[1].fx;
        setResult(isConstant ? 'constant' : 'balanced');
      }
    }, 800);
  };

  const reset = () => { setQueries([]); setResult(null); };

  return (
    <div className="glass rounded-xl p-6 mt-6">
      <p className="text-sm font-mono" style={{ color: '#7ab3cc' }}>
        There is a hidden function f. Query it with 0 or 1 to determine if it's constant or balanced.
      </p>

      <div className="flex gap-4 mt-4">
        {[0, 1].map((x) => (
          <button key={x} onClick={() => query(x)} disabled={flipping}
            className="btn-outline-quantum px-8 py-3 text-lg relative overflow-hidden"
            style={{ minWidth: '80px' }}>
            f({x})
          </button>
        ))}
        <button onClick={reset}
          className="px-4 py-2 rounded border border-[#3d6b85] text-[#3d6b85] font-mono text-xs hover:border-[#7ab3cc] transition-colors">
          Reset
        </button>
      </div>

      {/* Query results */}
      <div className="flex gap-4 mt-4">
        {queries.map((q, i) => (
          <motion.div key={i}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            className="glass-strong rounded-lg px-5 py-3 font-mono"
          >
            <span style={{ color: '#00e5ff' }}>f({q.x})</span>
            <span style={{ color: '#7ab3cc' }}> = </span>
            <span style={{ color: '#ffd700' }}>{q.fx}</span>
          </motion.div>
        ))}
        {flipping && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-full border-2 border-t-[#00e5ff] border-[#071224]"
          />
        )}
      </div>

      {/* Verdict */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 px-4 py-3 rounded-lg font-display text-sm tracking-wider uppercase ${result === 'constant' ? 'verdict-constant' : 'verdict-balanced'}`}
          >
            ✓ Function is {result} — but it took <strong>2 queries</strong>!
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-4 text-xs font-mono" style={{ color: '#3d6b85' }}>
        Classical computers always need at least 2 queries in the worst case.
      </p>
    </div>
  );
}

export default function Step1() {
  return (
    <div>
      <div className="section-tag">Step 1 · Classical Setup</div>
      <h3 className="heading-lg font-display mt-3 mb-6">
        The Oracle Problem
      </h3>
      
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-[#7ab3cc] leading-relaxed mb-4">
            Imagine you are given a black box — an <strong style={{ color: '#e8f4ff' }}>oracle</strong> —
            that computes some function <InlineMath math="f: \{0,1\} \to \{0,1\}" />.
            You cannot see inside it. You can only feed it inputs and observe outputs.
          </p>
        <p className="text-[#7ab3cc] leading-relaxed mb-4">
          The question: is <InlineMath math="f" /> <strong className="glow-text-cyan">constant</strong> (same
          output for both inputs) or <strong className="glow-text-violet">balanced</strong> (different output
          for each input)?
        </p>

        <div className="glass rounded-xl p-5 mb-6">
          <p className="font-mono text-xs mb-3" style={{ color: '#3d6b85' }}>The four possible functions:</p>
          <div className="grid grid-cols-2 gap-3 text-sm font-mono">
            {[
              { name: 'Constant-0', f0: 0, f1: 0, type: 'constant', color: '#00e5ff' },
              { name: 'Constant-1', f0: 1, f1: 1, type: 'constant', color: '#00e5ff' },
              { name: 'Identity', f0: 0, f1: 1, type: 'balanced', color: '#b84fff' },
              { name: 'NOT', f0: 1, f1: 0, type: 'balanced', color: '#b84fff' },
            ].map((fn) => (
              <div key={fn.name} className="glass p-3 rounded-lg">
                <div style={{ color: fn.color }} className="font-display text-xs tracking-widest mb-1">{fn.name}</div>
                <div>f(0)={fn.f0}, f(1)={fn.f1}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-strong rounded-xl p-5">
          <BlockMath math="\text{Classical lower bound: 2 queries}" />
          <p className="text-xs font-mono mt-2" style={{ color: '#7ab3cc' }}>
            In the worst case, you must query f(0) and f(1) to be certain.
          </p>
        </div>
      </div>

        <div>
          <p className="font-mono text-xs mb-3 tracking-widest uppercase" style={{ color: '#3d6b85' }}>
            ▸ Interactive Demo
          </p>
          <CoinFlip />
        </div>
      </div>
    </div>
  );
}
