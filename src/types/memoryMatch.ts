export type Difficulty = 'easy' | 'medium' | 'hard';

export type Card = {
  id: number;      
  pairId: number; 
  symbol: string; 
  isFlipped: boolean;
  isMatched: boolean;
};

export type DifficultyConfig = {
  label: string;
  pairs: number;
  columns: number;
  multiplier: number;
};

export type ScoreInput = {
  moves: number;
  seconds: number;
  difficulty: Difficulty;
};

export type GameStatus = 'idle' | 'playing' | 'finished';

export type MemoryGameState = {
  status: GameStatus;
  difficulty: Difficulty;
  cards: Card[];
  flippedIds: number[]; 
  moves: number;
  seconds: number;
  score: number;
};