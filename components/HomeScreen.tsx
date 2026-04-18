import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

interface HomeScreenProps {
  onSelectMode: (mode: 'impostor' | 'quienSoy') => void;
}

export default function HomeScreen({ onSelectMode }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>IMPOSTOR</Text>
        <View style={styles.divider} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity 
          style={styles.categoryCard}
          onPress={() => onSelectMode('impostor')}
        >
          <Text style={styles.categoryName}> Modo Impostor</Text>
          <Text style={styles.categoryDescription}>Encuentra al impostor entre los jugadores</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.categoryCard}
          onPress={() => onSelectMode('quienSoy')}
        >
          <Text style={styles.categoryName}> ¿Quién Soy?</Text>
          <Text style={styles.categoryDescription}>Adivina el personaje que te toca</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4db8ff',
    letterSpacing: 4,
    marginBottom: 16,
  },
  divider: {
    width: 120,
    height: 3,
    backgroundColor: '#2ecc71',
    borderRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  categoryCard: {
    backgroundColor: '#1a2332',
    borderWidth: 1,
    borderColor: '#2a3f5f',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    marginBottom: 8,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: 14,
    color: '#8892a6',
    textAlign: 'center',
  },
});
