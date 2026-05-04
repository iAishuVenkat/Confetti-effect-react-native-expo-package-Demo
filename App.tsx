import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ConfettiCannon } from 'confetti-cannon-burst-rn-expo';

export default function App() {
  const [burstKey, setBurstKey] = useState(0);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Confetti Cannon</Text>
      <Text style={styles.pkg}>confetti-cannon-burst-rn-expo</Text>

      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => setBurstKey((k) => k + 1)}
      >
        <Text style={styles.buttonText}>🎊  Celebrate!</Text>
      </TouchableOpacity>

      <ConfettiCannon
        burstKey={burstKey}
        count={120}
        colors={['#FF3B30', '#FF9500', '#34C759', '#007AFF', '#AF52DE', '#FFD60A', '#FF2D55', '#5AC8FA']}
        shapes={['rect', 'circle', 'triangle']}
        minSize={5}
        maxSize={10}
        minRiseDuration={400}
        maxRiseDuration={700}
        minFallDuration={900}
        maxFallDuration={1400}
        maxDelay={180}
        fadeDuration={400}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d1a',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  emoji: {
    fontSize: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
  },
  pkg: {
    fontSize: 12,
    color: '#6666aa',
    fontFamily: 'monospace',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#7c6fff',
    paddingHorizontal: 48,
    paddingVertical: 18,
    borderRadius: 50,
    elevation: 10,
    shadowColor: '#7c6fff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
  },
});
