// CircuitDiagram.jsx — Animated circuit SVG from simulation results
import { motion } from 'framer-motion';

const ORACLE_GATES = {
  constant_0: [{ label: 'I', color: '#3d6b85', q: 'none' }],
  constant_1: [{ label: 'X', color: '#b84fff', q: 1 }],
  balanced_xor: [{ label: 'CNOT', color: '#ff6b35', q: 'both' }],
  balanced_not: [
    { label: 'X', color: '#b84fff', q: 0 },
    { label: 'CNOT', color: '#ff6b35', q: 'both' },
    { label: 'X', color: '#b84fff', q: 0 },
  ],
};

export default function CircuitDiagram({ oracleType, animating }) {
  const q0y = 60, q1y = 120;
  const w = 560, h = 180;

  const oracleGates = ORACLE_GATES[oracleType] || ORACLE_GATES.constant_0;

  // Gate positions
  const gates = [
    { id: 'x1', label: 'X', q: 1, x: 70, color: '#b84fff' },
    { id: 'h0', label: 'H', q: 0, x: 140, color: '#00e5ff' },
    { id: 'h1', label: 'H', q: 1, x: 140, color: '#b84fff' },
    { id: 'uf', label: 'U_f', q: 'both', x: 260, color: '#00ff88', isOracle: true, oracleDetail: oracleGates },
    { id: 'h0b', label: 'H', q: 0, x: 380, color: '#00e5ff' },
    { id: 'm', label: '⊙', q: 0, x: 460, color: '#ffd700', isMeasure: true },
  ];

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
        {/* Wires */}
        <motion.line
          x1="30" y1={q0y} x2={w - 20} y2={q0y}
          stroke={animating ? '#00e5ff' : 'rgba(0,229,255,0.2)'}
          strokeWidth={animating ? 2 : 1.5}
          style={animating ? { filter: 'drop-shadow(0 0 4px #00e5ff)', transition: 'stroke 0.5s' } : {}}
        />
        <motion.line
          x1="30" y1={q1y} x2={w - 20} y2={q1y}
          stroke={animating ? '#b84fff' : 'rgba(0,229,255,0.2)'}
          strokeWidth={animating ? 2 : 1.5}
          style={animating ? { filter: 'drop-shadow(0 0 4px #b84fff)', transition: 'stroke 0.5s' } : {}}
        />

        {/* Animated flow */}
        {animating && (
          <>
            <line x1="30" y1={q0y} x2={w - 20} y2={q0y}
              stroke="rgba(0,229,255,0.6)" strokeWidth="2"
              strokeDasharray="8 8"
              style={{ animation: 'flow-right 1s linear infinite' }} />
            <line x1="30" y1={q1y} x2={w - 20} y2={q1y}
              stroke="rgba(184,79,255,0.6)" strokeWidth="2"
              strokeDasharray="8 8"
              style={{ animation: 'flow-right 1s linear infinite 0.3s' }} />
          </>
        )}

        {/* Qubit labels */}
        <text x="8" y={q0y + 5} fill="#00e5ff" fontSize="11" fontFamily="JetBrains Mono">|0⟩</text>
        <text x="8" y={q1y + 5} fill="#b84fff" fontSize="11" fontFamily="JetBrains Mono">|1⟩</text>

        {/* Measurement wire (double) */}
        <line x1="460" y1={q0y} x2={w - 20} y2={q0y}
          stroke={animating ? '#ffd700' : 'rgba(255,215,0,0.3)'}
          strokeWidth="1" transform="translate(0,2)" />

        {/* Gates */}
        {gates.map((gate, i) => {
          const isQ0 = gate.q === 0 || gate.q === 'both';
          const isQ1 = gate.q === 1 || gate.q === 'both';
          const gateY = gate.q === 0 ? q0y : gate.q === 1 ? q1y : (q0y + q1y) / 2;
          const gateH = gate.q === 'both' ? q1y - q0y + 28 : 28;

          return (
            <motion.g key={gate.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 200 }}>

              {gate.q === 'both' && (
                <line x1={gate.x} y1={q0y} x2={gate.x} y2={q1y}
                  stroke={gate.color} strokeWidth="1.5" strokeDasharray="4 4" />
              )}

              <rect
                x={gate.x - (gate.isOracle ? 24 : 16)}
                y={gateY - (gate.q === 'both' ? q0y - q0y + 14 : 14)}
                width={gate.isOracle ? 48 : 32}
                height={gate.isOracle ? gateH : 28}
                rx="3"
                fill={gate.isMeasure ? 'rgba(255,215,0,0.1)' : gate.isOracle ? `rgba(0,255,136,0.08)` : '#020408'}
                stroke={gate.color}
                strokeWidth={animating ? 2 : 1.5}
                style={animating ? { filter: `drop-shadow(0 0 8px ${gate.color})` } : {}}
              />

              <text
                x={gate.x}
                y={gateY + (gate.q === 'both' ? (q1y - q0y) / 2 + 5 : 6)}
                textAnchor="middle"
                fill={gate.color}
                fontSize={gate.isOracle ? 11 : gate.isMeasure ? 18 : 13}
                fontFamily="JetBrains Mono"
                fontWeight="bold"
              >
                {gate.label}
              </text>
            </motion.g>
          );
        })}

        {/* Barrier lines */}
        {[210, 340].map((x, i) => (
          <line key={`barrier-${i}`} x1={x} y1={q0y - 20} x2={x} y2={q1y + 20}
            stroke="rgba(0,229,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
        ))}
      </svg>

      {/* Oracle type label */}
      <div className="absolute text-center" style={{ left: '46%', top: '4px' }}>
        <span className="font-mono text-xs px-2 py-0.5 rounded" style={{
          color: '#00ff88', border: '1px solid rgba(0,255,136,0.3)', background: 'rgba(0,255,136,0.05)'
        }}>
          {oracleType?.replace('_', ' ').toUpperCase()}
        </span>
      </div>
    </div>
  );
}
