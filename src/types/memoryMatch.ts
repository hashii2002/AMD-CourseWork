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
  previewSeconds: number;   
  timeLimit: number | null;   
  maxMistakes: number | null; 
};

export type ScoreInput = {
  moves: number;
  seconds: number;
  difficulty: Difficulty;
};

export type GameStatus = 'idle' | 'previewing' | 'playing' | 'finished' | 'failed';

export type FailReason = 'time' | 'lives';

export type MemoryGameState = {
  status: GameStatus;
  difficulty: Difficulty;
  cards: Card[];
  flippedIds: number[]; 
  moves: number;
  mistakes: number; 
  seconds: number;
  score: number;
  failReason: FailReason | null;
};