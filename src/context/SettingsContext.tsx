import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'mindquest:settings';

type SettingsContextType = {
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  setHapticsEnabled: (value: boolean) => Promise<void>;
  setSoundEnabled: (value: boolean) => Promise<void>;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [hapticsEnabled, setHapticsEnabledState] = useState(true);
  const [soundEnabled, setSoundEnabledState] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw || cancelled) return;

        const parsed = JSON.parse(raw);
        if (typeof parsed.hapticsEnabled === 'boolean') setHapticsEnabledState(parsed.hapticsEnabled);
        if (typeof parsed.soundEnabled === 'boolean') setSoundEnabledState(parsed.soundEnabled);
      } catch (e) {
        console.warn('[settings] load failed', e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (next: { hapticsEnabled: boolean; soundEnabled: boolean }) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn('[settings] save failed', e);
    }
  }, []);

  const setHapticsEnabled = useCallback(
    async (value: boolean) => {
      setHapticsEnabledState(value); 
      await persist({ hapticsEnabled: value, soundEnabled });
    },
    [persist, soundEnabled]
  );

  const setSoundEnabled = useCallback(
    async (value: boolean) => {
      setSoundEnabledState(value);
      await persist({ hapticsEnabled, soundEnabled: value });
    },
    [persist, hapticsEnabled]
  );

  const value = useMemo(
    () => ({ hapticsEnabled, soundEnabled, setHapticsEnabled, setSoundEnabled }),
    [hapticsEnabled, soundEnabled, setHapticsEnabled, setSoundEnabled]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextType {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside SettingsProvider');
  return context;
}