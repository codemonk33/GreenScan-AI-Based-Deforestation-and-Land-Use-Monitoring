/**
 * ProduceItem – Pill Selector for Farm Produce
 * Displays produce emoji with name underneath.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../theme/colors';

interface Props {
  name: string;
  emoji: string;
  isSelected?: boolean;
  onPress: () => void;
}

export const ProduceItem: React.FC<Props> = ({ name, emoji, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.wrapper}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`Select ${name}`}
    >
      <View style={[styles.circle, isSelected && styles.selectedCircle]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={[styles.name, isSelected && styles.selectedName]} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginRight: 16,
    width: 60,
  },
  circle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedCircle: {
    backgroundColor: 'rgba(46, 204, 113, 0.28)',
    borderColor: Colors.primary,
    borderWidth: 1.5,
  },
  emoji: {
    fontSize: 24,
  },
  name: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  selectedName: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
