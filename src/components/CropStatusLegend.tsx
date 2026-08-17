/**
 * CropStatusLegend – Glass Card displaying Crop Health Status colors
 * Optimal (Green) | Warning (Yellow) | Critical (Red)
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme/colors';

export const CropStatusLegend: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CROP STATUS</Text>
      <View style={styles.item}>
        <View style={[styles.dot, { backgroundColor: Colors.optimal }]} />
        <Text style={styles.label}>Optimal</Text>
      </View>
      <View style={styles.item}>
        <View style={[styles.dot, { backgroundColor: Colors.warning }]} />
        <Text style={styles.label}>Warning</Text>
      </View>
      <View style={styles.item}>
        <View style={[styles.dot, { backgroundColor: Colors.critical }]} />
        <Text style={styles.label}>Critical</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(20, 42, 28, 0.78)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
    alignSelf: 'flex-start',
  },
  title: {
    color: Colors.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    marginRight: 8,
  },
  label: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
});
