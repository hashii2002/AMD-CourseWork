import { ScoreRecord, UserStats } from '../types/score';

const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

export function calculateStats(scores: ScoreRecord[], today: Date = new Date()): UserStats {
  if (scores.length === 0) {
    return { bestScore: 0, gamesPlayed: 0, streak: 0 };
  }

  const bestScore = scores.reduce((best, item) => Math.max(best, item.score), 0);
  const playedDays = new Set(scores.map((item) => dayKey(item.createdAt)));

  const cursor = new Date(today);
  if (!playedDays.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (playedDays.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { bestScore, gamesPlayed: scores.length, streak };
}