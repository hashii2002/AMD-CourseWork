import { ScoreRecord } from '../types/score';

export function pickBestPerPlayer(records: ScoreRecord[], maxEntries: number): ScoreRecord[] {
  const seen = new Set<string>();
  const result: ScoreRecord[] = [];

  for (const record of records) {
    if (seen.has(record.uid)) continue;
    seen.add(record.uid);
    result.push(record);
    if (result.length === maxEntries) break;
  }

  return result;
}