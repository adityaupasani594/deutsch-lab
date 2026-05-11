// useSimulation.js — hook for the Simulation Lab
import { useState, useCallback } from 'react';
import axios from 'axios';

export const useSimulation = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [animating, setAnimating] = useState(false);

  const runSimulation = useCallback(async ({ oracleType, shots, mode }) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setAnimating(true);

    try {
      const { data } = await axios.post('/api/simulate', {
        oracle_type: oracleType,
        shots,
        mode,
      });
      // Stagger result reveal for drama
      await new Promise((r) => setTimeout(r, 600));
      setResult(data);
      return data;
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || 'Simulation failed');
      return null;
    } finally {
      setLoading(false);
      setTimeout(() => setAnimating(false), 1800);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setAnimating(false);
  }, []);

  return { loading, result, error, animating, runSimulation, reset };
};
