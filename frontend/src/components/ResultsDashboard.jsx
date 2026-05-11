// ResultsDashboard.jsx — Measurement results with phasor display
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BlockMath, InlineMath } from 'react-katex';
import { stateVectorToBasisLabels, phaseToHSL, formatProbability } from '../utils/mathUtils';

// Mini phasor SVG
function Phasor({ amplitude, label }) {
  const cx = 36, cy = 36, r = 28;
  const angle = amplitude.phase;
  const mag = amplitude.mag;
  const x2 = cx + r * mag * Math.cos(angle);
  const y2 = cy - r * mag * Math.sin(angle);
  const color = phaseToHSL(angle);

  return (
    <div className="flex flex-col items-center gap-1">
      <svg viewBox="0 0 72 72" className="w-14 h-14">
        <circle cx={cx} cy={cy} r={r} fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
          <line key={i} x1={cx} y1={cy}
            x2={cx + (r + 4) * Math.cos(a)} y2={cy - (r + 4) * Math.sin(a)}
            stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}
        <motion.line
          x1={cx} y1={cy} x2={x2} y2={y2}
          stroke={color} strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6 }}
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
        <circle cx={x2} cy={y2} r={3} fill={color} />
      </svg>
      <span className="font-mono text-xs text-center" style={{ color: 'rgba(255,255,255,0.5)' }}>
        {label}
      </span>
      <span className="font-mono text-xs" style={{ color }}>
        {mag.toFixed(3)}∠{((amplitude.phase * 180) / Math.PI).toFixed(0)}°
      </span>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.[0]) return null;
  return (
    <div className="glass rounded-lg p-3 text-xs font-mono border border-[rgba(0,229,255,0.2)]">
      <div style={{ color: '#00e5ff' }}>|{label}⟩</div>
      <div style={{ color: '#e8f4ff' }}>Count: {payload[0].value}</div>
    </div>
  );
};

export default function ResultsDashboard({ result }) {
  if (!result) return null;

  const { counts, statevector, result: verdict, oracle_info, steps, shots } = result;
  const isConstant = verdict === 'constant';

  const chartData = [
    { basis: '0', count: counts['0'] || 0 },
    { basis: '1', count: counts['1'] || 0 },
  ];

  const svLabels = stateVectorToBasisLabels(statevector);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="space-y-6"
    >
      {/* Verdict banner */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: 'anticipate' }}
        className={`rounded-xl p-6 text-center ${isConstant ? 'verdict-constant' : 'verdict-balanced'}`}
        style={{ transformOrigin: 'left' }}
      >
        <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Verdict
        </p>
        <p className="font-display text-4xl font-black tracking-widest">
          {verdict.toUpperCase()}
        </p>
        <p className="font-mono text-sm mt-2" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {oracle_info?.description}
        </p>
      </motion.div>

      {/* Measurement bar chart */}
      <div className="glass rounded-xl p-5">
        <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: '#3d6b85' }}>
          Measurement Distribution ({shots} shots)
        </p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={chartData} barCategoryGap="30%">
            <XAxis dataKey="basis" tick={{ fill: '#7ab3cc', fontSize: 12, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(v) => `|${v}⟩`} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,229,255,0.05)' }} />
            <Bar dataKey="count" radius={[3, 3, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.basis === '0' ? '#00e5ff' : '#b84fff'}
                  style={{ filter: `drop-shadow(0 0 6px ${entry.basis === '0' ? '#00e5ff' : '#b84fff'})` }} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="flex justify-between font-mono text-xs mt-1" style={{ color: '#3d6b85' }}>
          <span>|0⟩: {counts['0']} ({formatProbability((counts['0'] || 0) / shots)})</span>
          <span>|1⟩: {counts['1']} ({formatProbability((counts['1'] || 0) / shots)})</span>
        </div>
      </div>

      {/* State vector phasors */}
      <div className="glass rounded-xl p-5">
        <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: '#3d6b85' }}>
          State Vector Amplitudes (Pre-Measurement)
        </p>
        <div className="flex gap-6 justify-center flex-wrap">
          {svLabels.map((sv) => (
            <Phasor key={sv.basis} amplitude={sv.amplitude} label={sv.basis} />
          ))}
        </div>
      </div>

      {/* Math explanation */}
      <details className="glass rounded-xl p-5 group">
        <summary className="font-mono text-xs tracking-widest uppercase cursor-pointer" style={{ color: '#3d6b85' }}>
          ▸ Mathematical Explanation (click to expand)
        </summary>
        <div className="mt-4 space-y-3">
          {steps?.map((step, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-lg p-4">
              <p className="font-mono text-xs mb-1 glow-text-cyan">{step.label}</p>
              <p className="text-[#7ab3cc] text-xs mb-2">{step.description}</p>
              <div className="font-mono text-xs text-[#3d6b85]">
                Amplitudes: [{step.state.map(a => `${a.re.toFixed(2)}${a.im >= 0 ? '+' : ''}${a.im.toFixed(2)}i`).join(', ')}]
              </div>
            </motion.div>
          ))}
        </div>
      </details>
    </motion.div>
  );
}
