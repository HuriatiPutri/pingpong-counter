'use client';

import { GameState } from '@/lib/types';
import { getPlayerName } from '@/lib/gameLogic';
import styles from './ServeIndicator.module.css';

interface Props {
  state: GameState;
}

export default function ServeIndicator({ state }: Props) {
  const serverName = getPlayerName(state, state.currentServer);
  const serverTeam = state.teamA.players.some((p) => p.id === state.currentServer)
    ? 'A'
    : 'B';

  const totalInSet = state.currentScore.a + state.currentScore.b;
  const isDeuce = state.currentScore.a >= 10 && state.currentScore.b >= 10;
  const interval = isDeuce ? 1 : 2;
  const pointsUntilChange = interval - (totalInSet % interval);

  return (
    <div className={`${styles.wrapper} ${serverTeam === 'A' ? styles.wrapperA : styles.wrapperB}`}>
      <div className={styles.inner}>
        <div className={styles.leftCol}>
          <div className={styles.dotWrapper}>
            <span className="serve-dot" />
          </div>
          <div>
            <p className={styles.label}>Yang Melakukan Serve</p>
            <p className={`${styles.playerName} ${serverTeam === 'A' ? styles.playerNameA : styles.playerNameB}`}>
              {serverName}
            </p>
          </div>
        </div>
        <div className={styles.rightCol}>
          <span className={`badge ${serverTeam === 'A' ? 'badge-cyan' : 'badge-purple'}`}>
            Tim {serverTeam}
          </span>
          <p className={styles.changeHint}>
            {isDeuce
              ? '🔄 Deuce — serve tiap poin'
              : `🔄 Ganti serve ${pointsUntilChange > 1 ? `dalam ${pointsUntilChange} poin` : 'berikutnya'}`}
          </p>
        </div>
      </div>
    </div>
  );
}
