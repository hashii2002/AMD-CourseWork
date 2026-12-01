import { Share } from 'react-native';
import { Difficulty } from '../types/memoryMatch';
import { GameId } from '../types/score';
import { DIFFICULTY_CONFIG } from './memoryMatch';

const GAME_NAMES: Record<GameId, string> = {
  'memory-match': 'Memory Match',
  'number-challenge': 'Number Challenge',
};

export function buildShareMessage(game: GameId, difficulty: Difficulty, score: number): string {
  return `🧠 I scored ${score} on ${GAME_NAMES[game]} (${DIFFICULTY_CONFIG[difficulty].label}) in MindQuest! Can you beat me? 🔥`;
}

export async function shareScore(game: GameId, difficulty: Difficulty, score: number): Promise<void> {
  await Share.share({ message: buildShareMessage(game, difficulty, score) });
}