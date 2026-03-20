import React from 'react';
import type { KeyboardEvent } from 'react';
import type { Player } from '../types';

interface PlayerSetupScreenProps {
  players: Player[];
  inputName: string;
  setInputName: (v: string) => void;
  error: string;
  onAdd: () => void;
  onRemove: (id: string) => void;
  canStart: boolean;
  onStart: () => void;
  onBack: () => void;
}

export const PlayerSetupScreen: React.FC<PlayerSetupScreenProps> = ({
  players, inputName, setInputName, error, onAdd, onRemove, canStart, onStart, onBack,
}) => {
  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onAdd();
  };

  return (
    <div className="screen-container setup-screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h2 className="screen-title">Players</h2>
        <span className="player-count">{players.length}/10</span>
      </div>

      <div className="setup-content">
        <div className="input-row">
          <input
            className="player-input"
            type="text"
            placeholder="Enter player name…"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            onKeyDown={handleKey}
            maxLength={20}
          />
          <button
            className="btn-add"
            onClick={onAdd}
            disabled={players.length >= 10}
          >
            +
          </button>
        </div>
        {error && <p className="input-error">{error}</p>}

        <div className="player-chips">
          {players.map((p, i) => (
            <div key={p.id} className="player-chip" style={{ animationDelay: `${i * 0.04}s` }}>
              <span className="chip-num">{i + 1}</span>
              <span className="chip-name">{p.name}</span>
              <button className="chip-remove" onClick={() => onRemove(p.id)}>×</button>
            </div>
          ))}
          {players.length === 0 && (
            <p className="empty-hint">Add at least 4 players to start</p>
          )}
        </div>
      </div>

      <div className="setup-footer">
        {!canStart && players.length > 0 && (
          <p className="footer-hint">Need {4 - players.length} more player{4 - players.length !== 1 ? 's' : ''}</p>
        )}
        <button
          className="btn-primary"
          onClick={onStart}
          disabled={!canStart}
        >
          Assign Roles →
        </button>
      </div>
    </div>
  );
};
