import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

const TURN_DURATION_MS = 1800;

export function useMonsterTimer(isMonsterTurn: boolean, onComplete: () => void) {
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const remainingRef = useRef<number>(TURN_DURATION_MS);
  const appStateRef = useRef<string>(AppState.currentState ?? 'active');
  const isTurnRef = useRef(isMonsterTurn);
  const onCompleteRef = useRef(onComplete);

  isTurnRef.current = isMonsterTurn;
  onCompleteRef.current = onComplete;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    setIsPaused(false);
    startTimeRef.current = Date.now();

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      remainingRef.current = TURN_DURATION_MS;
      onCompleteRef.current();
    }, remainingRef.current);
  }, [clearTimer]);

  useEffect(() => {
    if (isMonsterTurn) {
      if (appStateRef.current === 'active') {
        startTimer();
      } else {
        setIsPaused(true);
      }
    } else {
      clearTimer();
      remainingRef.current = TURN_DURATION_MS;
      setIsPaused(false);
    }

    return clearTimer;
  }, [isMonsterTurn, startTimer, clearTimer]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      const prevState = appStateRef.current;
      appStateRef.current = nextState;

      if (!isTurnRef.current) return;

      if (prevState === 'active' && nextState !== 'active') {
        clearTimer();
        if (startTimeRef.current) {
          const elapsed = Date.now() - startTimeRef.current;
          remainingRef.current = Math.max(400, remainingRef.current - elapsed);
        }
        setIsPaused(true);
      } else if (prevState !== 'active' && nextState === 'active') {
        startTimer();
      }
    });

    return () => sub.remove();
  }, [clearTimer, startTimer]);

  return { isPaused };
}