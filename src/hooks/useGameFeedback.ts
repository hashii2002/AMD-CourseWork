import { useMemo } from 'react';
import { useSettings } from '../context/SettingsContext';
import { playHaptic } from '../utils/haptics';
import { SoundName, playSound } from '../utils/sounds';

/** One call = vibration + sound, each respecting its own switch in Profile. */
export function useGameFeedback() {
  const { hapticsEnabled, soundEnabled } = useSettings();

  return useMemo(() => {
    const fire = (haptic: Parameters<typeof playHaptic>[0], sound: SoundName) => {
      if (hapticsEnabled) void playHaptic(haptic);
      if (soundEnabled) void playSound(sound);
    };

    return {
      // Memory Match
      flip: () => fire('tap', 'flip'),
      match: () => fire('success', 'match'),
      mismatch: () => fire('warning', 'mismatch'),
      // Number Challenge
      correct: () => fire('success', 'correct'),
      wrong: () => fire('error', 'wrong'),
      timeout: () => fire('warning', 'timeout'),
      // Both games
      win: () => fire('success', 'win'),
      lose: () => fire('error', 'lose'),
    };
  }, [hapticsEnabled, soundEnabled]);
}