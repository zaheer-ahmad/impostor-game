import React from 'react';
import type { Player, VoteTally } from '../types';
import { useVoting } from '../hooks/useVoting';

interface ResultsScreenProps {
  players: Player[];
  secretWord: string;
  impostorId: string;
  onPlayAgain: () => void;
  onHome: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  players, secretWord, impostorId, onPlayAgain, onHome,
}) => {
  const { tally, mostVoted } = useVoting(players);
  const impostor = players.find((p) => p.id === impostorId)!;
  const impostorWasVotedOut = mostVoted?.playerId === impostorId;
  const villagersWin = impostorWasVotedOut;

  return (
    <div className="screen-container results-screen">
      <div className={`results-outcome ${villagersWin ? 'villagers-win' : 'impostor-wins'}`}>
        <div className="outcome-icon">{villagersWin ? '🎉' : '🕵️'}</div>
        <h1 className="outcome-title">
          {villagersWin ? 'Villagers Win!' : 'Impostor Wins!'}
        </h1>
        <p className="outcome-subtitle">
          {villagersWin
            ? 'The Impostor was found!'
            : 'The Impostor survived the vote!'}
        </p>
      </div>

      <div className="results-reveal">
        <div className="reveal-row">
          <span className="reveal-label">The Impostor was</span>
          <span className="reveal-name impostor-name">{impostor.name}</span>
        </div>
        <div className="reveal-row">
          <span className="reveal-label">The secret word was</span>
          <span className="reveal-name word-reveal">{secretWord}</span>
        </div>
      </div>

      <div className="vote-tally-section">
        <h3 className="tally-title">Vote Tally</h3>
        <div className="tally-list">
          {tally.map((entry, i) => {
            const isImpostor = entry.playerId === impostorId;
            const isTopVoted = i === 0;
            const barWidth = tally[0].votes > 0 ? (entry.votes / tally[0].votes) * 100 : 0;
            return (
              <div key={entry.playerId} className={`tally-row ${isImpostor ? 'is-impostor' : ''} ${isTopVoted && entry.votes > 0 ? 'top-voted' : ''}`}>
                <span className="tally-name">
                  {entry.playerName}
                  {isImpostor && <span className="tally-badge"> 🕵️</span>}
                </span>
                <div className="tally-bar-wrap">
                  <div className="tally-bar" style={{ width: `${barWidth}%` }} />
                </div>
                <span className="tally-count">{entry.votes}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="results-actions">
        <button className="btn-primary" onClick={onPlayAgain}>Play Again</button>
        <button className="btn-ghost" onClick={onHome}>Home</button>
      </div>
    </div>
  );
};
