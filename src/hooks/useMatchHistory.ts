'use client';

import { useState, useEffect, useCallback } from 'react';
import { MatchRecord } from '@/lib/types';

const STORAGE_KEY = 'pingpong_match_history';

export function useMatchHistory() {
  const [history, setHistory] = useState<MatchRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setHistory(JSON.parse(raw));
      }
    } catch {
      // ignore
    }
  }, []);

  const addMatch = useCallback((record: MatchRecord) => {
    setHistory((prev) => {
      // Check if this exact game was already recorded (e.g. strict mode double invoke)
      if (prev.some((r) => r.id === record.id)) return prev;
      const updated = [record, ...prev]; // newer first
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return { history, addMatch, clearHistory };
}
