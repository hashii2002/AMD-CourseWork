import { Card, Difficulty, DifficultyConfig, ScoreInput } from '../types/memoryMatch';

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    label: 'Easy', pairs: 6, columns: 3, multiplier: 1,
    previewSeconds: 0, timeLimit: null, maxMistakes: null,
  },
  medium: {
    label: 'Medium', pairs: 8, columns: 4, multiplier: 1.5,
    previewSeconds: 3, timeLimit: null, maxMistakes: 10,
  },
  hard: {
    label: 'Hard', pairs: 10, columns: 4, multiplier: 2,
    previewSeconds: 3, timeLimit: 30, maxMistakes: null,
  },
};

const SYMBOLS = ['🍎', '🚀', '🎧', '⚡', '🌙', '🔥', '🎲', '🧩', '🐱', '🌈', '💎', '🎯'];

const BASE_POINTS_PER_PAIR = 100;
const EXTRA_MOVE_PENALTY = 10;
const SECOND_PENALTY = 2;
const MIN_SCORE = 10;

export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createDeck(difficulty: Difficulty): Card[] {
  const { pairs } = DIFFICULTY_CONFIG[difficulty];
  const chosenSymbols = shuffle(SYMBOLS).slice(0, pairs);

  const cards: Omit<Card, 'id'>[] = chosenSymbols.flatMap((symbol, pairId) => [
    { pairId, symbol, isFlipped: false, isMatched: false },
    { pairId, symbol, isFlipped: false, isMatched: false },
  ]);

  return shuffle(cards).map((card, index) => ({ ...card, id: index }));
}

export function isMatch(first: Card, second: Card): boolean {
  return first.id !== second.id && first.pairId === second.pairId;
}

export function allMatched(cards: Card[]): boolean {
  return cards.length > 0 && cards.every((card) => card.isMatched);
}

export function calculateScore({ moves, seconds, difficulty }: ScoreInput): number {
  const { pairs, multiplier } = DIFFICULTY_CONFIG[difficulty];
  const extraMoves = Math.max(0, moves - pairs);

  const rawScore =
    pairs * BASE_POINTS_PER_PAIR - extraMoves * EXTRA_MOVE_PENALTY - seconds * SECOND_PENALTY;

  return Math.max(MIN_SCORE, Math.round(rawScore * multiplier));
}

export function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function getNextDifficulty(current: Difficulty): Difficulty | null {
  const order: Difficulty[] = ['easy', 'medium', 'hard'];
  const index = order.indexOf(current);
  return index >= 0 && index < order.length - 1 ? order[index + 1] : null;
}