// Step4.jsx — Quantum Interference wave visualizaton
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { BlockMath } from 'react-katex';

function WaveCanvas({ type }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let t = 0;
    let animId;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width, h = canvas.height;
      const mid = h / 2;
      const amp = 28, freq = 0.04;

      // Wave 1
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0,229,255,0.7)';
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x++) {
        const y = mid + amp * Math.sin(freq * x + t);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Wave 2 — in phase (constant) or out of phase (balanced)
      const phaseOffset = type === 'constant' ? 0 : Math.PI;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(184,79,255,0.7)';
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x++) {
        const y = mid + amp * Math.sin(freq * x + t + phaseOffset);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Resultant wave (sum)
      ctx.beginPath();
      ctx.strokeStyle = type === 'constant' ? '#00ff88' : 'rgba(255,70,70,0.8)';
      ctx.lineWidth = 3;
      for (let x = 0; x < w; x++) {
        const y1 = amp * Math.sin(freq * x + t);
        const y2 = amp * Math.sin(freq * x + t + phaseOffset);
        const y = mid + (y1 + y2) / 2;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Center line
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.moveTo(0, mid); ctx.lineTo(w, mid);
      ctx.stroke();
      ctx.setLineDash([]);

      t += 0.03;
      animId = requestAnimationFrame(draw);
    };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    draw();

    return () => cancelAnimationFrame(animId);
  }, [type]);

  return (
    <canvas ref={canvasRef} className="w-full h-24 rounded-lg"
      style={{ background: 'rgba(0,0,0,0.3)' }} />
  );
}

export default function Step4() {
  return (
    <div>
      <div className="section-tag">Step 4 · Interference</div>
      <h3 className="heading-lg font-display mt-3 mb-6">Quantum Interference</h3>
      <p className="text-[#7ab3cc] leading-relaxed mb-8 max-w-2xl">
        The magic of the Deutsch algorithm lies in interference. Just like waves in water,
        quantum amplitudes can add up (constructive) or cancel out (destructive).
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Constant case */}
        <div className="glass-strong rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#00e5ff]" style={{ boxShadow: '0 0 8px #00e5ff' }} />
            <h4 className="font-display text-sm tracking-widest text-[#00e5ff] uppercase">Constant Function</h4>
          </div>

          <WaveCanvas type="constant" />

          <div className="mt-4 space-y-2 text-sm font-mono">
            <div style={{ color: 'rgba(0,229,255,0.7)' }}>— Wave 1: amplitude of f(0)</div>
            <div style={{ color: 'rgba(184,79,255,0.7)' }}>— Wave 2: amplitude of f(1)</div>
            <div style={{ color: '#00ff88' }}>— Result: <strong>Constructive interference</strong></div>
          </div>

          <div className="glass rounded-xl p-4 mt-4">
            <BlockMath math="|0\rangle \text{ amplitude} = 1 \Rightarrow \text{Measure } |0\rangle" />
          </div>

          <p className="text-[#7ab3cc] text-xs mt-3 leading-relaxed">
            Waves in phase → amplitudes add → |0⟩ outcome amplified to certainty.
          </p>
        </div>

        {/* Balanced case */}
        <div className="glass-strong rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#b84fff]" style={{ boxShadow: '0 0 8px #b84fff' }} />
            <h4 className="font-display text-sm tracking-widest text-[#b84fff] uppercase">Balanced Function</h4>
          </div>

          <WaveCanvas type="balanced" />

          <div className="mt-4 space-y-2 text-sm font-mono">
            <div style={{ color: 'rgba(0,229,255,0.7)' }}>— Wave 1: amplitude of f(0)</div>
            <div style={{ color: 'rgba(184,79,255,0.7)' }}>— Wave 2: amplitude of f(1) (π phase shift)</div>
            <div style={{ color: 'rgba(255,70,70,0.8)' }}>— Result: <strong>Destructive interference</strong></div>
          </div>

          <div className="glass rounded-xl p-4 mt-4">
            <BlockMath math="|0\rangle \text{ amplitude} = 0 \Rightarrow \text{Measure } |1\rangle" />
          </div>

          <p className="text-[#7ab3cc] text-xs mt-3 leading-relaxed">
            Waves out of phase → amplitudes cancel → |1⟩ outcome amplified to certainty.
          </p>
        </div>
      </div>

      <div className="glass rounded-xl p-6 mt-8 text-center">
        <BlockMath math="\text{Probability of } |0\rangle = \left|\frac{(-1)^{f(0)} + (-1)^{f(1)}}{2}\right|^2" />
        <p className="text-[#7ab3cc] text-sm mt-3">
          This is 1 when f is constant, and 0 when f is balanced — with absolute certainty.
        </p>
      </div>
    </div>
  );
}
