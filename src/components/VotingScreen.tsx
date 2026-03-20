import React, { useState } from 'react';
import type { Player } from '../types';

interface VotingScreenProps {
  players: Player[];
  onSubmitVote: (voterId: string, targetId: string) => void;
}

export const VotingScreen: React.FC<VotingScreenProps> = ({ players, onSubmitVote }) => {
  const [currentVoterIndex, setCurrentVoterIndex] = useState(0);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const currentVoter = players[currentVoterIndex];
  const votedCount = players.filter((p) => p.vote !== null).length;

  if (!currentVoter) return null;

  const handleSubmit = () => {
    if (!selectedTarget) return;
    onSubmitVote(currentVoter.id, selectedTarget);
    setSubmitted(true);
  };

  const handleNext = () => {
    setSubmitted(false);
    setSelectedTarget(null);
    setCurrentVoterIndex((i) => i + 1);
  };

  const allVoted = votedCount === players.length;

  if (allVoted) {
    return (
      <div className="screen-container voting-screen">
        <div className="voting-complete">
          <div className="vc-icon">🗳️</div>
          <h2>All votes in!</h2>
          <p>Tallying results…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-container voting-screen">
      <div className="voting-header">
        <h2 className="voting-title">Vote</h2>
        <div className="vote-progress">{votedCount + 1} / {players.length}</div>
      </div>

      {!submitted ? (
        <>
          <div className="voting-prompt">
            <p className="voting-pass-hint">Pass to</p>
            <h3 className="voting-voter-name">{currentVoter.name}</h3>
            <p className="voting-instruction">Who is the Impostor?</p>
          </div>

          <div className="vote-options">
            {players
              .filter((p) => p.id !== currentVoter.id)
              .map((p) => (
                <button
                  key={p.id}
                  className={`vote-option ${selectedTarget === p.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTarget(p.id)}
                >
                  <span className="vote-name">{p.name}</span>
                  {selectedTarget === p.id && <span className="vote-check">✓</span>}
                </button>
              ))}
          </div>

          <button
            className="btn-primary vote-submit-btn"
            onClick={handleSubmit}
            disabled={!selectedTarget}
          >
            Submit Vote
          </button>
        </>
      ) : (
        <div className="vote-submitted">
          <div className="vs-icon">✅</div>
          <h3>{currentVoter.name}'s vote is in</h3>
          <p>Pass to the next player</p>
          <button className="btn-primary" onClick={handleNext}>
            Next Player →
          </button>
        </div>
      )}
    </div>
  );
};
