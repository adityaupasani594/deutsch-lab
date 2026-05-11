// mathUtils.js — helpers for state vector display & quantum math
export const complexToString = (c, precision = 3) => {
  const re = parseFloat(c.re.toFixed(precision));
  const im = parseFloat(c.im.toFixed(precision));
  if (re === 0 && im === 0) return '0';
  if (im === 0) return `${re}`;
  if (re === 0) return `${im}i`;
  const sign = im >= 0 ? '+' : '';
  return `${re}${sign}${im}i`;
};

export const stateVectorToBasisLabels = (sv) => {
  const n = Math.log2(sv.length);
  return sv.map((amp, i) => ({
    basis: `|${i.toString(2).padStart(n, '0')}⟩`,
    amplitude: amp,
    probability: amp.mag ** 2,
  }));
};

export const degreesToRadians = (deg) => (deg * Math.PI) / 180;

export const formatProbability = (p) => `${(p * 100).toFixed(1)}%`;

// Phase to hue mapping (for phasor colors)
export const phaseToHSL = (phase) => {
  const deg = ((phase * 180) / Math.PI + 360) % 360;
  return `hsl(${deg}, 100%, 60%)`;
};
