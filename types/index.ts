export interface Player {
  id: string;
  code: string; // Unique account code for login
  name: string;
  avatar: string;
  customAvatar?: string;
  wpm: number;
  accuracy: number;
  progress: number;
  ready: boolean;
  // Stats
  gamesPlayed: number;
  gamesWon: number;
  bestWpm: number;
  averageWpm: number;
  totalLettersTyped: number;
  totalTimePlayed: number; // in seconds
  joinDate: number;
}

export interface GameRoom {
  code: string;
  host: string;
  players: Player[];
  status: 'waiting' | 'countdown' | 'playing' | 'finished';
  text: string;
  createdAt: number;
}

export interface GameState {
  phase: 'profile' | 'login' | 'menu' | 'queue' | 'lobby' | 'game' | 'results' | 'profile-view';
  player: Player | null;
  room: GameRoom | null;
  isHost: boolean;
  viewedPlayer: Player | null; // For viewing other players' profiles
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  wpm: number;
  accuracy: number;
  lettersTyped: number;
  time: number;
  isYou?: boolean;
  playerCode?: string;
}

export interface ChatMessage {
  id: string;
  playerId: string;
  playerName: string;
  playerAvatar: string;
  content: string;
  type: 'text' | 'image';
  timestamp: number;
  isBlocked?: boolean;
}