import { useCallback } from 'react';
import { useAudioPlayer } from 'expo-audio';

export type SoundKey = 'clash' | 'hit' | 'victory' | 'defeat';

export function useSoundEffects() {
  const clash = useAudioPlayer(require('../../assets/sounds/clash.mp3'));
  const hit = useAudioPlayer(require('../../assets/sounds/hit.mp3'));
  const victory = useAudioPlayer(require('../../assets/sounds/victory.mp3'));
  const defeat = useAudioPlayer(require('../../assets/sounds/defeat.mp3'));

  const play = useCallback(
    (key: SoundKey) => {
      const players = { clash, hit, victory, defeat };
      const player = players[key];
      try {
        player.seekTo(0);
        player.play();
      } catch (err) {
        console.warn('Sound playback skipped:', err);
      }
    },
    [clash, hit, victory, defeat]
  );

  return { play };
}