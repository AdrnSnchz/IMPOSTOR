import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>IMPOSTOR</Text>
      <View style={styles.divider} />
      <Text style={styles.questionMark}>?</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4db8ff',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 4,
  },
  divider: {
    width: 120,
    height: 3,
    backgroundColor: '#2ecc71',
    borderRadius: 2,
    marginBottom: 24,
  },
  questionMark: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#4db8ff',
    textAlign: 'center',
  },
});

export default SplashScreen;
