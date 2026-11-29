import { Card, Difficulty, MemoryGameState } from '../types/memoryMatch';
import { allMatched, calculateScore, isMatch } from '../utils/memoryMatch';

export type MemoryGameAction =
  | { type: 'START'; difficulty: Difficulty; cards: Card[] }
  | { type: 'FLIP_CARD'; cardId: number }
  | { type: 'RESOLVE_FLIPPED' }
  | { type: 'TICK' }
  | { type: 'RESET' };

export const initialMemoryGameState: MemoryGameState = {
  status: 'idle',
  difficulty: 'easy',
  cards: [],
  flippedIds: [],
  moves: 0,
  seconds: 0,
  score: 0,
};

export function memoryGameReducer(
  state: MemoryGameState,
  action: MemoryGameAction
): MemoryGameState {
  switch (action.type) {
    case 'START':
      return {
        ...initialMemoryGameState,
        status: 'playing',
        difficulty: action.difficulty,
        cards: action.cards,
      };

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
      if (state.flippedIds.length !== 2) return state;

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

      const finished = allMatched(cards);

      return {
        ...state,
        cards,
        flippedIds: [],
        status: finished ? 'finished' : state.status,
        score: finished
          ? calculateScore({
              moves: state.moves,
              seconds: state.seconds,
              difficulty: state.difficulty,
            })
          : state.score,
      };
    }

    case 'TICK':
      return state.status === 'playing' ? { ...state, seconds: state.seconds + 1 } : state;

    case 'RESET':
      return initialMemoryGameState;

    default:
      return state;
  }
}