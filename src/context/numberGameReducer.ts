import { Difficulty } from '../types/memoryMatch';
import { NumberGameState, Question } from '../types/numberChallenge';
import { NUMBER_LEVELS, calculatePoints } from '../utils/numberChallenge';

export type NumberGameAction =
  | { type: 'START'; difficulty: Difficulty; questions: Question[] }
  | { type: 'TICK' }
  | { type: 'ANSWER'; option: number }
  | { type: 'NEXT' }
  | { type: 'RESET' };

export const initialNumberGameState: NumberGameState = {
  status: 'idle',
  difficulty: 'easy',
  questions: [],
  currentIndex: 0,
  selectedOption: null,
  result: null,
  timeLeft: 0,
  lives: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  lastPoints: 0,
  score: 0,
  seconds: 0,
};

export function numberGameReducer(
  state: NumberGameState,
  action: NumberGameAction
): NumberGameState {
  switch (action.type) {
    case 'START': {
      const config = NUMBER_LEVELS[action.difficulty];
      return {
        ...initialNumberGameState,
        status: 'playing',
        difficulty: action.difficulty,
        questions: action.questions,
        timeLeft: config.secondsPerQuestion,
        lives: config.lives,
      };
    }

    case 'TICK': {
      if (state.status !== 'playing' || state.result !== null) return state;

      const timeLeft = state.timeLeft - 1;
      const seconds = state.seconds + 1;

      if (timeLeft > 0) return { ...state, timeLeft, seconds };

      return {
        ...state,
        timeLeft: 0,
        seconds,
        result: 'timeout',
        selectedOption: null,
        lives: state.lives - 1,
        streak: 0,
        lastPoints: 0,
      };
    }

    case 'ANSWER': {
      if (state.status !== 'playing' || state.result !== null) return state;

      const question = state.questions[state.currentIndex];
      if (!question || !question.options.includes(action.option)) return state;

      if (action.option === question.answer) {
        const streak = state.streak + 1;
        const points = calculatePoints(state.timeLeft, streak, state.difficulty);

        return {
          ...state,
          selectedOption: action.option,
          result: 'correct',
          streak,
          bestStreak: Math.max(state.bestStreak, streak),
          correctCount: state.correctCount + 1,
          lastPoints: points,
          score: state.score + points,
        };
      }

      return {
        ...state,
        selectedOption: action.option,
        result: 'wrong',
        lives: state.lives - 1,
        streak: 0,
        lastPoints: 0,
      };
    }

    case 'NEXT': {
      if (state.status !== 'playing' || state.result === null) return state;

      if (state.lives <= 0) return { ...state, status: 'failed' };

      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) return { ...state, status: 'finished' };

      return {
        ...state,
        currentIndex: nextIndex,
        selectedOption: null,
        result: null,
        timeLeft: NUMBER_LEVELS[state.difficulty].secondsPerQuestion,
      };
    }

    case 'RESET':
      return initialNumberGameState;

    default:
      return state;
  }
}