import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DuelState } from '../types/combat';

const STORAGE_KEY = '@duel_game_state_v1';

export function useGameStorage(
  state: DuelState,
  onHydrate: (saved: DuelState) => void
) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          onHydrate(JSON.parse(raw) as DuelState);
        }
      } catch (err) {
        console.error('Failed to load saved duel:', err);
      } finally {
        setIsLoaded(true);
      }
    })();
  }, [onHydrate]);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((err) =>
      console.error('Failed to save duel:', err)
    );
  }, [state, isLoaded]);

  return { isLoaded };
}