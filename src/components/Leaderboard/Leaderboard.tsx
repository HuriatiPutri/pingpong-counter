'use client';

import { LeaderboardEntry, GameMode } from '@/lib/types';
import styles from './Leaderboard.module.css';

interface Props {
  entries: LeaderboardEntry[];
  mode: GameMode;
  onClear: () => void;
}

export default function Leaderboard({ entries, mode, onClear }: Props) {
  if (entries.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🏆</span>
        <p className={styles.emptyTitle}>Leaderboard Kosong</p>
        <p className={styles.emptyDesc}>
          Selesaikan sebuah permainan untuk muncul di leaderboard.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.count}>{entries.length} pemain/tim terdaftar</p>
        <button
          id={`clear-leaderboard-${mode}`}
          className="btn btn-ghost btn-sm"
          onClick={onClear}
        >
          🗑 Hapus
        </button>
      </div>

      <div className={styles.table}>
        {/* Table Head */}
        <div className={`${styles.row} ${styles.rowHead}`}>
          <span className={styles.col}>#</span>
          <span className={`${styles.col} ${styles.colPlayer}`}>Pemain / Tim</span>
          <span className={styles.col}>Menang</span>
          <span className={styles.col}>Kalah</span>
          <span className={styles.col}>Win Rate</span>
        </div>

        {entries.map((entry, i) => {
          const total = entry.wins + entry.losses;
          const rate = total > 0 ? Math.round((entry.wins / total) * 100) : 0;
          const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : null;

          return (
            <div
              key={entry.id}
              className={`${styles.row} ${i === 0 ? styles.rowFirst : ''}`}
            >
              <span className={styles.col}>
                {medal ?? <span className={styles.rankNum}>{i + 1}</span>}
              </span>
              <span className={`${styles.col} ${styles.colPlayer}`}>
                <div className={styles.playerCell}>
                  <span className={styles.playerName}>
                    {entry.playerNames.join(' & ')}
                  </span>
                  <span className={styles.lastPlayed}>
                    {formatDate(entry.lastPlayedAt)}
                  </span>
                </div>
              </span>
              <span className={`${styles.col} ${styles.colWin}`}>
                {entry.wins}
              </span>
              <span className={`${styles.col} ${styles.colLoss}`}>
                {entry.losses}
              </span>
              <span className={styles.col}>
                <div className={styles.rateWrapper}>
                  <div className={styles.rateBar}>
                    <div
                      className={styles.rateFill}
                      style={{ width: `${rate}%` }}
                    />
                  </div>
                  <span className={styles.rateText}>{rate}%</span>
                </div>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function formatDate(ts: number) {
  const d = new Date(ts);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}
