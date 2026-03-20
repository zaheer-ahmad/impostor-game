import React, { useEffect } from 'react';
import type { Player } from '../types';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils';

interface DiscussionScreenProps {
  players: Player[];
  currentRound: number;
  totalRounds: number;
  roundDuration: number;
  onNextRound: () => void;
}

export const DiscussionScreen: React.FC<DiscussionScreenProps> = ({
  players, currentRound, totalRounds, roundDuration, onNextRound,
}) => {
  const { seconds, running, start, reset, progress } = useTimer(roundDuration, onNextRound);

  useEffect(() => {
    reset(roundDuration);
  }, [currentRound, roundDuration]);

  const isLastRound = currentRound === totalRounds;
  const circumference = 2 * Math.PI * 54;
  const strokeDash = circumference * progress;

  return (
    <div className="screen-container discussion-screen">
      <div className="discussion-header">
        <h2 className="discussion-title">Discussion</h2>
        <div className="round-badge">Round {currentRound} of {totalRounds}</div>
      </div>

      <div className="timer-section">
        <div className="timer-ring-wrap">
          <svg className="timer-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" className="ring-bg" />
            <circle
              cx="60" cy="60" r="54"
              className={`ring-progress ${seconds <= 10 ? 'ring-danger' : seconds <= 30 ? 'ring-warn' : ''}`}
              strokeDasharray={`${strokeDash} ${circumference}`}
              strokeDashoffset="0"
              style={{ transition: 'stroke-dasharray 1s linear' }}
            />
          </svg>
          <div className="timer-center">
            <span className={`timer-display ${seconds <= 10 ? 'danger' : seconds <= 30 ? 'warn' : ''}`}>
              {formatTime(seconds)}
            </span>
          </div>
        </div>
        {!running ? (
          <button className="btn-primary timer-btn" onClick={start}>
            Start Timer
          </button>
        ) : (
          <p className="timer-running-hint">Timer running…</p>
        )}
      </div>

      <div className="player-list-section">
        <h3 className="player-list-title">Players</h3>
        <div className="discussion-player-list">
          {players.map((p, i) => (
            <div key={p.id} className="discussion-player-item">
              <span className="dp-num">{i + 1}</span>
              <span className="dp-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="discussion-footer">
        <p className="discussion-hint">
          Talk about the word without saying it directly!
        </p>
        <button className="btn-primary" onClick={onNextRound}>
          {isLastRound ? 'Go to Voting →' : `Next Round →`}
        </button>
      </div>
    </div>
  );
};
