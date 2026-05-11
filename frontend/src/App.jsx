import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Theory from './components/Theory';
import SimulationLab from './components/SimulationLab';
import Quiz from './components/Quiz';
import Report from './components/Report';
import Certificate from './components/Certificate';

// ── Custom Cursor ──────────────────────────────────────────────────────────────
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animate);
    };

    const onEnter = () => ringRef.current?.classList.add('hovering');
    const onLeave = () => ringRef.current?.classList.remove('hovering');

    window.addEventListener('mousemove', onMove);
    const intervals = setInterval(() => {
      document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
        if (!el.dataset.cursorBound) {
          el.addEventListener('mouseenter', onEnter);
          el.addEventListener('mouseleave', onLeave);
          el.dataset.cursorBound = "true";
        }
      });
    }, 1000); // re-bind occasionally due to routing
    const raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      clearInterval(intervals);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  );
}

// ── Scan line decoration ───────────────────────────────────────────────────────
function ScanLine() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <motion.div
        className="absolute left-0 right-0 h-px opacity-10"
        style={{ background: 'linear-gradient(90deg, transparent, #00e5ff, transparent)' }}
        animate={{ y: ['-10px', '110vh'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [quizResult, setQuizResult] = useState(null);
  const [simulationResult, setSimulationResult] = useState(null);
  const navigate = useNavigate();

  const handleSimResult = (result) => setSimulationResult(result);
  const handleQuizComplete = (data) => {
    setQuizResult(data);
    setTimeout(() => {
      navigate('/report');
    }, 500);
  };
  const handleViewCertificate = () => {
    navigate('/certificate');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--quantum-void)' }}>
      <CustomCursor />
      <ScanLine />
      <Navbar />

      <main className="flex-1 pt-24">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/theory" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Theory />
                <div className="text-center py-12">
                  <button onClick={() => navigate('/lab')} className="btn-quantum">Proceed to Lab ⚗️</button>
                </div>
              </motion.div>
            } />
            <Route path="/lab" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <SimulationLab onResult={handleSimResult} />
                <div className="text-center py-12">
                  <button onClick={() => navigate('/quiz')} className="btn-quantum">Take the Quiz 🧠</button>
                </div>
              </motion.div>
            } />
            <Route path="/quiz" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <section className="py-12 px-6">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                      <div className="section-tag justify-center">Prove Your Understanding</div>
                      <h2 className="heading-lg font-display mt-4">Quiz Module</h2>
                      <p className="mt-3 text-[#7ab3cc] max-w-xl mx-auto">
                        10 questions across conceptual, mathematical, and circuit-reading domains.
                        Score 70%+ to unlock your Certificate.
                      </p>
                    </div>
                    <Quiz onComplete={handleQuizComplete} />
                  </div>
                </section>
              </motion.div>
            } />
            <Route path="/report" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {quizResult ? (
                  <Report
                    quizData={quizResult}
                    simulationData={simulationResult}
                    onViewCertificate={handleViewCertificate}
                  />
                ) : (
                  <div className="text-center py-32">
                    <h2 className="text-2xl font-display text-white mb-4">No Quiz Data</h2>
                    <p className="text-[#7ab3cc] mb-8">Please complete the quiz to see your report.</p>
                    <button onClick={() => navigate('/quiz')} className="btn-quantum">Go to Quiz</button>
                  </div>
                )}
              </motion.div>
            } />
            <Route path="/certificate" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {quizResult?.percentage >= 70 ? (
                  <Certificate
                    score={quizResult?.score}
                    percentage={quizResult?.percentage}
                  />
                ) : (
                  <Certificate score={0} percentage={quizResult?.percentage || 0} />
                )}
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[rgba(0,229,255,0.08)] text-center print:hidden">
        <p className="font-mono text-xs" style={{ color: '#3d6b85' }}>
          Deutsch Lab · Built with Qiskit + React · Quantum Algorithm: Deutsch (1985)
        </p>
      </footer>
    </div>
  );
}
