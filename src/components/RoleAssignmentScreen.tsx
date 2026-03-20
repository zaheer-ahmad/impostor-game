import React, { useState } from 'react';
import type { Player } from '../types';

interface RoleAssignmentScreenProps {
  players: Player[];
  currentIndex: number;
  secretWord: string;
  onRevealDone: (playerId: string) => void;
}

export const RoleAssignmentScreen: React.FC<RoleAssignmentScreenProps> = ({
  players, currentIndex, secretWord, onRevealDone,
}) => {
  const [revealed, setRevealed] = useState(false);
  const currentPlayer = players[currentIndex];

  if (!currentPlayer) return null;

  const handleReveal = () => setRevealed(true);
  const handleDone = () => {
    setRevealed(false);
    onRevealDone(currentPlayer.id);
  };

  const progress = ((currentIndex) / players.length) * 100;

  return (
    <div className="screen-container role-screen">
      <div className="role-progress-bar">
        <div className="role-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="role-progress-text">Player {currentIndex + 1} of {players.length}</p>

      {!revealed ? (
        <div className="role-pass-card">
          <div className="pass-icon">📱</div>
          <h2 className="pass-name">Pass to</h2>
          <h1 className="pass-player-name">{currentPlayer.name}</h1>
          <p className="pass-hint">Hand the device to {currentPlayer.name},<br />then tap to reveal your role privately.</p>
          <button className="btn-primary reveal-btn" onClick={handleReveal}>
            Tap to Reveal Role
          </button>
        </div>
      ) : (
        <div className={`role-reveal-card ${currentPlayer.isImpostor ? 'impostor' : 'villager'}`}>
          <div className="role-badge">
            {currentPlayer.isImpostor ? '🕵️' : '👤'}
          </div>
          <h2 className="role-name">
            {currentPlayer.isImpostor ? 'IMPOSTOR' : 'VILLAGER'}
          </h2>
          {currentPlayer.isImpostor ? (
            <div className="role-detail impostor-detail">
              <p className="role-desc">You do <strong>NOT</strong> know the secret word.</p>
              <p className="role-hint">Listen carefully, blend in, and survive the vote!</p>
            </div>
          ) : (
            <div className="role-detail villager-detail">
              <p className="role-desc">The secret word is:</p>
              <div className="secret-word-display">{secretWord}</div>
              <p className="role-hint">Discuss without giving it away to the Impostor!</p>
            </div>
          )}
          <button className="btn-primary done-btn" onClick={handleDone}>
            Done — Pass the Device
          </button>
        </div>
      )}
    </div>
  );
};
