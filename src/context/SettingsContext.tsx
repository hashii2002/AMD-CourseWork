import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'mindquest:settings';

type SettingsContextType = {
  hapticsEnabled: boolean;
  setHapticsEnabled: (value: boolean) => Promise<void>;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [hapticsEnabled, setHapticsEnabledState] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw || cancelled) return;

        const parsed = JSON.parse(raw);
        if (typeof parsed.hapticsEnabled === 'boolean') {
          setHapticsEnabledState(parsed.hapticsEnabled);
        }
      } catch (e) {
        console.warn('[settings] load failed', e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const setHapticsEnabled = useCallback(async (value: boolean) => {
    setHapticsEnabledState(value);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ hapticsEnabled: value }));
    } catch (e) {
      console.warn('[settings] save failed', e);
    }
  }, []);

  const value = useMemo(
    () => ({ hapticsEnabled, setHapticsEnabled }),
    [hapticsEnabled, setHapticsEnabled]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextType {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside SettingsProvider');
  return context;
}