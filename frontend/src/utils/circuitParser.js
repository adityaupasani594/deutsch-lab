// circuitParser.js — parse backend circuit data into SVG render data
export const GATE_COLORS = {
  H: { fill: '#00e5ff', text: '#020408' },
  X: { fill: '#b84fff', text: '#ffffff' },
  CNOT: { fill: '#ff6b35', text: '#ffffff' },
  Measure: { fill: '#ffd700', text: '#020408' },
  Oracle: { fill: '#00ff88', text: '#020408' },
  Barrier: { fill: 'transparent', text: '#3d6b85' },
};

// Returns structured gate sequence for SVG rendering
export const buildCircuitLayout = (oracleType) => {
  const baseGates = [
    { id: 'x1', gate: 'X', qubit: 1, col: 0, label: 'X' },
    { id: 'h0', gate: 'H', qubit: 0, col: 1, label: 'H' },
    { id: 'h1', gate: 'H', qubit: 1, col: 1, label: 'H' },
    { id: 'oracle', gate: 'Oracle', qubit: 'both', col: 2, label: 'U_f' },
    { id: 'h0b', gate: 'H', qubit: 0, col: 3, label: 'H' },
    { id: 'm0', gate: 'Measure', qubit: 0, col: 4, label: 'M' },
  ];

  if (oracleType === 'balanced_xor') {
    baseGates.splice(3, 0, { id: 'cnot', gate: 'CNOT', qubit: 'both', col: 2.5, label: '⊕' });
  }

  return baseGates;
};

export const QUBIT_LABELS = ['|0⟩', '|1⟩'];
