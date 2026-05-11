// useQuiz.js — quiz state management
import { useState, useCallback, useRef } from 'react';

const QUESTIONS = [
  {
    id: 1,
    type: 'conceptual',
    question: 'What does the Deutsch Algorithm determine about a function f: {0,1} → {0,1}?',
    options: [
      'Whether f always outputs 0',
      'Whether f is constant or balanced',
      'The exact values of f(0) and f(1)',
      'Whether f is reversible',
    ],
    correct: 1,
    explanation: 'The Deutsch Algorithm distinguishes between constant functions (same output for all inputs) and balanced functions (different outputs for different inputs) using a single query.',
  },
  {
    id: 2,
    type: 'comparative',
    question: 'How many function evaluations does the best classical algorithm need to solve the same problem?',
    options: ['1', '2', '3', '4'],
    correct: 1,
    explanation: 'Classically, you must query f(0) and f(1) separately — two evaluations — to determine if f is constant or balanced.',
  },
  {
    id: 3,
    type: 'mathematical',
    question: 'After applying H to |0⟩, what state do you get?',
    options: ['|0⟩', '|1⟩', '|+⟩ = (|0⟩+|1⟩)/√2', '|−⟩ = (|0⟩−|1⟩)/√2'],
    correct: 2,
    explanation: 'The Hadamard gate H maps |0⟩ → |+⟩ = (|0⟩+|1⟩)/√2, creating an equal superposition of 0 and 1.',
  },
  {
    id: 4,
    type: 'mathematical',
    question: 'After applying H to |1⟩, what state results?',
    options: ['|0⟩', '|1⟩', '|+⟩ = (|0⟩+|1⟩)/√2', '|−⟩ = (|0⟩−|1⟩)/√2'],
    correct: 3,
    explanation: 'H|1⟩ = |−⟩ = (|0⟩−|1⟩)/√2. The ancilla qubit is prepared in this state to enable phase kickback.',
  },
  {
    id: 5,
    type: 'circuit',
    question: 'In the Deutsch circuit, what is the initial state of the ancilla (bottom) qubit?',
    options: ['|0⟩', '|1⟩', '|+⟩', '|−⟩'],
    correct: 1,
    explanation: 'The ancilla qubit is initialized to |1⟩ using an X (NOT) gate, then put into |−⟩ by a Hadamard, enabling phase kickback from the oracle.',
  },
  {
    id: 6,
    type: 'conceptual',
    question: 'What phenomenon allows the Deutsch Algorithm to gain information about f(0) XOR f(1) in a single query?',
    options: ['Quantum entanglement', 'Quantum tunneling', 'Quantum interference', 'Quantum teleportation'],
    correct: 2,
    explanation: 'Quantum interference is key: the algorithm uses constructive and destructive interference to collapse the measurement to |0⟩ (constant) or |1⟩ (balanced) after a single oracle call.',
  },
  {
    id: 7,
    type: 'circuit',
    question: 'If you measure |0⟩ on the input qubit after the Deutsch circuit, what does this tell you?',
    options: [
      'f is balanced',
      'f is constant',
      'f(0) = 0',
      'f(0) = f(1) = 1',
    ],
    correct: 1,
    explanation: 'Measuring |0⟩ with certainty indicates constructive interference — meaning f(0) = f(1), i.e., f is constant.',
  },
  {
    id: 8,
    type: 'edge-case',
    question: 'For the Constant-0 oracle (f(x)=0), what does the oracle circuit look like?',
    options: [
      'A CNOT gate',
      'An X gate on the ancilla',
      'The identity (no gates)',
      'An X-CNOT-X sequence',
    ],
    correct: 2,
    explanation: 'For f(x)=0, the oracle is the identity — it does nothing. Since f never changes, there\'s no operation needed on the ancilla qubit.',
  },
  {
    id: 9,
    type: 'mathematical',
    question: 'What is the role of the final Hadamard gate applied to the input qubit?',
    options: [
      'To reset the qubit to |0⟩',
      'To amplify the probability of |1⟩',
      'To convert the phase information into a measurable bit',
      'To entangle the two qubits',
    ],
    correct: 2,
    explanation: 'The oracle encodes f\'s type as a relative phase difference. The final H gate performs interference that converts this phase information into a deterministic bit value we can measure.',
  },
  {
    id: 10,
    type: 'comparative',
    question: 'What is the quantum speedup factor of the Deutsch Algorithm over the best classical approach?',
    options: ['2x (one query vs two)', 'Exponential', 'Polynomial', 'No speedup — same complexity'],
    correct: 0,
    explanation: 'Deutsch provides a 2x speedup: 1 quantum query vs 2 classical queries. While modest, it was the first proof in history that quantum algorithms can outperform classical ones.',
  },
];

export const useQuiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
  const [startTime] = useState(Date.now());
  const [questionTimes, setQuestionTimes] = useState({});
  const questionStartRef = useRef(Date.now());

  const questions = QUESTIONS;
  const currentQuestion = questions[currentIndex];
  const score = Object.entries(answers).filter(([id, ans]) => {
    const q = questions.find((q) => q.id === parseInt(id));
    return q && ans === q.correct;
  }).length;

  const answerQuestion = useCallback((questionId, answerIndex) => {
    const q = questions.find((q) => q.id === questionId);
    if (!q || answers[questionId] !== undefined) return;

    const correct = answerIndex === q.correct;
    const elapsed = Date.now() - questionStartRef.current;

    setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }));
    setLastAnswerCorrect(correct);
    setShowResult(true);
    setQuestionTimes((prev) => ({ ...prev, [questionId]: elapsed }));
  }, [questions, answers]);

  const nextQuestion = useCallback(() => {
    setShowResult(false);
    setLastAnswerCorrect(null);
    questionStartRef.current = Date.now();

    if (currentIndex >= questions.length - 1) {
      setQuizComplete(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, questions.length]);

  const reset = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setShowResult(false);
    setQuizComplete(false);
    setLastAnswerCorrect(null);
    setQuestionTimes({});
    questionStartRef.current = Date.now();
  }, []);

  const totalTime = Date.now() - startTime;
  const percentage = Math.round((score / questions.length) * 100);

  const weakAreas = questions
    .filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.correct)
    .map((q) => q.type);

  return {
    questions,
    currentQuestion,
    currentIndex,
    answers,
    showResult,
    quizComplete,
    lastAnswerCorrect,
    score,
    percentage,
    totalTime,
    questionTimes,
    weakAreas: [...new Set(weakAreas)],
    answerQuestion,
    nextQuestion,
    reset,
  };
};
