export type Difficulty = 'easy' | 'medium' | 'hard';

export type Card = {
  id: number;       
  pairId: number;   
  symbol: string;    
  isFlipped: boolean;
  isMatched: boolean;
};

export type StageConfig = {
  timeLimit: number | null;  
  maxMistakes: number | null;  
};

export type DifficultyConfig = {
  label: string;
  pairs: number;
  columns: number;
  multiplier: number;
  previewSeconds: number;    
  stages: StageConfig[];      
};

export type GameStep = {
  difficulty: Difficulty;
  stage: number;
};

export type ScoreInput = {
  moves: number;
  seconds: number;
  difficulty: Difficulty;
  stage: number;
};

export type GameStatus = 'idle' | 'previewing' | 'playing' | 'finished' | 'failed';

export type FailReason = 'time' | 'lives';

export type MemoryGameState = {
  status: GameStatus;
  difficulty: Difficulty;
  stage: number;
  cards: Card[];
  flippedIds: number[]; 
  moves: number;
  mistakes: number;  
  seconds: number;
  score: number;
  failReason: FailReason | null;
};