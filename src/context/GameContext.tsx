'use client';

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';
import { GameState, GameAction, SetResult } from '@/lib/types';
import {
  computeCurrentServer,
  checkSetWin,
  checkGameWin,
  ScoreSnapshot,
  getNextSetFirstServer,
} from '@/lib/gameLogic';

// ─── Context Shape ────────────────────────────────────────────────────────────

interface GameContextValue {
  state: GameState | null;
  history: ScoreSnapshot[];
  startGame: (state: GameState) => void;
  addPoint: (team: 'A' | 'B') => void;
  undoPoint: () => void;
  resetGame: () => void;
  setWinnerTeam: 'A' | 'B' | null;
  justWonSet: boolean;
  clearJustWonSet: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

// ─── Reducer ──────────────────────────────────────────────────────────────────

interface InternalState {
  game: GameState | null;
  history: ScoreSnapshot[];
  justWonSet: boolean;
  setWinnerTeam: 'A' | 'B' | null;
}

type InternalAction =
  | { type: 'START_GAME'; payload: GameState }
  | { type: 'LOAD_ACTIVE_GAME'; payload: { game: GameState; history: ScoreSnapshot[] } }
  | { type: 'ADD_POINT'; team: 'A' | 'B' }
  | { type: 'UNDO_POINT' }
  | { type: 'RESET_GAME' }
  | { type: 'CLEAR_WON_SET' };

function reducer(state: InternalState, action: InternalAction): InternalState {
  switch (action.type) {
    case 'START_GAME': {
      return {
        game: action.payload,
        history: [],
        justWonSet: false,
        setWinnerTeam: null,
      };
    }

    case 'LOAD_ACTIVE_GAME': {
      return {
        game: action.payload.game,
        history: action.payload.history,
        justWonSet: false,
        setWinnerTeam: null,
      };
    }

    case 'ADD_POINT': {
      if (!state.game || state.game.gameOver) return state;

      const g = state.game;
      const team = action.team;

      // Save snapshot for undo
      const snapshot: ScoreSnapshot = {
        scoreA: g.currentScore.a,
        scoreB: g.currentScore.b,
        totalPoints: g.totalPoints,
        server: g.currentServer,
      };

      const newScoreA = team === 'A' ? g.currentScore.a + 1 : g.currentScore.a;
      const newScoreB = team === 'B' ? g.currentScore.b + 1 : g.currentScore.b;
      const newTotalPoints = g.totalPoints + 1;

      // Check set win
      const setWinner = checkSetWin(newScoreA, newScoreB);

      if (setWinner) {
        const newSetResult: SetResult = {
          teamAScore: newScoreA,
          teamBScore: newScoreB,
          winner: setWinner,
          completedAt: Date.now(),
        };

        const newSetsWon = {
          a: g.setsWon.a + (setWinner === 'A' ? 1 : 0),
          b: g.setsWon.b + (setWinner === 'B' ? 1 : 0),
        };

        const gameWinner = checkGameWin(newSetsWon.a, newSetsWon.b, g.bestOf);

        const updatedGame: GameState = {
          ...g,
          currentScore: { a: 0, b: 0 },
          totalPoints: 0,
          sets: [...g.sets, newSetResult],
          setsWon: newSetsWon,
          gameOver: gameWinner !== null,
          winner: gameWinner,
          currentServer: getNextSetFirstServer({
            ...g,
            sets: [...g.sets, newSetResult],
          }),
        };

        // Recompute server for new set
        updatedGame.currentServer = computeCurrentServer(updatedGame);

        return {
          ...state,
          game: updatedGame,
          history: [...state.history, snapshot],
          justWonSet: true,
          setWinnerTeam: setWinner,
        };
      }

      const updatedGame: GameState = {
        ...g,
        currentScore: { a: newScoreA, b: newScoreB },
        totalPoints: newTotalPoints,
      };
      updatedGame.currentServer = computeCurrentServer(updatedGame);

      return {
        ...state,
        game: updatedGame,
        history: [...state.history, snapshot],
        justWonSet: false,
        setWinnerTeam: null,
      };
    }

    case 'UNDO_POINT': {
      if (!state.game || state.history.length === 0) return state;

      const last = state.history[state.history.length - 1];
      const newHistory = state.history.slice(0, -1);

      const updatedGame: GameState = {
        ...state.game,
        currentScore: { a: last.scoreA, b: last.scoreB },
        totalPoints: last.totalPoints,
        currentServer: last.server,
        // If we undo back into a previous set, revert sets too
      };

      return {
        ...state,
        game: updatedGame,
        history: newHistory,
        justWonSet: false,
        setWinnerTeam: null,
      };
    }

    case 'CLEAR_WON_SET': {
      return { ...state, justWonSet: false, setWinnerTeam: null };
    }

    case 'RESET_GAME': {
      if (!state.game) return state;
      const g = state.game;
      const resetGame: GameState = {
        ...g,
        currentScore: { a: 0, b: 0 },
        sets: [],
        setsWon: { a: 0, b: 0 },
        totalPoints: 0,
        gameOver: false,
        winner: null,
        currentServer: g.teamA.players[0].id,
      };
      resetGame.currentServer = computeCurrentServer(resetGame);
      return {
        game: resetGame,
        history: [],
        justWonSet: false,
        setWinnerTeam: null,
      };
    }

    default:
      return state;
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    game: null,
    history: [],
    justWonSet: false,
    setWinnerTeam: null,
  });

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pingpong_active_game');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.game && !parsed.game.gameOver) {
          dispatch({ type: 'LOAD_ACTIVE_GAME', payload: parsed });
        } else {
          localStorage.removeItem('pingpong_active_game');
        }
      }
    } catch (e) {
      console.warn('Failed to load active game', e);
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    try {
      if (state.game) {
        if (state.game.gameOver) {
          localStorage.removeItem('pingpong_active_game');
        } else {
          localStorage.setItem(
            'pingpong_active_game',
            JSON.stringify({ game: state.game, history: state.history })
          );
        }
      }
    } catch (e) {
      console.warn('Failed to save active game', e);
    }
  }, [state.game, state.history]);

  const startGame = useCallback((gameState: GameState) => {
    dispatch({ type: 'START_GAME', payload: gameState });
  }, []);

  const addPoint = useCallback((team: 'A' | 'B') => {
    dispatch({ type: 'ADD_POINT', team });
  }, []);

  const undoPoint = useCallback(() => {
    dispatch({ type: 'UNDO_POINT' });
  }, []);

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET_GAME' });
  }, []);

  const clearJustWonSet = useCallback(() => {
    dispatch({ type: 'CLEAR_WON_SET' });
  }, []);

  return (
    <GameContext.Provider
      value={{
        state: state.game,
        history: state.history,
        startGame,
        addPoint,
        undoPoint,
        resetGame,
        setWinnerTeam: state.setWinnerTeam,
        justWonSet: state.justWonSet,
        clearJustWonSet,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
