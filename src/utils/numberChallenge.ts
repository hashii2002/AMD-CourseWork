import { Difficulty } from '../types/memoryMatch';
import { NumberLevelConfig, PatternKind, Question } from '../types/numberChallenge';
import { shuffle } from './memoryMatch';

export const NUMBER_LEVELS: Record<Difficulty, NumberLevelConfig> = {
  easy: {
    label: 'Easy', questions: 8, secondsPerQuestion: 15, lives: 5, multiplier: 1,
    sequenceLength: 5, patterns: ['add', 'multiply'],
  },
  medium: {
    label: 'Medium', questions: 10, secondsPerQuestion: 12, lives: 4, multiplier: 1.5,
    sequenceLength: 6, patterns: ['add', 'multiply', 'squares', 'growing'],
  },
  hard: {
    label: 'Hard', questions: 12, secondsPerQuestion: 10, lives: 3, multiplier: 2,
    sequenceLength: 6,
    patterns: ['growing', 'fibonacci', 'alternating', 'cubes', 'doubleAdd', 'squares', 'multiply'],
  },
};

const BASE_POINTS = 100;
const TIME_BONUS_PER_SECOND = 5;
const COMBO_STEP = 0.25;
const MAX_COMBO = 2;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(items: T[]): T {
  return items[randomInt(0, items.length - 1)];
}

type Generated = { numbers: number[]; rule: string };

function generate(kind: PatternKind, length: number, level: Difficulty): Generated {
  switch (kind) {
    case 'add': {
      const maxStep = level === 'easy' ? 5 : level === 'medium' ? 9 : 15;
      const step = randomInt(2, maxStep);
      const descending = level !== 'easy' && Math.random() < 0.4;

      if (descending) {
        const start = step * length + randomInt(1, 15); 
        return {
          numbers: Array.from({ length }, (_, i) => start - step * i),
          rule: `Subtract ${step} each time`,
        };
      }
      const start = randomInt(1, 20);
      return {
        numbers: Array.from({ length }, (_, i) => start + step * i),
        rule: `Add ${step} each time`,
      };
    }

    case 'multiply': {
      const ratio = level === 'easy' ? 2 : randomInt(2, 3);
      const start = randomInt(1, level === 'easy' ? 3 : 4);
      return {
        numbers: Array.from({ length }, (_, i) => start * Math.pow(ratio, i)),
        rule: `Multiply by ${ratio} each time`,
      };
    }

    case 'squares': {
      const offset = randomInt(1, level === 'hard' ? 8 : 5);
      return {
        numbers: Array.from({ length }, (_, i) => Math.pow(offset + i, 2)),
        rule: 'Perfect squares',
      };
    }

    case 'cubes': {
      const offset = randomInt(1, 4);
      return {
        numbers: Array.from({ length }, (_, i) => Math.pow(offset + i, 3)),
        rule: 'Perfect cubes',
      };
    }

    case 'growing': {
      const firstGap = randomInt(1, 3);
      const numbers = [randomInt(1, 10)];
      for (let i = 1; i < length; i++) {
        numbers.push(numbers[i - 1] + firstGap + (i - 1));
      }
      return { numbers, rule: 'The gap grows by 1 each time' };
    }

    case 'fibonacci': {
      const numbers = [randomInt(1, 5), randomInt(1, 5)];
      for (let i = 2; i < length; i++) {
        numbers.push(numbers[i - 1] + numbers[i - 2]);
      }
      return { numbers, rule: 'Each number is the sum of the previous two' };
    }

    case 'alternating': {
      const up = randomInt(4, 9);
      const down = randomInt(1, 3);
      const numbers = [randomInt(5, 20)];
      for (let i = 1; i < length; i++) {
        numbers.push(numbers[i - 1] + (i % 2 === 1 ? up : -down));
      }
      return { numbers, rule: `Add ${up}, then subtract ${down}, and repeat` };
    }

    case 'doubleAdd': {
      const extra = pick([-1, 1, 2, 3]);
      const numbers = [randomInt(2, 5)];
      for (let i = 1; i < length; i++) {
        numbers.push(numbers[i - 1] * 2 + extra);
      }
      return {
        numbers,
        rule: extra < 0 ? `Double the number, then subtract ${-extra}` : `Double the number, then add ${extra}`,
      };
    }
  }
}

function buildOptions(answer: number, previous: number): number[] {
  const gap = Math.max(1, Math.abs(answer - previous));
  const offsets = shuffle([1, 2, 3, 4, 5, 6, 10, gap]);
  const wrong = new Set<number>();

  for (const offset of offsets) {
    if (wrong.size === 3) break;
    for (const candidate of shuffle([answer + offset, answer - offset])) {
      if (candidate > 0 && candidate !== answer) {
        wrong.add(candidate);
        break;
      }
    }
  }

  let extra = 1;
  while (wrong.size < 3) {
    wrong.add(answer + extra);
    extra += 1;
  }

  return shuffle([answer, ...Array.from(wrong).slice(0, 3)]);
}

function createQuestion(id: number, kind: PatternKind, level: Difficulty): Question {
  const { sequenceLength } = NUMBER_LEVELS[level];
  const { numbers, rule } = generate(kind, sequenceLength, level);
  const missingIndex = randomInt(2, sequenceLength - 1);
  const answer = numbers[missingIndex];

  return {
    id,
    numbers,
    missingIndex,
    answer,
    options: buildOptions(answer, numbers[missingIndex - 1]),
    rule,
  };
}

export function generateQuestions(level: Difficulty): Question[] {
  const { questions, patterns } = NUMBER_LEVELS[level];
  const order = shuffle(patterns);

  return Array.from({ length: questions }, (_, index) =>
    createQuestion(index, order[index % order.length], level)
  );
}

export function getCombo(streak: number): number {
  if (streak <= 1) return 1;
  return Math.min(MAX_COMBO, 1 + (streak - 1) * COMBO_STEP);
}

export function calculatePoints(timeLeft: number, streak: number, level: Difficulty): number {
  const raw =
    (BASE_POINTS + timeLeft * TIME_BONUS_PER_SECOND) *
    getCombo(streak) *
    NUMBER_LEVELS[level].multiplier;
  return Math.round(raw);
}

export function formatCombo(combo: number): string {
  return combo.toFixed(2).replace(/\.?0+$/, '');
}