// Certificate.jsx — Canvas-rendered downloadable certificate
import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const drawCertificate = (canvas, name, score, date) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = '#020408';
  ctx.fillRect(0, 0, W, H);

  // Outer border with gradient
  const borderGrad = ctx.createLinearGradient(0, 0, W, H);
  borderGrad.addColorStop(0, '#00e5ff');
  borderGrad.addColorStop(0.5, '#b84fff');
  borderGrad.addColorStop(1, '#00e5ff');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  // Inner border
  ctx.strokeStyle = 'rgba(0,229,255,0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Corner decorations
  const drawCorner = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5ff';
    ctx.fill();
  };
  drawCorner(40, 40);
  drawCorner(W - 40, 40);
  drawCorner(40, H - 40);
  drawCorner(W - 40, H - 40);

  // Circuit line decorations (top)
  ctx.strokeStyle = 'rgba(0,229,255,0.15)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(80 + i * 140, 40);
    ctx.lineTo(80 + i * 140, 55);
    ctx.lineTo(110 + i * 140, 55);
    ctx.lineTo(110 + i * 140, 40);
    ctx.stroke();
  }

  // Header tag
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillStyle = '#00e5ff';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '0.2em';
  ctx.fillText('DEUTSCH LAB · QUANTUM COMPUTING INSTITUTE', W / 2, 80);

  // Main title
  const titleGrad = ctx.createLinearGradient(W * 0.2, 0, W * 0.8, 0);
  titleGrad.addColorStop(0, '#00e5ff');
  titleGrad.addColorStop(0.5, '#ffffff');
  titleGrad.addColorStop(1, '#b84fff');
  ctx.font = '800 48px "Orbitron", sans-serif';
  ctx.fillStyle = titleGrad;
  ctx.textAlign = 'center';
  ctx.fillText('CERTIFICATE', W / 2, 155);

  // Subtitle
  ctx.font = '400 16px "Orbitron", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillText('OF QUANTUM COMPETENCY', W / 2, 185);

  // Divider
  ctx.beginPath();
  const divGrad = ctx.createLinearGradient(120, 0, W - 120, 0);
  divGrad.addColorStop(0, 'transparent');
  divGrad.addColorStop(0.3, '#00e5ff');
  divGrad.addColorStop(0.7, '#b84fff');
  divGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 1.5;
  ctx.moveTo(120, 205); ctx.lineTo(W - 120, 205);
  ctx.stroke();

  // "This certifies that"
  ctx.font = '300 14px Inter, sans-serif';
  ctx.fillStyle = 'rgba(122,179,204,0.9)';
  ctx.textAlign = 'center';
  ctx.fillText('This certifies that', W / 2, 250);

  // Name
  ctx.font = `700 38px "Orbitron", sans-serif`;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 20;
  ctx.fillText(name || 'Quantum Learner', W / 2, 300);
  ctx.shadowBlur = 0;

  // Has demonstrated
  ctx.font = '300 14px Inter, sans-serif';
  ctx.fillStyle = 'rgba(122,179,204,0.9)';
  ctx.fillText('has demonstrated mastery of', W / 2, 340);

  // Algorithm name
  ctx.font = '600 22px "Orbitron", sans-serif';
  ctx.fillStyle = '#b84fff';
  ctx.shadowColor = '#b84fff';
  ctx.shadowBlur = 15;
  ctx.fillText('THE DEUTSCH ALGORITHM', W / 2, 375);
  ctx.shadowBlur = 0;

  ctx.font = '300 13px Inter, sans-serif';
  ctx.fillStyle = 'rgba(122,179,204,0.7)';
  ctx.fillText('Quantum Algorithm Design · Single-Query Oracle Problem · Quantum Interference', W / 2, 405);

  // Quantum atom seal
  const sealX = W / 2, sealY = 460, sealR = 35;
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealR + 12, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.arc(sealX, sealY, sealR, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ellipses (electron orbits)
  ctx.save();
  ctx.translate(sealX, sealY);
  for (let a = 0; a < 3; a++) {
    ctx.save();
    ctx.rotate((a * Math.PI) / 3);
    ctx.beginPath();
    ctx.ellipse(0, 0, sealR - 5, 12, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,215,0,0.6)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd700';
  ctx.shadowColor = '#ffd700';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.restore();

  // Score
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillStyle = '#00e5ff';
  ctx.textAlign = 'center';
  ctx.fillText(`Score: ${score}%`, W / 2, 520);

  // Date & signature line
  ctx.font = '300 12px Inter, sans-serif';
  ctx.fillStyle = 'rgba(122,179,204,0.5)';
  ctx.fillText(`Issued: ${date}`, W / 2, 550);

  // Bottom circuit decoration
  ctx.strokeStyle = 'rgba(0,229,255,0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(80 + i * 140, H - 40);
    ctx.lineTo(80 + i * 140, H - 55);
    ctx.lineTo(110 + i * 140, H - 55);
    ctx.lineTo(110 + i * 140, H - 40);
    ctx.stroke();
  }
};

