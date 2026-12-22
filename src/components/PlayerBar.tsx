import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface PlayerBarProps {
  strength: number;
  stamina: number;
  maxStamina: number;
}

export default function PlayerBar({ strength, stamina, maxStamina }: PlayerBarProps) {
  return (
    <View style={styles.bar}>
      <Text style={styles.text}>
        Hero — Strength: {strength} | Stamina: {stamina} / {maxStamina}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: '100%',
    backgroundColor: '#1b2631',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  text: { color: '#aed6f1', fontSize: 15, fontWeight: '600' },
});