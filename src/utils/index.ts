import { WORD_BANK } from '../data/words';
import type { Player, VoteTally } from '../types';

export function pickRandomWord(): string {
  const idx = Math.floor(Math.random() * WORD_BANK.length);
  return WORD_BANK[idx].word;
}

export function pickImpostorId(players: Player[]): string {
  const idx = Math.floor(Math.random() * players.length);
  return players[idx].id;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function countVotes(players: Player[]): VoteTally[] {
  const tally: Record<string, number> = {};
  players.forEach((p) => {
    if (p.vote) {
      tally[p.vote] = (tally[p.vote] || 0) + 1;
    }
  });

  return players.map((p) => ({
    playerId: p.id,
    playerName: p.name,
    votes: tally[p.id] || 0,
  })).sort((a, b) => b.votes - a.votes);
}

export function getMostVoted(tally: VoteTally[]): VoteTally | null {
  if (tally.length === 0) return null;
  return tally[0];
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
