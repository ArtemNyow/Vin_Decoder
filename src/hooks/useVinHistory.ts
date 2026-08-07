import { useState, useEffect } from "react";

const MAX_HISTORY = 3;
const STORAGE_KEY = "vin_decoder_history";

export const useVinHistory = () => {
  const [history, setHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.error("Failed to save history", e);
    }
  }, [history]);

  const addVinToHistory = (vin: string) => {
    const upperVin = vin.toUpperCase().trim();
    setHistory((prev) => {
      const filtered = prev.filter((item) => item !== upperVin);
      return [upperVin, ...filtered].slice(0, MAX_HISTORY);
    });
  };

  return { history, addVinToHistory };
};
