import { useState, useCallback } from 'react';
import type { Player } from '../types';
import { generateId } from '../utils';

export function usePlayers() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [inputName, setInputName] = useState('');
  const [error, setError] = useState('');

  const addPlayer = useCallback(() => {
    const name = inputName.trim();
    if (!name) {
      setError('Enter a player name');
      return false;
    }
    if (players.length >= 10) {
      setError('Maximum 10 players allowed');
      return false;
    }
    if (players.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
      setError('Player name already exists');
      return false;
    }
    setPlayers((prev) => [
      ...prev,
      { id: generateId(), name, isImpostor: false, hasSeenRole: false, vote: null },
    ]);
    setInputName('');
    setError('');
    return true;
  }, [inputName, players]);

  const removePlayer = useCallback((id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const canStart = players.length >= 4;

  return { players, inputName, setInputName, error, addPlayer, removePlayer, canStart };
}
