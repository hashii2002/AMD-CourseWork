import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer} from 'react';
import { Difficulty, MemoryGameState } from '../types/memoryMatch';
import { DIFFICULTY_CONFIG, createDeck, isMatch } from '../utils/memoryMatch';
import { initialMemoryGameState, memoryGameReducer } from './memoryGameReducer';

type MemoryGameActions = {
  startGame: (difficulty: Difficulty, stage?: number) => void;
  flipCard: (cardId: number) => void;
  resetGame: () => void;
};

const MATCH_DELAY_MS = 350;
const MISMATCH_DELAY_MS = 800;

const StateContext = createContext<MemoryGameState | undefined>(undefined);
const ActionsContext = createContext<MemoryGameActions | undefined>(undefined);

export function MemoryGameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(memoryGameReducer, initialMemoryGameState);

  useEffect(() => {
    if (state.status !== 'previewing') return;

    const { previewSeconds } = DIFFICULTY_CONFIG[state.difficulty];
    const timeoutId = setTimeout(() => dispatch({ type: 'END_PREVIEW' }), previewSeconds * 1000);
    return () => clearTimeout(timeoutId);
  }, [state.status, state.difficulty]);

  useEffect(() => {
    if (state.status !== 'playing') return;

    const intervalId = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(intervalId);
  }, [state.status]);

  useEffect(() => {
    if (state.status !== 'playing' || state.flippedIds.length !== 2) return;

    const [first, second] = state.flippedIds.map((id) =>
      state.cards.find((card) => card.id === id)
    );
    const matched = !!first && !!second && isMatch(first, second);

    const timeoutId = setTimeout(
      () => dispatch({ type: 'RESOLVE_FLIPPED' }),
      matched ? MATCH_DELAY_MS : MISMATCH_DELAY_MS
    );
    return () => clearTimeout(timeoutId);
  }, [state.status, state.flippedIds, state.cards]);

    const startGame = useCallback((difficulty: Difficulty, stage: number = 1) => {
    dispatch({ type: 'START', difficulty, stage, cards: createDeck(difficulty) });
  }, []);

  const flipCard = useCallback((cardId: number) => {
    dispatch({ type: 'FLIP_CARD', cardId });
  }, []);

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const actions = useMemo(
    () => ({ startGame, flipCard, resetGame }),
    [startGame, flipCard, resetGame]
  );

  return (
    <StateContext.Provider value={state}>
      <ActionsContext.Provider value={actions}>{children}</ActionsContext.Provider>
    </StateContext.Provider>
  );
}

export function useMemoryGame(): MemoryGameState {
  const context = useContext(StateContext);
  if (!context) throw new Error('useMemoryGame must be used inside MemoryGameProvider');
  return context;
}

export function useMemoryGameActions(): MemoryGameActions {
  const context = useContext(ActionsContext);
  if (!context) throw new Error('useMemoryGameActions must be used inside MemoryGameProvider');
  return context;
}