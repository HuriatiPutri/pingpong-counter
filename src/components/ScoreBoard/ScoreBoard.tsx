'use client';

import { useEffect, useRef } from 'react';
import { GameState } from '@/lib/types';
import { getTeamDisplayName } from '@/lib/gameLogic';
import { useGame } from '@/context/GameContext';
import styles from './ScoreBoard.module.css';

interface Props {
  state: GameState;
}

export default function ScoreBoard({ state }: Props) {
  const { addPoint, history } = useGame();
  const prevScoreRef = useRef({ a: state.currentScore.a, b: state.currentScore.b });

  const teamAName = getTeamDisplayName(state, 'A');
  const teamBName = getTeamDisplayName(state, 'B');

  const scoreA = state.currentScore.a;
  const scoreB = state.currentScore.b;

  // Detect last scorer for animation
  const lastScoredA = scoreA > prevScoreRef.current.a;
  const lastScoredB = scoreB > prevScoreRef.current.b;

  useEffect(() => {
    prevScoreRef.current = { a: scoreA, b: scoreB };
  }, [scoreA, scoreB]);

  const isDeuce = scoreA >= 10 && scoreB >= 10;

  const setsToWin = Math.ceil(state.bestOf / 2);

  return (
    <div className={styles.wrapper}>
      {/* Sets Progress */}
      <div className={styles.setsRow}>
        <div className={styles.setsInfo}>
          <span className={styles.setsLabel}>Set</span>
          <div className={styles.setsDots}>
            {Array.from({ length: Math.ceil(state.bestOf / 2) }).map((_, i) => (
              <div
                key={i}
                className={`${styles.setDot} ${
                  i < state.setsWon.a ? styles.setDotA : ''
                }`}
              />
            ))}
          </div>
        </div>

        <div className={styles.setsMid}>
          <span className={styles.currentSetLabel}>
            Set {state.sets.length + 1} / {state.bestOf}
          </span>
          {isDeuce && (
            <span className={`badge badge-gold ${styles.deuceBadge}`}>
              DEUCE
            </span>
          )}
        </div>

        <div className={`${styles.setsInfo} ${styles.setsInfoRight}`}>
          <div className={styles.setsDots}>
            {Array.from({ length: Math.ceil(state.bestOf / 2) }).map((_, i) => (
              <div
                key={i}
                className={`${styles.setDot} ${
                  i < state.setsWon.b ? styles.setDotB : ''
                }`}
              />
            ))}
          </div>
          <span className={styles.setsLabel}>Set</span>
        </div>
      </div>

      {/* Main Score Area */}
      <div className={styles.scoreArea}>
        {/* Team A */}
        <div className={styles.teamPanel}>
          <div className={`${styles.teamName} ${styles.teamNameA}`}>
            {teamAName}
          </div>
          <div className={`${styles.setsWon} ${styles.setsWonA}`}>
            {state.setsWon.a} Set
          </div>
          <div
            className={`${styles.score} ${styles.scoreA} score-number ${
              lastScoredA ? styles.scoreAnimA : ''
            }`}
          >
            {scoreA}
          </div>
          <button
            id="add-point-a"
            className={`score-btn score-btn-a ${styles.addBtn}`}
            onClick={() => addPoint('A')}
            disabled={state.gameOver}
            aria-label="Tambah poin Tim A"
          >
            + 1
          </button>
        </div>

        {/* Divider */}
        <div className={styles.centerDivider}>
          <div className={styles.divLine} />
          <span className={styles.divLabel}>VS</span>
          <div className={styles.divLine} />
        </div>

        {/* Team B */}
        <div className={styles.teamPanel}>
          <div className={`${styles.teamName} ${styles.teamNameB}`}>
            {teamBName}
          </div>
          <div className={`${styles.setsWon} ${styles.setsWonB}`}>
            {state.setsWon.b} Set
          </div>
          <div
            className={`${styles.score} ${styles.scoreB} score-number ${
              lastScoredB ? styles.scoreAnimB : ''
            }`}
          >
            {scoreB}
          </div>
          <button
            id="add-point-b"
            className={`score-btn score-btn-b ${styles.addBtn}`}
            onClick={() => addPoint('B')}
            disabled={state.gameOver}
            aria-label="Tambah poin Tim B"
          >
            + 1
          </button>
        </div>
      </div>

      {/* Undo */}
      {history.length > 0 && !state.gameOver && (
        <div className={styles.undoRow}>
          <UndoButton />
        </div>
      )}
    </div>
  );
}

function UndoButton() {
  const { undoPoint } = useGame();
  return (
    <button
      id="undo-point-btn"
      className={`btn btn-ghost btn-sm ${styles.undoBtn}`}
      onClick={undoPoint}
      title="Batalkan poin terakhir"
    >
      ↩ Undo Poin
    </button>
  );
}
