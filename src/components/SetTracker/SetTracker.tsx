'use client';

import { GameState, SetResult } from '@/lib/types';
import { getTeamDisplayName } from '@/lib/gameLogic';
import styles from './SetTracker.module.css';

interface Props {
  state: GameState;
}

export default function SetTracker({ state }: Props) {
  if (state.sets.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>📋</span>
        <p>Belum ada set selesai</p>
      </div>
    );
  }

  const teamAName = getTeamDisplayName(state, 'A');
  const teamBName = getTeamDisplayName(state, 'B');

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h3 className={styles.title}>History Set</h3>
        <div className={styles.summary}>
          <span className={styles.summaryA}>{state.setsWon.a}</span>
          <span className={styles.summaryDash}>–</span>
          <span className={styles.summaryB}>{state.setsWon.b}</span>
        </div>
      </div>

      <div className={styles.list}>
        {state.sets.map((set, i) => (
          <SetItem
            key={i}
            set={set}
            index={i}
            teamAName={teamAName}
            teamBName={teamBName}
          />
        ))}
      </div>
    </div>
  );
}

function SetItem({
  set,
  index,
  teamAName,
  teamBName,
}: {
  set: SetResult;
  index: number;
  teamAName: string;
  teamBName: string;
}) {
  return (
    <div className={`${styles.setItem} animate-fade-in`}>
      <div className={styles.setNum}>Set {index + 1}</div>
      <div className={styles.setScores}>
        <div className={`${styles.setScore} ${set.winner === 'A' ? styles.setScoreWin : styles.setScoreLoss}`}>
          <span className={styles.setPlayerName}>{teamAName}</span>
          <span className={`${styles.setNum2} ${set.winner === 'A' ? styles.winNum : ''}`}>
            {set.teamAScore}
          </span>
        </div>
        <span className={styles.scoreSep}>–</span>
        <div className={`${styles.setScore} ${styles.setScoreRight} ${set.winner === 'B' ? styles.setScoreWin : styles.setScoreLoss}`}>
          <span className={`${styles.setNum2} ${set.winner === 'B' ? styles.winNum : ''}`}>
            {set.teamBScore}
          </span>
          <span className={styles.setPlayerName}>{teamBName}</span>
        </div>
      </div>
      <div className={styles.winnerBadge}>
        <span className={`badge ${set.winner === 'A' ? 'badge-cyan' : 'badge-purple'}`}>
          🏆 Tim {set.winner}
        </span>
      </div>
    </div>
  );
}
