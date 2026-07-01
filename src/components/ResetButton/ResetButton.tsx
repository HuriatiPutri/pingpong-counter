'use client';

import { useState } from 'react';
import { useGame } from '@/context/GameContext';
import styles from './ResetButton.module.css';

interface Props {
  onConfirm?: () => void;
}

export default function ResetButton({ onConfirm }: Props) {
  const { resetGame } = useGame();
  const [showModal, setShowModal] = useState(false);

  const handleConfirm = () => {
    resetGame();
    setShowModal(false);
    onConfirm?.();
  };

  return (
    <>
      <button
        id="reset-game-btn"
        className={`btn btn-danger ${styles.resetBtn}`}
        onClick={() => setShowModal(true)}
        title="Reset permainan"
      >
        Reset
      </button>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className={`modal-content ${styles.modal}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.icon}>⚠️</div>
            <h2 className={styles.title}>Reset Permainan?</h2>
            <p className={styles.desc}>
              Semua skor dan set yang sedang berjalan akan direset ke awal.
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className={styles.actions}>
              <button
                id="confirm-reset-btn"
                className="btn btn-danger"
                onClick={handleConfirm}
              >
                Ya, Reset
              </button>
              <button
                id="cancel-reset-btn"
                className="btn btn-ghost"
                onClick={() => setShowModal(false)}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
