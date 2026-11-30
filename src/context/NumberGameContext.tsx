import React, {createContext, useCallback, useContext, useEffect, useMemo, useReducer,} from 'react';
import { Difficulty } from '../types/memoryMatch';
import { NumberGameState } from '../types/numberChallenge';
import { generateQuestions } from '../utils/numberChallenge';
import { initialNumberGameState, numberGameReducer } from './numberGameReducer';

type NumberGameActions = {
  startGame: (difficulty: Difficulty) => void;
  answer: (option: number) => void;
  resetGame: () => void;
};

const CORRECT_FEEDBACK_MS = 900;
const WRONG_FEEDBACK_MS = 1800; 

const StateContext = createContext<NumberGameState | undefined>(undefined);
const ActionsContext = createContext<NumberGameActions | undefined>(undefined);

export function NumberGameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(numberGameReducer, initialNumberGameState);

  useEffect(() => {
    if (state.status !== 'playing' || state.result !== null) return;

    const intervalId = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(intervalId);
  }, [state.status, state.currentIndex, state.result]);

  useEffect(() => {
    if (state.status !== 'playing' || state.result === null) return;

    const delay = state.result === 'correct' ? CORRECT_FEEDBACK_MS : WRONG_FEEDBACK_MS;
    const timeoutId = setTimeout(() => dispatch({ type: 'NEXT' }), delay);
    return () => clearTimeout(timeoutId);
  }, [state.status, state.currentIndex, state.result]);

  const startGame = useCallback((difficulty: Difficulty) => {
    dispatch({ type: 'START', difficulty, questions: generateQuestions(difficulty) });
  }, []);

  const answer = useCallback((option: number) => {
    dispatch({ type: 'ANSWER', option });
  }, []);

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const actions = useMemo(() => ({ startGame, answer, resetGame }), [startGame, answer, resetGame]);

  return (
    <StateContext.Provider value={state}>
      <ActionsContext.Provider value={actions}>{children}</ActionsContext.Provider>
    </StateContext.Provider>
  );
}

export function useNumberGame(): NumberGameState {
  const context = useContext(StateContext);
  if (!context) throw new Error('useNumberGame must be used inside NumberGameProvider');
  return context;
}

export function useNumberGameActions(): NumberGameActions {
  const context = useContext(ActionsContext);
  if (!context) throw new Error('useNumberGameActions must be used inside NumberGameProvider');
  return context;
}