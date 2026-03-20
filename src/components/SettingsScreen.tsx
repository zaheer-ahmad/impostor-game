import React from 'react';
import type { GameSettings } from '../types';

interface SettingsScreenProps {
  settings: GameSettings;
  onUpdate: (s: Partial<GameSettings>) => void;
  onBack: () => void;
}

const TIMER_OPTIONS = [
  { label: '1 min', value: 60 },
  { label: '2 min', value: 120 },
  { label: '3 min', value: 180 },
  { label: '5 min', value: 300 },
];

const ROUND_OPTIONS = [1, 2, 3];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ settings, onUpdate, onBack }) => {
  return (
    <div className="screen-container settings-screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h2 className="screen-title">Settings</h2>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3 className="settings-label">Round Duration</h3>
          <div className="option-row">
            {TIMER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`option-chip ${settings.roundDurationSeconds === opt.value ? 'active' : ''}`}
                onClick={() => onUpdate({ roundDurationSeconds: opt.value })}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-section">
          <h3 className="settings-label">Number of Rounds</h3>
          <div className="option-row">
            {ROUND_OPTIONS.map((n) => (
              <button
                key={n}
                className={`option-chip ${settings.numberOfRounds === n ? 'active' : ''}`}
                onClick={() => onUpdate({ numberOfRounds: n })}
              >
                {n} {n === 1 ? 'Round' : 'Rounds'}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-preview">
          <p>Total discussion time: <strong>{Math.floor((settings.roundDurationSeconds * settings.numberOfRounds) / 60)} min {(settings.roundDurationSeconds * settings.numberOfRounds) % 60}s</strong></p>
        </div>
      </div>

      <button className="btn-primary" onClick={onBack}>Save & Back</button>
    </div>
  );
};
