import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import CombatArena from './src/components/CombatArena';
import DuelControls from './src/components/DuelControls';
import Enemy from './src/components/Enemy';
import PlayerBar from './src/components/PlayerBar';
import { useDuelGame } from './src/hooks/useDuelGame';
import { PLAYER_BASE_STATS } from './src/utils/combat';

export default function App() {
  const {
    state,
    isLoaded,
    damageEvent,
    isMonsterPaused,
    startRound,
    performMove,
    startNewDuel,
    handleEnemyStaminaChange,
  } = useDuelGame();

  if (!isLoaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#81c784" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <Text style={styles.header}>Duel — Round {state.round}</Text>

          <Enemy
            key={state.duelId}
            name={state.enemy.name}
            strength={state.enemy.strength}
            initialStamina={state.enemyStamina}
            maxStamina={state.enemy.stamina}
            currentMove={state.enemyMove}
            damageEvent={damageEvent}
            isWaiting={state.phase === 'MONSTER_TURN' || isMonsterPaused}
            onStaminaChange={handleEnemyStaminaChange}
          />

          <PlayerBar
            strength={state.playerStrength}
            stamina={state.playerStamina}
            maxStamina={PLAYER_BASE_STATS.stamina}
          />

          <Text style={styles.log}>{state.statusMessage}</Text>

          <CombatArena
            phase={state.phase}
            enemyName={state.enemy.name}
            isMonsterPaused={isMonsterPaused}
            onMove={performMove}
          />

          <DuelControls
            round={state.round}
            phase={state.phase}
            onStartRound={startRound}
            onNewDuel={startNewDuel}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#121612' },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121612',
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  header: { fontSize: 22, fontWeight: 'bold', color: '#ffffff' },
  log: { color: '#e0e0e0', textAlign: 'center', fontSize: 14, minHeight: 38 },
});