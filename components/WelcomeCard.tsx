import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

interface WelcomeCardProps {
  title: string;
  description: string;
  onPress?: () => void;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({ 
  title, 
  description, 
  onPress 
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  cardContent: {
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4db8ff',
    marginBottom: 8,
    textAlign: 'center',
  },
  cardDescription: {
    fontSize: 14,
    color: '#8892a6',
    textAlign: 'center',
    lineHeight: 20,
  },
});