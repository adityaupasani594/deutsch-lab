// Quiz.jsx — 10 questions with card-flip, plasma/glitch FX
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '../hooks/useQuiz';

const TYPE_LABELS = {
  conceptual: 'Conceptual',
  comparative: 'Comparative',
  mathematical: 'Mathematical',
  circuit: 'Circuit Reading',
  'edge-case': 'Edge Case',
};

// Circular countdown timer
function CountdownTimer({ seconds, max = 30, active }) {
  const r = 22, circ = 2 * Math.PI * r;
  const frac = seconds / max;

  return (
    <div className="relative w-14 h-14">
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <circle cx={28} cy={28} r={r} fill="none" stroke="rgba(0,229,255,0.1)" strokeWidth="3" />
        <motion.circle cx={28} cy={28} r={r} fill="none"
          stroke={seconds < 10 ? '#ff4444' : '#00e5ff'} strokeWidth="3"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - frac)}
          strokeLinecap="round"
          transition={{ duration: 0.3 }}
          style={{ filter: seconds < 10 ? 'drop-shadow(0 0 6px #ff4444)' : 'drop-shadow(0 0 4px #00e5ff)' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold"
        style={{ color: seconds < 10 ? '#ff4444' : '#00e5ff' }}>
        {seconds}
      </div>
    </div>
  );
}

// Plasma burst effect
function PlasmaBurst({ correct }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
      {[...Array(12)].map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            left: '50%', top: '50%',
            background: correct ? '#00ff88' : '#ff4444',
          }}
          initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
          animate={{
            scale: [0, 1, 0],
            x: (Math.random() - 0.5) * 300,
            y: (Math.random() - 0.5) * 200,
            opacity: [1, 0.6, 0],
          }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.02 }}
        />
      ))}
    </div>
  );
}

// Glitch effect wrapper
function GlitchText({ children }) {
  return (
    <div className="relative">
      <div>{children}</div>
      <div className="absolute inset-0" style={{ animation: 'glitch 0.4s steps(2) 3', color: '#ff4444', opacity: 0.7 }}>
        {children}
      </div>
    </div>
  );
}

// Waveform progress bar
function WaveformProgress({ value, max }) {
  const pct = value / max;
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs" style={{ color: '#3d6b85' }}>{value}/{max}</span>
      <div className="flex-1 quantum-progress-track h-2 rounded-full">
        <motion.div
          className="quantum-progress-fill h-full rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <span className="font-mono text-xs glow-text-cyan">{Math.round(pct * 100)}%</span>
    </div>
  );
}