export default function Certificate({ score, percentage }) {
  const canvasRef = useRef(null);
  const [name, setName] = useState('');
  const [rendered, setRendered] = useState(false);

  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  useEffect(() => {
    if (rendered && canvasRef.current) {
      drawCertificate(canvasRef.current, name, percentage, date);
    }
  }, [name, percentage, date, rendered]);

  const handleGenerate = () => {
    setRendered(true);
    setTimeout(() => {
      if (canvasRef.current) drawCertificate(canvasRef.current, name, percentage, date);
    }, 50);
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `Deutsch_Algorithm_Certificate_${name || 'Learner'}.png`;
    link.href = canvasRef.current.toDataURL('image/png', 1.0);
    link.click();
  };

  if (percentage < 70) {
    return (
      <section id="certificate" className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="section-tag justify-center">Certificate</div>
          <div className="glass-strong rounded-2xl p-12 mt-8">
            <div className="text-5xl mb-4">🔒</div>
            <h2 className="heading-lg font-display mb-4">Certificate Locked</h2>
            <p className="text-[#7ab3cc]">
              Score 70% or higher on the Quiz to unlock your Certificate of Quantum Competency.
            </p>
            <p className="font-mono text-sm mt-4 glow-text-violet">
              Current score: {percentage}% · Need: 70%
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="certificate" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-tag justify-center">Quantum Competency</div>
          <h2 className="heading-lg font-display mt-4">Your Certificate</h2>
          <p className="mt-3 text-[#7ab3cc]">Download and share your achievement</p>
        </div>

        <div className="glass-strong rounded-2xl p-8">
          {!rendered ? (
            <div className="text-center space-y-6">
              <div className="text-5xl">🎓</div>
              <p className="font-mono text-[#7ab3cc]">Enter your name to generate your certificate</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full max-w-sm mx-auto block px-4 py-3 rounded-lg font-mono text-center text-white outline-none"
                style={{
                  background: 'rgba(0,229,255,0.05)',
                  border: '1px solid rgba(0,229,255,0.3)',
                }}
              />
              <motion.button
                onClick={handleGenerate}
                disabled={!name.trim()}
                whileHover={name.trim() ? { scale: 1.04 } : {}}
                className="btn-quantum disabled:opacity-40"
              >
                ✨ Generate Certificate
              </motion.button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Holographic shimmer wrapper */}
              <div className="relative rounded-xl overflow-hidden"
                style={{ boxShadow: '0 0 40px rgba(0,229,255,0.2), 0 0 80px rgba(184,79,255,0.1)' }}>
                <div className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)',
                    animation: 'shimmer 3s ease-in-out infinite',
                    backgroundSize: '200% 200%',
                  }} />
                <canvas ref={canvasRef} width={800} height={600}
                  className="w-full rounded-xl" />
              </div>

              {/* Name change */}
              <div className="flex gap-3 items-center justify-center">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (canvasRef.current) drawCertificate(canvasRef.current, e.target.value, percentage, date);
                  }}
                  className="px-4 py-2 rounded-lg font-mono text-sm text-white outline-none"
                  style={{ background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.2)', width: '220px' }}
                />
                <motion.button onClick={handleDownload} whileHover={{ scale: 1.04 }} className="btn-quantum text-sm py-2 px-5">
                  ⬇ Download PNG
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
}
