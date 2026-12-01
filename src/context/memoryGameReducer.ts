import { Card, Difficulty, MemoryGameState } from '../types/memoryMatch';
import {
  DIFFICULTY_CONFIG, allMatched, calculateScore, getStageConfig, isMatch,
} from '../utils/memoryMatch';

export type MemoryGameAction =
  | { type: 'START'; difficulty: Difficulty; stage: number; cards: Card[] }
  | { type: 'END_PREVIEW' }
  | { type: 'FLIP_CARD'; cardId: number }
  | { type: 'RESOLVE_FLIPPED' }
  | { type: 'TICK' }
  | { type: 'RESET' };

export const initialMemoryGameState: MemoryGameState = {
  status: 'idle',
  difficulty: 'easy',
  stage: 1,
  cards: [],
  flippedIds: [],
  moves: 0,
  mistakes: 0,
  seconds: 0,
  score: 0,
  failReason: null,
};

export function memoryGameReducer(
  state: MemoryGameState,
  action: MemoryGameAction
): MemoryGameState {
  switch (action.type) {
    case 'START': {
      const showPreview = DIFFICULTY_CONFIG[action.difficulty].previewSeconds > 0;
      return {
        ...initialMemoryGameState,
        status: showPreview ? 'previewing' : 'playing',
        difficulty: action.difficulty,
        stage: action.stage,
        cards: action.cards.map((card) => ({ ...card, isFlipped: showPreview })),
      };
    }

    case 'END_PREVIEW': {
      if (state.status !== 'previewing') return state;
      return {
        ...state,
        status: 'playing',
        cards: state.cards.map((card) => ({ ...card, isFlipped: false })),
      };
    }

    case 'FLIP_CARD': {
      if (state.status !== 'playing' || state.flippedIds.length >= 2) return state;

      const target = state.cards.find((card) => card.id === action.cardId);
      if (!target || target.isFlipped || target.isMatched) return state;

      const flippedIds = [...state.flippedIds, target.id];

      return {
        ...state,
        cards: state.cards.map((card) =>
          card.id === target.id ? { ...card, isFlipped: true } : card
        ),
        flippedIds,
        moves: flippedIds.length === 2 ? state.moves + 1 : state.moves,
      };
    }

    case 'RESOLVE_FLIPPED': {
      if (state.status !== 'playing' || state.flippedIds.length !== 2) return state;

      const [firstId, secondId] = state.flippedIds;
      const first = state.cards.find((card) => card.id === firstId);
      const second = state.cards.find((card) => card.id === secondId);

      if (!first || !second) return { ...state, flippedIds: [] };

      const matched = isMatch(first, second);

      const cards = state.cards.map((card) =>
        card.id === firstId || card.id === secondId
          ? { ...card, isFlipped: matched, isMatched: matched }
          : card
      );

      const mistakes = matched ? state.mistakes : state.mistakes + 1;
      const { maxMistakes } = getStageConfig(state.difficulty, state.stage);
      const outOfLives = maxMistakes !== null && mistakes >= maxMistakes;

      if (allMatched(cards)) {
        return {
          ...state,
          cards,
          flippedIds: [],
          mistakes,
          status: 'finished',
          score: calculateScore({
            moves: state.moves,
            seconds: state.seconds,
            difficulty: state.difficulty,
            stage: state.stage,
          }),
        };
      }

      if (outOfLives) {
        return { ...state, cards, flippedIds: [], mistakes, status: 'failed', failReason: 'lives' };
      }

      return { ...state, cards, flippedIds: [], mistakes };
    }

    case 'TICK': {
      if (state.status !== 'playing') return state;

      const seconds = state.seconds + 1;
      const { timeLimit } = getStageConfig(state.difficulty, state.stage);

      if (timeLimit !== null && seconds >= timeLimit) {
        return { ...state, seconds, status: 'failed', failReason: 'time' };
      }
      return { ...state, seconds };
    }

    case 'RESET':
      return initialMemoryGameState;

    default:
      return state;
  }
}