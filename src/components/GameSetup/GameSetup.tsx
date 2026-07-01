'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GameMode, GameState, Team, Player } from '@/lib/types';
import { useGame } from '@/context/GameContext';
import { computeCurrentServer } from '@/lib/gameLogic';
import styles from './GameSetup.module.css';

function generateId() {
  return Math.random().toString(36).slice(2);
}

export default function GameSetup() {
  const router = useRouter();
  const { startGame } = useGame();

  const [mode, setMode] = useState<GameMode>('single');
  const [bestOf, setBestOf] = useState<3 | 5 | 7>(5);
  const [players, setPlayers] = useState({
    a1: 'Player 1',
    a2: 'Player 2',
    b1: 'Player 3',
    b2: 'Player 4',
  });

  const updatePlayer = (key: keyof typeof players, value: string) => {
    setPlayers((prev) => ({ ...prev, [key]: value }));
  };

  const handleStart = () => {
    const p: Record<string, Player> = {
      a1: { id: generateId(), name: players.a1 || 'Player 1' },
      a2: { id: generateId(), name: players.a2 || 'Player 2' },
      b1: { id: generateId(), name: players.b1 || 'Player 3' },
      b2: { id: generateId(), name: players.b2 || 'Player 4' },
    };

    const teamA: Team =
      mode === 'single'
        ? { id: 'A', players: [p.a1], color: 'cyan' }
        : { id: 'A', players: [p.a1, p.a2], color: 'cyan' };

    const teamB: Team =
      mode === 'single'
        ? { id: 'B', players: [p.b1], color: 'purple' }
        : { id: 'B', players: [p.b1, p.b2], color: 'purple' };

    const initialState: GameState = {
      mode,
      bestOf,
      teamA,
      teamB,
      currentScore: { a: 0, b: 0 },
      sets: [],
      setsWon: { a: 0, b: 0 },
      currentServer: teamA.players[0].id,
      totalPoints: 0,
      gameOver: false,
      winner: null,
      startedAt: Date.now(),
    };

    initialState.currentServer = computeCurrentServer(initialState);
    startGame(initialState);
    router.push('/game');
  };

  return (
    <div className={styles.wrapper}>
      {/* Mode Selection */}
      <div className={styles.section}>
        <p className="label">Mode Permainan</p>
        <div className={styles.modeGrid}>
          <button
            id="mode-single"
            className={`${styles.modeBtn} ${mode === 'single' ? styles.modeBtnActive : ''}`}
            onClick={() => setMode('single')}
          >
            <span className={styles.modeIcon}>🏓</span>
            <span className={styles.modeLabel}>Single</span>
            <span className={styles.modeDesc}>1 vs 1</span>
          </button>
          <button
            id="mode-double"
            className={`${styles.modeBtn} ${mode === 'double' ? styles.modeBtnActiveB : ''}`}
            onClick={() => setMode('double')}
          >
            <span className={styles.modeIcon}>🏆</span>
            <span className={styles.modeLabel}>Double</span>
            <span className={styles.modeDesc}>2 vs 2</span>
          </button>
        </div>
      </div>

      {/* Best Of */}
      <div className={styles.section}>
        <p className="label">Jumlah Set</p>
        <div className={styles.bestOfGrid}>
          {([3, 5, 7] as const).map((n) => (
            <button
              key={n}
              id={`best-of-${n}`}
              className={`${styles.bestOfBtn} ${bestOf === n ? styles.bestOfBtnActive : ''}`}
              onClick={() => setBestOf(n)}
            >
              Best of {n}
              <span className={styles.bestOfSub}>
                {Math.ceil(n / 2)} set menang
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Player Names */}
      <div className={styles.teamsGrid}>
        {/* Team A */}
        <div className={`${styles.teamCard} ${styles.teamCardA}`}>
          <div className={styles.teamHeader}>
            <div className={`${styles.teamDot} ${styles.teamDotA}`} />
            <h3>Tim A</h3>
            <span className="badge badge-cyan">Serve Pertama</span>
          </div>
          <div className={styles.playerInputs}>
            <div>
              <label className="label" htmlFor="player-a1">
                {mode === 'double' ? 'Pemain A1' : 'Pemain'}
              </label>
              <input
                id="player-a1"
                className="input-field"
                type="text"
                value={players.a1}
                onChange={(e) => updatePlayer('a1', e.target.value)}
                placeholder="Nama pemain"
                maxLength={20}
              />
            </div>
            {mode === 'double' && (
              <div>
                <label className="label" htmlFor="player-a2">Pemain A2</label>
                <input
                  id="player-a2"
                  className="input-field"
                  type="text"
                  value={players.a2}
                  onChange={(e) => updatePlayer('a2', e.target.value)}
                  placeholder="Nama pemain"
                  maxLength={20}
                />
              </div>
            )}
          </div>
        </div>

        <div className={styles.vsLabel}>VS</div>

        {/* Team B */}
        <div className={`${styles.teamCard} ${styles.teamCardB}`}>
          <div className={styles.teamHeader}>
            <div className={`${styles.teamDot} ${styles.teamDotB}`} />
            <h3>Tim B</h3>
          </div>
          <div className={styles.playerInputs}>
            <div>
              <label className="label" htmlFor="player-b1">
                {mode === 'double' ? 'Pemain B1' : 'Pemain'}
              </label>
              <input
                id="player-b1"
                className="input-field"
                type="text"
                value={players.b1}
                onChange={(e) => updatePlayer('b1', e.target.value)}
                placeholder="Nama pemain"
                maxLength={20}
              />
            </div>
            {mode === 'double' && (
              <div>
                <label className="label" htmlFor="player-b2">Pemain B2</label>
                <input
                  id="player-b2"
                  className="input-field"
                  type="text"
                  value={players.b2}
                  onChange={(e) => updatePlayer('b2', e.target.value)}
                  placeholder="Nama pemain"
                  maxLength={20}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Start Button */}
      <button
        id="start-game-btn"
        className={`btn btn-primary btn-xl ${styles.startBtn}`}
        onClick={handleStart}
      >
        <span>⚡</span> Mulai Permainan
      </button>
    </div>
  );
}
