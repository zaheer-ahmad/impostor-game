import React from 'react';
import type { GameSettings } from '../types';

interface HomeScreenProps {
  onStart: () => void;
  onSettings: () => void;
  settings: GameSettings;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, onSettings, settings }) => {
  return (
    <div className="screen-container home-screen">
      <div className="home-bg-orb orb-1" />
      <div className="home-bg-orb orb-2" />
      <div className="home-bg-orb orb-3" />

      <div className="home-content">
        <div className="home-badge">Party Game</div>
        <h1 className="home-title">
          <span className="title-line-1">IMPOSTOR</span>
          <span className="title-line-2">WORD</span>
        </h1>
        <p className="home-subtitle">One of you doesn't know the word.<br />Can you find them?</p>

        <div className="how-to-play">
          <div className="htp-step">
            <span className="htp-icon">👥</span>
            <span>4–10 players share one device</span>
          </div>
          <div className="htp-step">
            <span className="htp-icon">🔤</span>
            <span>Everyone sees the secret word — except the Impostor</span>
          </div>
          <div className="htp-step">
            <span className="htp-icon">💬</span>
            <span>Discuss in rounds. Don't give the word away!</span>
          </div>
          <div className="htp-step">
            <span className="htp-icon">🗳️</span>
            <span>Vote out who you think is the Impostor</span>
          </div>
        </div>

        <button className="btn-primary" onClick={onStart}>
          Start Game
        </button>
        <button className="btn-ghost" onClick={onSettings}>
          ⚙ Settings · {Math.floor(settings.roundDurationSeconds / 60)}:{String(settings.roundDurationSeconds % 60).padStart(2,'0')} · {settings.numberOfRounds} rounds
        </button>
      </div>
    </div>
  );
};
