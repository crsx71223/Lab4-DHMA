import { useCallback, useRef, useState } from 'react';
import { DamageEvent, DuelState, Move } from '../types/combat';
import {
  MOVE_LABELS,
  calculateDamage,
  createFreshDuelState,
  getRandomMove,
  resolveExchange,
} from '../utils/combat';
import { useGameStorage } from './useGameStorage';
import { useMonsterTimer } from './useMonsterTimer';
import { useSoundEffects } from './useSoundEffects';

export function useDuelGame() {
  const [state, setState] = useState<DuelState>(createFreshDuelState);
  const [damageEvent, setDamageEvent] = useState<DamageEvent | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const { play } = useSoundEffects();

  const handleHydrate = useCallback((saved: DuelState) => {
    setState(saved);
  }, []);

  const { isLoaded } = useGameStorage(state, handleHydrate);

  const resolveMonsterTurn = useCallback(() => {
    const current = stateRef.current;
    if (!current.playerMove) return;

    const enemyMove = getRandomMove();
    const outcome = resolveExchange(current.playerMove, enemyMove);

    if (outcome === 'draw') {
      play('clash');
      setState((prev) => ({
        ...prev,
        phase: 'PLAYER_TURN',
        enemyMove,
        playerMove: null,
        statusMessage: `Clash! Both used ${enemyMove}. Perform another gesture for Round ${prev.round}.`,
      }));
      return;
    }

    if (outcome === 'player') {
      const damage = calculateDamage(current.playerStrength);
      play('hit');
      setState((prev) => ({
        ...prev,
        enemyMove,
        statusMessage: `Your ${prev.playerMove} beat ${prev.enemy.name}'s ${enemyMove} for ${damage} dmg!`,
      }));
      setDamageEvent({ id: Date.now(), amount: damage });
      return;
    }

    const damage = calculateDamage(current.enemy.strength);
    const isDefeated = damage >= current.playerStamina;
    const nextStamina = Math.max(0, current.playerStamina - damage);

    play(isDefeated ? 'defeat' : 'hit');
    setState((prev) => ({
      ...prev,
      enemyMove,
      playerMove: null,
      playerStamina: nextStamina,
      round: isDefeated ? prev.round : prev.round + 1,
      phase: isDefeated ? 'DEFEAT' : 'IDLE',
      statusMessage: isDefeated
        ? `${prev.enemy.name}'s ${enemyMove} dealt ${damage} fatal damage!`
        : `${prev.enemy.name}'s ${enemyMove} dealt ${damage} dmg! Press "Start Round" to continue.`,
    }));
  }, [play]);

  const { isPaused: isMonsterPaused } = useMonsterTimer(
    isLoaded && state.phase === 'MONSTER_TURN',
    resolveMonsterTurn
  );

  const handleEnemyStaminaChange = useCallback(
    (nextEnemyStamina: number, isEnemyDefeated: boolean) => {
      if (isEnemyDefeated) play('victory');

      setState((prev) => ({
        ...prev,
        enemyStamina: nextEnemyStamina,
        playerMove: null,
        round: isEnemyDefeated ? prev.round : prev.round + 1,
        phase: isEnemyDefeated ? 'VICTORY' : 'IDLE',
        statusMessage: isEnemyDefeated
          ? `You defeated the ${prev.enemy.name}!`
          : `${prev.statusMessage} Press "Start Round" for Round ${prev.round + 1}.`,
      }));
    },
    [play]
  );

  const startRound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      phase: 'PLAYER_TURN',
      playerMove: null,
      statusMessage: `Round ${prev.round}: Perform a gesture in the arena.`,
    }));
  }, []);

  const performMove = useCallback((move: Move) => {
    setState((prev) => {
      if (prev.phase !== 'PLAYER_TURN') return prev;
      return {
        ...prev,
        playerMove: move,
        phase: 'MONSTER_TURN',
        statusMessage: `You chose ${MOVE_LABELS[move]}. Waiting for ${prev.enemy.name}...`,
      };
    });
  }, []);

  const startNewDuel = useCallback(() => {
    setDamageEvent(null);
    setState(createFreshDuelState());
  }, []);

  return {
    state,
    isLoaded,
    damageEvent,
    isMonsterPaused,
    startRound,
    performMove,
    startNewDuel,
    handleEnemyStaminaChange,
  };
}