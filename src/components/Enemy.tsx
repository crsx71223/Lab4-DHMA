import React, { useEffect, useRef, useState } from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { DamageEvent, Move } from '../types/combat';

const ENEMY_IMAGES: Record<Move, ImageSourcePropType> = {
  block: require('../../assets/images/block.jpg'),
  thrust: require('../../assets/images/push.jpg'),
  sweep: require('../../assets/images/swing.jpg'),
};

interface EnemyProps {
  name: string;
  strength: number;
  initialStamina: number;
  maxStamina: number;
  currentMove: Move;
  damageEvent: DamageEvent | null;
  isWaiting: boolean;
  onStaminaChange: (nextStamina: number, isDefeated: boolean) => void;
}

export default function Enemy({
  name,
  strength,
  initialStamina,
  maxStamina,
  currentMove,
  damageEvent,
  isWaiting,
  onStaminaChange,
}: EnemyProps) {
  const [stamina, setStamina] = useState<number>(initialStamina);
  const staminaRef = useRef<number>(initialStamina);
  const lastEventIdRef = useRef<number>(damageEvent?.id ?? 0);

  useEffect(() => {
    if (!damageEvent || damageEvent.id === lastEventIdRef.current) return;

    lastEventIdRef.current = damageEvent.id;
    const isDefeated = damageEvent.amount >= staminaRef.current;
    const nextStamina = Math.max(0, staminaRef.current - damageEvent.amount);

    staminaRef.current = nextStamina;
    setStamina(nextStamina);
    onStaminaChange(nextStamina, isDefeated);
  }, [damageEvent, onStaminaChange]);

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Image source={ENEMY_IMAGES[currentMove]} style={styles.image} resizeMode="cover" />
      <View style={styles.statsRow}>
        <Text style={styles.stat}>Strength: {strength}</Text>
        <Text style={styles.stat}>
          Stamina: {stamina} / {maxStamina}
        </Text>
      </View>
      {isWaiting && <Text style={styles.waiting}>Enemy is waiting...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#1e241e',
    borderRadius: 14,
    padding: 14,
    width: '100%',
    borderWidth: 1,
    borderColor: '#3a4a3a',
  },
  name: { fontSize: 22, fontWeight: 'bold', color: '#e8f5e9', marginBottom: 8 },
  image: { width: 200, height: 200, borderRadius: 12, marginBottom: 10 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  stat: { fontSize: 16, color: '#c8e6c9', fontWeight: '600' },
  waiting: { marginTop: 6, fontSize: 14, color: '#ffd54f', fontStyle: 'italic' },
});