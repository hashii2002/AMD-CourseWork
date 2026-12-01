import { useMemo } from 'react';
import { useSettings } from '../context/SettingsContext';
import { HapticKind, playHaptic } from '../utils/haptics';

export function useHaptics() {
  const { hapticsEnabled } = useSettings();

  return useMemo(() => {
    const play = (kind: HapticKind) => {
      if (hapticsEnabled) void playHaptic(kind);
    };

    return {
      tap: () => play('tap'),
      success: () => play('success'),
      warning: () => play('warning'),
      error: () => play('error'),
    };
  }, [hapticsEnabled]);
}