export default function Quiz({ onComplete }) {
  const {
    questions, currentQuestion, currentIndex, answers,
    showResult, quizComplete, lastAnswerCorrect, score, percentage, weakAreas,
    answerQuestion, nextQuestion, reset,
  } = useQuiz();

  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(true);
  const [showBurst, setShowBurst] = useState(false);
  const timerRef = useRef(null);

  // Reset timer per question
  useEffect(() => {
    setTimeLeft(30);
    setTimerActive(true);
    setShowBurst(false);
  }, [currentIndex]);

  // Timer countdown
  useEffect(() => {
    if (!timerActive || showResult) return;
    if (timeLeft <= 0) {
      answerQuestion(currentQuestion.id, -1); // force wrong answer
      return;
    }
    timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, timerActive, showResult, currentQuestion, answerQuestion]);

  const handleAnswer = (idx) => {
    if (showResult) return;
    setTimerActive(false);
    answerQuestion(currentQuestion.id, idx);
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 900);
  };

  const handleNext = () => {
    if (quizComplete && onComplete) onComplete({ score, percentage, weakAreas });
    else nextQuestion();
  };

  if (quizComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-20"
      >
        <div className="text-6xl mb-6">🎯</div>
        <h3 className="heading-lg font-display mb-4">
          Quantum Coherence Level:
          <span className={`ml-3 ${percentage >= 70 ? 'glow-text-cyan' : 'glow-text-violet'}`}>
            {percentage}%
          </span>
        </h3>
        <p className="text-[#7ab3cc] mb-8">
          You answered {score}/{questions.length} correctly.
          {percentage >= 70 ? ' You qualify for the Certificate!' : ' Keep studying and try again.'}
        </p>
        <div className="flex gap-4 justify-center">
          <motion.button onClick={reset} whileHover={{ scale: 1.03 }} className="btn-outline-quantum">
            Retry Quiz
          </motion.button>
          {percentage >= 70 && (
            <motion.button whileHover={{ scale: 1.03 }}
              onClick={() => onComplete?.({ score, percentage, weakAreas })}
              className="btn-quantum">
              View Certificate 🎓
            </motion.button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <WaveformProgress value={currentIndex} max={questions.length} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, rotateY: -90, x: 60 }}
          animate={{ opacity: 1, rotateY: 0, x: 0 }}
          exit={{ opacity: 0, rotateY: 90, x: -60 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="glass-strong rounded-2xl p-8 relative overflow-hidden"
          style={{ perspective: '1000px' }}
        >
          {showBurst && <PlasmaBurst correct={lastAnswerCorrect} />}

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <span className="font-mono text-xs px-2 py-1 rounded border"
                style={{ color: '#3d6b85', borderColor: 'rgba(0,229,255,0.15)' }}>
                {TYPE_LABELS[currentQuestion.type]}
              </span>
              <p className="font-mono text-xs mt-2" style={{ color: '#3d6b85' }}>
                Question {currentIndex + 1} of {questions.length}
              </p>
            </div>
            <CountdownTimer seconds={timeLeft} max={30} active={!showResult} />
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            {showResult && !lastAnswerCorrect ? (
              <GlitchText>
                <h3 className="font-display text-xl mb-6 leading-relaxed">
                  {currentQuestion.question}
                </h3>
              </GlitchText>
            ) : (
              <h3 className="font-display text-xl mb-6 leading-relaxed">
                {currentQuestion.question}
              </h3>
            )}
          </AnimatePresence>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const selected = answers[currentQuestion.id] === idx;
              const isCorrect = idx === currentQuestion.correct;
              let borderColor = 'rgba(0,229,255,0.1)';
              let bg = 'transparent';
              let textColor = '#7ab3cc';

              if (showResult) {
                if (isCorrect) { borderColor = '#00ff88'; bg = 'rgba(0,255,136,0.08)'; textColor = '#00ff88'; }
                else if (selected) { borderColor = '#ff4444'; bg = 'rgba(255,68,68,0.08)'; textColor = '#ff4444'; }
              } else if (selected) {
                borderColor = '#00e5ff'; bg = 'rgba(0,229,255,0.08)';
              }

              return (
                <motion.button key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={showResult}
                  whileHover={!showResult ? { x: 6 } : {}}
                  className="w-full text-left p-4 rounded-xl border font-mono text-sm transition-all duration-200"
                  style={{ borderColor, background: bg, color: textColor }}
                >
                  <span className="mr-3 opacity-50">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                  {showResult && isCorrect && <span className="ml-2">✓</span>}
                  {showResult && selected && !isCorrect && <span className="ml-2">✗</span>}
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 glass rounded-xl p-4"
              >
                <p className="font-mono text-xs mb-1 tracking-widest uppercase"
                  style={{ color: lastAnswerCorrect ? '#00ff88' : '#ff4444' }}>
                  {lastAnswerCorrect ? '✓ Correct!' : '✗ Incorrect'}
                </p>
                <p className="text-[#7ab3cc] text-sm leading-relaxed">
                  {currentQuestion.explanation}
                </p>

                <motion.button
                  onClick={handleNext}
                  whileHover={{ scale: 1.03 }}
                  className="btn-quantum mt-4 text-xs py-2 px-6">
                  {currentIndex === questions.length - 1 ? 'See Results' : 'Next Question →'}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
