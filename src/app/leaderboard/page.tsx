'use client';

import { useState } from 'react';
import Link from 'next/link';
import Leaderboard from '@/components/Leaderboard/Leaderboard';
import MatchHistory from '@/components/MatchHistory/MatchHistory';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useMatchHistory } from '@/hooks/useMatchHistory';
import { GameMode } from '@/lib/types';
import styles from './page.module.css';

type TabMode = GameMode | 'history';

export default function LeaderboardPage() {
  const { getByMode, clearLeaderboard } = useLeaderboard();
  const { history, clearHistory } = useMatchHistory();
  const [activeTab, setActiveTab] = useState<TabMode>('single');

  const entries = activeTab === 'history' ? [] : getByMode(activeTab as GameMode);

  return (
    <div className={`page-wrapper ${styles.page}`}>
      {/* Nav */}
      <nav className="nav">
        <div className={`container ${styles.navInner}`}>
          <Link href="/" id="lb-home-link" className="btn btn-ghost btn-sm">
            ← Home
          </Link>
          <h1 className={styles.navTitle}>🏆 Leaderboard & Riwayat</h1>
          <div style={{ width: '80px' }} />
        </div>
      </nav>

      <main className={`container ${styles.main}`}>
        {/* Mode Tabs */}
        <div className={styles.tabs}>
          <button
            id="tab-single"
            className={`${styles.tab} ${activeTab === 'single' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('single')}
          >
            🏓 Single
          </button>
          <button
            id="tab-double"
            className={`${styles.tab} ${activeTab === 'double' ? styles.tabActiveDouble : ''}`}
            onClick={() => setActiveTab('double')}
          >
            🤝 Double
          </button>
          <button
            id="tab-history"
            className={`${styles.tab} ${activeTab === 'history' ? styles.tabActiveHistory : ''}`}
            onClick={() => setActiveTab('history')}
          >
            🕰️ Riwayat
          </button>
        </div>

        {/* Leaderboard/History Card */}
        <div className={`card card-glass ${styles.card}`}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>
              {activeTab === 'history' 
                ? 'Riwayat Pertandingan' 
                : `Leaderboard Mode ${activeTab === 'single' ? 'Single (1v1)' : 'Double (2v2)'}`}
            </h2>
          </div>
          {activeTab === 'history' ? (
            <MatchHistory history={history} onClear={clearHistory} />
          ) : (
            <Leaderboard
              entries={entries}
              mode={activeTab as GameMode}
              onClear={() => clearLeaderboard(activeTab as GameMode)}
            />
          )}
        </div>

        {/* CTA */}
        <div className={styles.ctaRow}>
          <Link href="/" id="lb-start-game" className="btn btn-primary btn-lg">
            ⚡ Mulai Permainan Baru
          </Link>
        </div>
      </main>
    </div>
  );
}
