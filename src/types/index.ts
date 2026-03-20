export type Screen =
  | 'home'
  | 'setup'
  | 'settings'
  | 'role-assignment'
  | 'discussion'
  | 'voting'
  | 'results';

export interface Player {
  id: string;
  name: string;
  isImpostor: boolean;
  hasSeenRole: boolean;
  vote: string | null; // playerId they voted for
}

export interface GameSettings {
  roundDurationSeconds: number;
  numberOfRounds: number;
}

export interface GameState {
  screen: Screen;
  players: Player[];
  secretWord: string;
  impostorId: string;
  currentRoleRevealIndex: number;
  currentRound: number;
  settings: GameSettings;
  votingComplete: boolean;
}

export interface VoteTally {
  playerId: string;
  playerName: string;
  votes: number;
}
