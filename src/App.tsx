import React, { useState, useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import { usePlayers } from './hooks/usePlayers';
import { HomeScreen } from './components/HomeScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { PlayerSetupScreen } from './components/PlayerSetupScreen';
import { RoleAssignmentScreen } from './components/RoleAssignmentScreen';
import { DiscussionScreen } from './components/DiscussionScreen';
import { VotingScreen } from './components/VotingScreen';
import { ResultsScreen } from './components/ResultsScreen';

export default function App() {
  const {
    state,
    navigate,
    updateSettings,
    startGame,
    markRoleRevealed,
    advanceRound,
    submitVote,
    resetGame,
  } = useGameState();

  const {
    players,
    inputName,
    setInputName,
    error,
    addPlayer,
    removePlayer,
    canStart,
  } = usePlayers();

  const [prevScreen, setPrevScreen] = useState(state.screen);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (state.screen !== prevScreen) {
      setAnimating(true);
      const t = setTimeout(() => {
        setPrevScreen(state.screen);
        setAnimating(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [state.screen, prevScreen]);

  const renderScreen = () => {
    switch (state.screen) {
      case 'home':
        return (
          <HomeScreen
            settings={state.settings}
            onStart={() => navigate('setup')}
            onSettings={() => navigate('settings')}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            settings={state.settings}
            onUpdate={updateSettings}
            onBack={() => navigate('home')}
          />
        );
      case 'setup':
        return (
          <PlayerSetupScreen
            players={players}
            inputName={inputName}
            setInputName={setInputName}
            error={error}
            onAdd={addPlayer}
            onRemove={removePlayer}
            canStart={canStart}
            onStart={() => startGame(players)}
            onBack={() => navigate('home')}
          />
        );
      case 'role-assignment':
        return (
          <RoleAssignmentScreen
            players={state.players}
            currentIndex={state.currentRoleRevealIndex}
            secretWord={state.secretWord}
            onRevealDone={markRoleRevealed}
          />
        );
      case 'discussion':
        return (
          <DiscussionScreen
            players={state.players}
            currentRound={state.currentRound}
            totalRounds={state.settings.numberOfRounds}
            roundDuration={state.settings.roundDurationSeconds}
            onNextRound={advanceRound}
          />
        );
      case 'voting':
        return (
          <VotingScreen
            players={state.players}
            onSubmitVote={submitVote}
          />
        );
      case 'results':
        return (
          <ResultsScreen
            players={state.players}
            secretWord={state.secretWord}
            impostorId={state.impostorId}
            onPlayAgain={() => {
              resetGame();
              navigate('setup');
            }}
            onHome={() => {
              resetGame();
              navigate('home');
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`app-root ${animating ? 'screen-fade-out' : 'screen-fade-in'}`}>
      {renderScreen()}
    </div>
  );
}
