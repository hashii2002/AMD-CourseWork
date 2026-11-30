import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import { useAuth } from './AuthContext';
import { createScoreId, fetchUserScores, writeScore } from '../services/scoreService';
import { NewScore, SaveState, ScoreRecord, UserStats } from '../types/score';
import { calculateStats } from '../utils/stats';
import { getFirestoreErrorMessage } from '../utils/firestoreErrors';
import { isTimeoutError, withTimeout } from '../utils/withTimeout';

const REQUEST_TIMEOUT_MS = 10000;

type ScoreInput = Omit<NewScore, 'uid' | 'playerName'>;

type ScoresContextType = {
  scores: ScoreRecord[];
  stats: UserStats;
  loading: boolean;
  loadError: string;
  saveState: SaveState;
  saveError: string;
  refresh: () => Promise<void>;
  saveScore: (input: ScoreInput) => Promise<void>;
  retrySave: () => Promise<void>;
  resetSaveState: () => void;
};

const ScoresContext = createContext<ScoresContextType | undefined>(undefined);

export function ScoresProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const uid = user?.uid ?? null;

  const [scores, setScores] = useState<ScoreRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [saveError, setSaveError] = useState('');

  const uidRef = useRef<string | null>(uid);
  const pendingRef = useRef<{ id: string; data: NewScore } | null>(null);

  const refresh = useCallback(async () => {
    if (!uid) {
      setScores([]);
      return;
    }
    setLoading(true);
    setLoadError('');
    try {
      const result = await withTimeout(fetchUserScores(uid), REQUEST_TIMEOUT_MS);
      if (uidRef.current !== uid) return;
      setScores(result);
    } catch (e) {
      console.warn('[scores] load failed', e);
      if (uidRef.current === uid) setLoadError(getFirestoreErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [uid]);

  useEffect(() => {
    uidRef.current = uid;
    pendingRef.current = null;
    setSaveState('idle');
    setSaveError('');

    if (uid) {
      refresh();
    } else {
      setScores([]);
      setLoadError('');
    }
  }, [uid, refresh]);

  const persist = useCallback(async () => {
    const pending = pendingRef.current;
    if (!pending) return;

    setSaveState('saving');
    setSaveError('');

    const record: ScoreRecord = { ...pending.data, id: pending.id, createdAt: new Date() };

    try {
      await withTimeout(writeScore(pending.id, pending.data), REQUEST_TIMEOUT_MS);
      pendingRef.current = null;
      if (uidRef.current !== pending.data.uid) return;
      setScores((previous) => [record, ...previous]);
      setSaveState('saved');
    } catch (e) {
      console.warn('[scores] save failed', e);

      if (isTimeoutError(e)) {
        pendingRef.current = null;
        if (uidRef.current !== pending.data.uid) return;
        setScores((previous) => [record, ...previous]);
        setSaveState('queued');
      } else {
        setSaveError(getFirestoreErrorMessage(e));
        setSaveState('error');
      }
    }
  }, []);

  const saveScore = useCallback(
    async (input: ScoreInput) => {
      if (!user) {
        setSaveError('You need to be logged in to save scores.');
        setSaveState('error');
        return;
      }
      pendingRef.current = {
        id: createScoreId(),
        data: { ...input, uid: user.uid, playerName: user.displayName ?? 'Player' },
      };
      await persist();
    },
    [user, persist]
  );

  const retrySave = useCallback(async () => {
    await persist();
  }, [persist]);

  const resetSaveState = useCallback(() => {
    setSaveState('idle');
    setSaveError('');
  }, []);

  const stats = useMemo(() => calculateStats(scores), [scores]);

  const value = useMemo(
    () => ({
      scores, stats, loading, loadError, saveState, saveError,
      refresh, saveScore, retrySave, resetSaveState,
    }),
    [scores, stats, loading, loadError, saveState, saveError, refresh, saveScore, retrySave, resetSaveState]
  );

  return <ScoresContext.Provider value={value}>{children}</ScoresContext.Provider>;
}

export function useScores(): ScoresContextType {
  const context = useContext(ScoresContext);
  if (!context) throw new Error('useScores must be used inside ScoresProvider');
  return context;
}