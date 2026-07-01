'use client';

import { MatchRecord } from '@/lib/types';
import styles from './MatchHistory.module.css';

interface Props {
  history: MatchRecord[];
  onClear: () => void;
}

export default function MatchHistory({ history, onClear }: Props) {
  if (history.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🕰️</span>
        <p className={styles.emptyTitle}>Riwayat Kosong</p>
        <p className={styles.emptyDesc}>
          Belum ada pertandingan yang diselesaikan. Selesaikan permainan untuk melihat riwayat di sini.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.count}>{history.length} pertandingan tercatat</p>
        <button
          className="btn btn-ghost btn-sm"
          onClick={onClear}
        >
          🗑 Hapus Riwayat
        </button>
      </div>

      <div className={styles.list}>
        {history.map((record) => (
          <MatchItem key={record.id} record={record} />
        ))}
      </div>
    </div>
  );
}

function MatchItem({ record }: { record: MatchRecord }) {
  const date = new Date(record.completedAt).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const teamAName = record.teamA.players.map((p) => p.name).join(' & ');
  const teamBName = record.teamB.players.map((p) => p.name).join(' & ');

  const isAWinner = record.winner === 'A';
  const isBWinner = record.winner === 'B';

  return (
    <div className={styles.matchCard}>
      <div className={styles.matchHeader}>
        <span className={`badge ${record.mode === 'single' ? 'badge-cyan' : 'badge-purple'}`}>
          {record.mode === 'single' ? 'Single' : 'Double'}
        </span>
        <span className={styles.date}>{date}</span>
      </div>

      <div className={styles.teamsRow}>
        <div className={`${styles.teamInfo} ${isAWinner ? styles.teamWinner : ''}`}>
          <span className={styles.teamName}>{teamAName}</span>
          {isAWinner && <span className={styles.winnerIcon}>🏆</span>}
        </div>
        <div className={styles.vs}>
          <span className={styles.setsWon}>{record.setsWon.a}</span>
          <span className={styles.vsText}>VS</span>
          <span className={styles.setsWon}>{record.setsWon.b}</span>
        </div>
        <div className={`${styles.teamInfo} ${styles.teamInfoRight} ${isBWinner ? styles.teamWinner : ''}`}>
          {isBWinner && <span className={styles.winnerIcon}>🏆</span>}
          <span className={styles.teamName}>{teamBName}</span>
        </div>
      </div>

      <div className={styles.setsDetail}>
        {record.sets.map((set, idx) => (
          <div key={idx} className={`${styles.setBox} ${set.winner === 'A' ? styles.setBoxA : styles.setBoxB}`}>
            <span className={styles.setLabel}>S{idx + 1}</span>
            <span className={styles.setScore}>{set.teamAScore}-{set.teamBScore}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
