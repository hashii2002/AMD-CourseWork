import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';

export type SoundName =
  | 'flip' | 'match' | 'mismatch' | 'win' | 'lose' | 'correct' | 'wrong' | 'timeout';

const SOURCES: Record<SoundName, number> = {
  flip: require('../../assets/sounds/flip.wav'),
  match: require('../../assets/sounds/match.wav'),
  mismatch: require('../../assets/sounds/mismatch.wav'),
  win: require('../../assets/sounds/win.wav'),
  lose: require('../../assets/sounds/lose.wav'),
  correct: require('../../assets/sounds/correct.wav'),
  wrong: require('../../assets/sounds/wrong.wav'),
  timeout: require('../../assets/sounds/timeout.wav'),
};

const VOLUME = 0.8;

const players = new Map<SoundName, AudioPlayer>();
let audioModeReady = false;

export async function playSound(name: SoundName): Promise<void> {
  try {
    if (!audioModeReady) {
      audioModeReady = true;
      await setAudioModeAsync({ playsInSilentMode: true });
    }

    let player = players.get(name);
    if (!player) {
      player = createAudioPlayer(SOURCES[name]);
      player.volume = VOLUME;
      players.set(name, player);
    }

    player.seekTo(0);
    player.play();
  } catch (e) {
    console.warn('[sound] failed', name, e);
  }
}