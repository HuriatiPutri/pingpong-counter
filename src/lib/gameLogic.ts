import { GameState, SetResult } from './types';

// ─── Constants ───────────────────────────────────────────────────────────────

export const POINTS_TO_WIN_SET = 11;
export const MIN_LEAD_TO_WIN = 2;
export const SERVE_CHANGE_INTERVAL = 2; // change serve every 2 points
export const DEUCE_THRESHOLD = 10; // at 10-10 serve changes every point

// ─── Serve Logic ─────────────────────────────────────────────────────────────

/**
 * Compute who should be serving based on total points played in this set.
 * Single: alternates between player A and player B every 2 points.
 * Double: rotates through all 4 players: A1 → B1 → A2 → B2 every 2 points.
 *
 * At deuce (10-10+), serve changes every point.
 */
export function computeCurrentServer(state: GameState): string {
  const { currentScore, teamA, teamB, totalPoints, mode } = state;
  const totalInSet = currentScore.a + currentScore.b;
  const isDeuce =
    currentScore.a >= DEUCE_THRESHOLD && currentScore.b >= DEUCE_THRESHOLD;

  const interval = isDeuce ? 1 : SERVE_CHANGE_INTERVAL;

  // Total server index based on points in this set
  const serverIndex = Math.floor(totalInSet / interval);

  if (mode === 'single') {
    // 0 → A player, 1 → B player, 2 → A, 3 → B ...
    return serverIndex % 2 === 0
      ? teamA.players[0].id
      : teamB.players[0].id;
  } else {
    // Double: order depends on total sets played (for first serve rotation)
    // Standard ITTF: A1, B1, A2, B2, A1, ...
    const allPlayers = [
      teamA.players[0].id,
      teamB.players[0].id,
      teamA.players[1]?.id ?? teamA.players[0].id,
      teamB.players[1]?.id ?? teamB.players[0].id,
    ];
    return allPlayers[serverIndex % 4];
  }
}

/**
 * Returns the first server of the next set.
 * The player who received last serves first in next set.
 */
export function getNextSetFirstServer(state: GameState): string {
  const { teamA, teamB, sets, mode } = state;
  const setIndex = sets.length;

  if (mode === 'single') {
    // Alternate first server each set: even sets → A, odd → B
    return setIndex % 2 === 0
      ? teamA.players[0].id
      : teamB.players[0].id;
  } else {
    // Rotate first server through 4 players
    const allPlayers = [
      teamA.players[0].id,
      teamB.players[0].id,
      teamA.players[1]?.id ?? teamA.players[0].id,
      teamB.players[1]?.id ?? teamB.players[0].id,
    ];
    return allPlayers[setIndex % 4];
  }
}

// ─── Win Conditions ──────────────────────────────────────────────────────────

export function checkSetWin(
  scoreA: number,
  scoreB: number
): 'A' | 'B' | null {
  const diff = Math.abs(scoreA - scoreB);
  const maxScore = Math.max(scoreA, scoreB);

  if (maxScore >= POINTS_TO_WIN_SET && diff >= MIN_LEAD_TO_WIN) {
    return scoreA > scoreB ? 'A' : 'B';
  }
  return null;
}

export function checkGameWin(
  setsA: number,
  setsB: number,
  bestOf: 3 | 5 | 7
): 'A' | 'B' | null {
  const setsToWin = Math.ceil(bestOf / 2);
  if (setsA >= setsToWin) return 'A';
  if (setsB >= setsToWin) return 'B';
  return null;
}

// ─── Score History for Undo ──────────────────────────────────────────────────

export interface ScoreSnapshot {
  scoreA: number;
  scoreB: number;
  totalPoints: number;
  server: string;
}

// ─── Display helpers ─────────────────────────────────────────────────────────

export function getPlayerName(state: GameState, playerId: string): string {
  const allPlayers = [
    ...state.teamA.players,
    ...state.teamB.players,
  ];
  return allPlayers.find((p) => p.id === playerId)?.name ?? playerId;
}

export function getTeamDisplayName(state: GameState, team: 'A' | 'B'): string {
  const t = team === 'A' ? state.teamA : state.teamB;
  return t.players.map((p) => p.name).join(' & ');
}
