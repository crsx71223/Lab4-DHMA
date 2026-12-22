import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { GamePhase } from '../types/combat';

interface DuelControlsProps {
  round: number;
  phase: GamePhase;
  onStartRound: () => void;
  onNewDuel: () => void;
}

export default function DuelControls({
  round,
  phase,
  onStartRound,
  onNewDuel,
}: DuelControlsProps) {
  const isVictory = phase === 'VICTORY';
  const isDefeat = phase === 'DEFEAT';

  return (
    <View style={styles.wrapper}>
      {(isVictory || isDefeat) && (
        <Text style={[styles.banner, isVictory ? styles.victory : styles.defeat]}>
          {isVictory ? 'Victory!' : 'Defeat...'}
        </Text>
      )}
      {phase === 'IDLE' && (
        <Button title={`Start Round ${round}`} onPress={onStartRound} />
      )}
      <View style={styles.spacer} />
      <Button title="New Duel" color="#8d6e63" onPress={onNewDuel} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%', alignItems: 'center' },
  banner: { fontSize: 30, fontWeight: '900', marginBottom: 10 },
  victory: { color: '#66bb6a' },
  defeat: { color: '#ef5350' },
  spacer: { height: 8 },
});