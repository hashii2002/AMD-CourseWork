import { useCallback, useRef, useState } from 'react';
import { fetchLeaderboard } from '../services/scoreService';
import { Difficulty } from '../types/memoryMatch';
import { GameId, ScoreRecord } from '../types/score';
import { getFirestoreErrorMessage } from '../utils/firestoreErrors';
import { pickBestPerPlayer } from '../utils/leaderboard';
import { withTimeout } from '../utils/withTimeout';

const REQUEST_TIMEOUT_MS = 10000;
const MAX_ENTRIES = 10;

export function useLeaderboard(game: GameId, difficulty: Difficulty) {
  const [data, setData] = useState<{ key: string; items: ScoreRecord[] }>({ key: '', items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const requestIdRef = useRef(0);

  const key = `${game}:${difficulty}`;

  const reload = useCallback(async () => {
    const requestKey = `${game}:${difficulty}`;
    const requestId = ++requestIdRef.current;

    setLoading(true);
    setError('');

    try {
      const records = await withTimeout(fetchLeaderboard(game, difficulty), REQUEST_TIMEOUT_MS);
      if (requestId !== requestIdRef.current) return; // a newer request replaced this one
      setData({ key: requestKey, items: pickBestPerPlayer(records, MAX_ENTRIES) });
    } catch (e) {
      console.warn('[leaderboard] load failed', e);
      if (requestId === requestIdRef.current) setError(getFirestoreErrorMessage(e));
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }, [game, difficulty]);

  const entries = data.key === key ? data.items : [];

  return { entries, loading, error, reload };
}