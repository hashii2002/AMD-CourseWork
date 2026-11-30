import { Difficulty } from './memoryMatch';

export type PatternKind =
  | 'add'
  | 'multiply'
  | 'squares'
  | 'cubes'
  | 'growing'
  | 'fibonacci'
  | 'alternating'
  | 'doubleAdd';

export type NumberLevelConfig = {
  label: string;
  questions: number;
  secondsPerQuestion: number;
  lives: number;
  multiplier: number;
  sequenceLength: number;
  patterns: PatternKind[];
};

export type Question = {
  id: number;
  numbers: number[];   
  missingIndex: number; 
  answer: number;
  options: number[]; 
  rule: string;     
};

export type AnswerResult = 'correct' | 'wrong' | 'timeout';

export type NumberGameStatus = 'idle' | 'playing' | 'finished' | 'failed';

export type NumberGameState = {
  status: NumberGameStatus;
  difficulty: Difficulty;
  questions: Question[];
  currentIndex: number;
  selectedOption: number | null;
  result: AnswerResult | null; 
  timeLeft: number;     
  lives: number;
  streak: number;
  bestStreak: number;
  correctCount: number;
  lastPoints: number;
  score: number;
  seconds: number;    
};