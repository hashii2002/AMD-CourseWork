import { Difficulty } from './memoryMatch';

export type GameId = 'memory-match' | 'number-challenge';

export type NewScore = {
  uid: string;
  playerName: string;
  game: GameId;
  difficulty: Difficulty;
  score: number;
  moves: number;
  seconds: number;
};

export type ScoreRecord = NewScore & {
  id: string;
  createdAt: Date;
};

export type UserStats = {
  bestScore: number;
  gamesPlayed: number;
  streak: number;
};

export type SaveState = 'idle' | 'saving' | 'saved' | 'queued' | 'error';