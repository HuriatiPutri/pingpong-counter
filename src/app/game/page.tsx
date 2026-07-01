'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useGame } from '@/context/GameContext';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useMatchHistory } from '@/hooks/useMatchHistory';
import ScoreBoard from '@/components/ScoreBoard/ScoreBoard';
import ServeIndicator from '@/components/ServeIndicator/ServeIndicator';
import SetTracker from '@/components/SetTracker/SetTracker';
import ResetButton from '@/components/ResetButton/ResetButton';
import { getTeamDisplayName } from '@/lib/gameLogic';
import styles from './page.module.css';

export default function GamePage() {
  const router = useRouter();
  const { state, justWonSet, setWinnerTeam, clearJustWonSet } = useGame();
  const { recordResult } = useLeaderboard();
  const { addMatch } = useMatchHistory();

  const gameOverRecorded = useRef(false);

  // Redirect if no game loaded
  useEffect(() => {
    if (!state) {
      router.replace('/');
    }
  }, [state, router]);

  // Record result when game ends
  useEffect(() => {
    if (!state || !state.gameOver || gameOverRecorded.current) return;
    gameOverRecorded.current = true;

    const winnerTeam = state.winner === 'A' ? state.teamA : state.teamB;
    const loserTeam = state.winner === 'A' ? state.teamB : state.teamA;

    recordResult(
      winnerTeam.players.map((p) => p.name),
      loserTeam.players.map((p) => p.name),
      state.mode
    );

    addMatch({
      id: Math.random().toString(36).substring(2) + Date.now().toString(36),
      mode: state.mode,
      bestOf: state.bestOf,
      teamA: state.teamA,
      teamB: state.teamB,
      sets: state.sets,
      setsWon: state.setsWon,
      winner: state.winner as 'A' | 'B',
      startedAt: state.startedAt,
      completedAt: Date.now(),
    });
  }, [state, recordResult, addMatch]);

  // Auto-dismiss set won toast
  useEffect(() => {
    if (!justWonSet) return;
    const t = setTimeout(() => clearJustWonSet(), 2500);
    return () => clearTimeout(t);
  }, [justWonSet, clearJustWonSet]);

  if (!state) return null;

  const winnerName = state.winner
    ? getTeamDisplayName(state, state.winner)
    : null;

  return (
    <div className={`page-wrapper ${styles.page}`}>
      {/* Nav */}
      <nav className="nav">
        <div className={`container ${styles.navInner}`}>
          <Link href="/" id="nav-home" className={`btn btn-ghost btn-sm ${styles.homeLink}`}>
            ← Home
          </Link>
          <div className={styles.navCenter}>
            <span className={styles.navTitle}>🏓 PingPong Counter</span>
            <span className={`badge ${state.mode === 'single' ? 'badge-cyan' : 'badge-purple'}`}>
              {state.mode === 'single' ? 'Single' : 'Double'}
            </span>
          </div>
          <div className={styles.navActions}>
            <Link href="/leaderboard" id="nav-lb" className={`btn btn-ghost btn-sm`}>
              🏆
            </Link>
            <ResetButton onConfirm={() => { gameOverRecorded.current = false; }} />
          </div>
        </div>
      </nav>

      <main className={`container ${styles.main}`}>
        {/* Set Won Toast */}
        {justWonSet && setWinnerTeam && (
          <div className={`${styles.toast} ${setWinnerTeam === 'A' ? styles.toastA : styles.toastB} animate-slide-down`}>
            🎉 Tim {setWinnerTeam} memenangkan set!
          </div>
        )}

        <div className={styles.layout}>
          {/* LEFT / TOP: Main score + serve */}
          <div className={styles.mainCol}>
            <ServeIndicator state={state} />
            <ScoreBoard state={state} />
          </div>

          {/* RIGHT / BOTTOM: Set history */}
          <aside className={`card ${styles.sidebar}`}>
            <h2 className={styles.sidebarTitle}>📋 Riwayat Set</h2>
            <SetTracker state={state} />
          </aside>
        </div>
      </main>

      {/* Game Over Modal */}
      {state.gameOver && winnerName && (
        <div className="modal-overlay">
          <div className={`modal-content ${styles.gameOverModal}`}>
            <div className={styles.trophy}>🏆</div>
            <h2 className={styles.gameOverTitle}>Game Over!</h2>
            <p className={styles.gameOverWinner}>
              <span className={state.winner === 'A' ? 'glow-cyan' : 'glow-purple'}>
                {winnerName}
              </span>
            </p>
            <p className={styles.gameOverSub}>
              Menang {state.setsWon.a} – {state.setsWon.b} set
            </p>
            <div className={styles.gameOverActions}>
              <button
                id="play-again-btn"
                className="btn btn-primary btn-lg"
                onClick={() => {
                  gameOverRecorded.current = false;
                  router.push('/');
                }}
              >
                ⚡ Main Lagi
              </button>
              <Link
                href="/leaderboard"
                id="view-leaderboard-btn"
                className="btn btn-ghost"
              >
                🏆 Leaderboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
