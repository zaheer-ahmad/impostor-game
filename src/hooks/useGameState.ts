import { useState, useCallback } from 'react';
import type { GameState, Screen, Player, GameSettings } from '../types';
import { pickRandomWord, pickImpostorId, generateId } from '../utils';

const DEFAULT_SETTINGS: GameSettings = {
  roundDurationSeconds: 120,
  numberOfRounds: 2,
};

const initialState = (): GameState => ({
  screen: 'home',
  players: [],
  secretWord: '',
  impostorId: '',
  currentRoleRevealIndex: 0,
  currentRound: 1,
  settings: DEFAULT_SETTINGS,
  votingComplete: false,
});

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState());

  const navigate = useCallback((screen: Screen) => {
    setState((s) => ({ ...s, screen }));
  }, []);

  const updateSettings = useCallback((settings: Partial<GameSettings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...settings } }));
  }, []);

  const startGame = useCallback((players: Player[]) => {
    const word = pickRandomWord();
    const impostorId = pickImpostorId(players);
    const assigned = players.map((p) => ({
      ...p,
      isImpostor: p.id === impostorId,
      hasSeenRole: false,
      vote: null,
    }));
    setState((s) => ({
      ...s,
      players: assigned,
      secretWord: word,
      impostorId,
      currentRoleRevealIndex: 0,
      currentRound: 1,
      votingComplete: false,
      screen: 'role-assignment',
    }));
  }, []);

  const markRoleRevealed = useCallback((playerId: string) => {
    setState((s) => {
      const updated = s.players.map((p) =>
        p.id === playerId ? { ...p, hasSeenRole: true } : p
      );
      const nextIndex = s.currentRoleRevealIndex + 1;
      const allDone = nextIndex >= s.players.length;
      return {
        ...s,
        players: updated,
        currentRoleRevealIndex: nextIndex,
        screen: allDone ? 'discussion' : s.screen,
      };
    });
  }, []);

  const advanceRound = useCallback(() => {
    setState((s) => {
      if (s.currentRound < s.settings.numberOfRounds) {
        return { ...s, currentRound: s.currentRound + 1 };
      }
      return { ...s, screen: 'voting' };
    });
  }, []);

  const submitVote = useCallback((voterId: string, targetId: string) => {
    setState((s) => {
      const updated = s.players.map((p) =>
        p.id === voterId ? { ...p, vote: targetId } : p
      );
      const allVoted = updated.every((p) => p.vote !== null);
      return {
        ...s,
        players: updated,
        votingComplete: allVoted,
        screen: allVoted ? 'results' : s.screen,
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    setState((s) => ({ ...initialState(), settings: s.settings }));
  }, []);

  return {
    state,
    navigate,
    updateSettings,
    startGame,
    markRoleRevealed,
    advanceRound,
    submitVote,
    resetGame,
  };
}
