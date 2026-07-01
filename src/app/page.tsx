import Link from 'next/link';
import GameSetup from '@/components/GameSetup/GameSetup';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={`page-wrapper ${styles.page}`}>
      {/* Hero Header */}
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={`${styles.logoMark} animate-float`}>🏓</div>
          <h1 className={styles.heroTitle}>
            PingPong
            <span className={styles.heroAccent}> Counter</span>
          </h1>
          <p className={styles.heroDesc}>
            Pencatat skor ping pong profesional — single & double, set tracker, serve indicator, dan leaderboard.
          </p>
          <div className={styles.heroBadges}>
            <span className="badge badge-cyan">🎯 Real-time</span>
            <span className="badge badge-purple">🏆 Leaderboard</span>
            <span className="badge badge-gold">📱 PWA</span>
          </div>
        </div>
      </header>

      {/* Setup Form */}
      <main className={`container ${styles.main}`}>
        <div className={`card card-glass ${styles.setupCard}`}>
          <div className={styles.setupHeader}>
            <h2 className={styles.setupTitle}>Mulai Permainan</h2>
            <Link href="/leaderboard" id="nav-leaderboard" className={`btn btn-ghost btn-sm ${styles.lbLink}`}>
              🏆 Leaderboard
            </Link>
          </div>
          <GameSetup />
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with ❤️ for ping pong lovers</p>
      </footer>
    </div>
  );
}
