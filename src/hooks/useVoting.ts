import { useMemo } from 'react';
import type { Player, VoteTally } from '../types';
import { countVotes, getMostVoted } from '../utils';

export function useVoting(players: Player[]) {
  const tally = useMemo(() => countVotes(players), [players]);
  const mostVoted = useMemo(() => getMostVoted(tally), [tally]);
  const totalVotes = players.filter((p) => p.vote !== null).length;
  const allVoted = totalVotes === players.length;

  return { tally, mostVoted, totalVotes, allVoted };
}
