'use client';

import { useState, useEffect, useCallback } from 'react';
import { LeaderboardEntry, LeaderboardStore, GameMode } from '@/lib/types';

const STORAGE_KEY = 'pingpong_leaderboard';

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setEntries(JSON.parse(raw) as LeaderboardStore);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  // Persist whenever entries change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage errors
    }
  }, [entries]);

  /**
   * Record a finished game result.
   * winnerNames and loserNames are arrays of player name strings.
   */
  const recordResult = useCallback(
    (
      winnerNames: string[],
      loserNames: string[],
      mode: GameMode
    ) => {
      setEntries((prev) => {
        const updated = [...prev];

        const upsert = (names: string[], won: boolean) => {
          const key = names.slice().sort().join('|');
          const existing = updated.find(
            (e) =>
              e.mode === mode &&
              e.playerNames.slice().sort().join('|') === key
          );
          if (existing) {
            if (won) existing.wins++;
            else existing.losses++;
            existing.lastPlayedAt = Date.now();
          } else {
            updated.push({
              id: generateId(),
              playerNames: names,
              wins: won ? 1 : 0,
              losses: won ? 0 : 1,
              mode,
              lastPlayedAt: Date.now(),
            });
          }
        };

        upsert(winnerNames, true);
        upsert(loserNames, false);

        return updated;
      });
    },
    []
  );

  const clearLeaderboard = useCallback((mode?: GameMode) => {
    setEntries((prev) =>
      mode ? prev.filter((e) => e.mode !== mode) : []
    );
  }, []);

  const getByMode = useCallback(
    (mode: GameMode) =>
      entries
        .filter((e) => e.mode === mode)
        .sort((a, b) => {
          // Sort by win rate desc, then wins desc
          const rateA = a.wins / Math.max(1, a.wins + a.losses);
          const rateB = b.wins / Math.max(1, b.wins + b.losses);
          return rateB - rateA || b.wins - a.wins;
        }),
    [entries]
  );

  return { entries, recordResult, clearLeaderboard, getByMode };
}
