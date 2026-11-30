import { GameId } from '../types/score';

export function formatEffort(game: GameId, moves: number): string {
  return game === 'number-challenge' ? `${moves} correct` : `${moves} moves`;
}