import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Directions, Gesture, GestureDetector } from 'react-native-gesture-handler';
import { GamePhase, Move } from '../types/combat';

interface CombatArenaProps {
  phase: GamePhase;
  enemyName: string;
  isMonsterPaused: boolean;
  onMove: (move: Move) => void;
}

export default function CombatArena({
  phase,
  enemyName,
  isMonsterPaused,
  onMove,
}: CombatArenaProps) {
  const enabled = phase === 'PLAYER_TURN';

  const thrust = Gesture.Fling()
    .direction(Directions.UP)
    .enabled(enabled)
    .runOnJS(true)
    .onEnd(() => onMove('thrust'));

  const sweep = Gesture.Fling()
    .direction(Directions.RIGHT)
    .enabled(enabled)
    .runOnJS(true)
    .onEnd(() => onMove('sweep'));

  const block = Gesture.LongPress()
    .minDuration(450)
    .enabled(enabled)
    .runOnJS(true)
    .onStart(() => onMove('block'));

  const combined = Gesture.Race(thrust, sweep, block);

  const title = enabled
    ? 'Combat Arena (Active)'
    : phase === 'MONSTER_TURN'
    ? isMonsterPaused
      ? 'Paused in Background — Enemy Waiting'
      : `${enemyName}'s Turn...`
    : 'Press "Start Round" to Unlock Gestures';

  return (
    <GestureDetector gesture={combined}>
      <View style={[styles.arena, enabled ? styles.active : styles.inactive]}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.hint}>Swipe Up: Thrust (beats Sweep)</Text>
        <Text style={styles.hint}>Swipe Right: Sweeping Strike (beats Block)</Text>
        <Text style={styles.hint}>Long Press: Block (beats Thrust)</Text>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  arena: {
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  active: { borderColor: '#66bb6a', backgroundColor: '#1b2e1b' },
  inactive: { borderColor: '#455a64', backgroundColor: '#1c2327' },
  title: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  hint: { color: '#b0bec5', fontSize: 13, marginTop: 2 },
});