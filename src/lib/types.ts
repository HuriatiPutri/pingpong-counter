// ─── Game Types ─────────────────────────────────────────────────────────────

export type GameMode = 'single' | 'double';

export interface Player {
  id: string;
  name: string;
}

export interface Team {
  id: string;
  players: [Player] | [Player, Player]; // single = 1, double = 2
  color: 'cyan' | 'purple';
}

export interface SetResult {
  teamAScore: number;
  teamBScore: number;
  winner: 'A' | 'B';
  completedAt: number;
}

export interface GameState {
  mode: GameMode;
  bestOf: 3 | 5 | 7;
  teamA: Team;
  teamB: Team;
  currentScore: { a: number; b: number };
  sets: SetResult[];
  setsWon: { a: number; b: number };
  currentServer: string; // player id
  totalPoints: number; // running total for serve logic
  gameOver: boolean;
  winner: 'A' | 'B' | null;
  startedAt: number;
}

// ─── Leaderboard Types ───────────────────────────────────────────────────────

export interface LeaderboardEntry {
  id: string;
  playerNames: string[];
  wins: number;
  losses: number;
  mode: GameMode;
  lastPlayedAt: number;
}

export type LeaderboardStore = LeaderboardEntry[];

// ─── Game Actions ────────────────────────────────────────────────────────────

export type GameAction =
  | { type: 'ADD_POINT'; team: 'A' | 'B' }
  | { type: 'UNDO_POINT' }
  | { type: 'RESET_GAME' }
  | { type: 'NEXT_SET' };

// ─── History Types ───────────────────────────────────────────────────────────

export interface MatchRecord {
  id: string;
  mode: GameMode;
  bestOf: 3 | 5 | 7;
  teamA: Team;
  teamB: Team;
  sets: SetResult[];
  setsWon: { a: number; b: number };
  winner: 'A' | 'B';
  startedAt: number;
  completedAt: number;
}
