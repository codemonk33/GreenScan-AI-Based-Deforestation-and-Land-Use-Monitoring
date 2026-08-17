/**
 * BottomNavBar – Floating Frosted Glass Bottom Navigation Bar
 * Matching the exact floating pill design from the AgriTech mockup.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type TabType = 'home' | 'crops' | 'map' | 'profile';

interface Props {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<Props> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.container}>
      <View style={styles.glassBar}>
        {/* Home */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'home' && styles.activeTabCircle]}
          onPress={() => onTabChange('home')}
          activeOpacity={0.7}
          accessibilityLabel="Home Dashboard"
        >
          <Text style={[styles.icon, activeTab === 'home' && styles.activeIcon]}>🏠</Text>
        </TouchableOpacity>

        {/* Crops / Produce */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'crops' && styles.activeTabCircle]}
          onPress={() => onTabChange('crops')}
          activeOpacity={0.7}
          accessibilityLabel="Crop Catalog & Soil Advisor"
        >
          <Text style={[styles.icon, activeTab === 'crops' && styles.activeIcon]}>🪴</Text>
        </TouchableOpacity>

        {/* AgriMonitor / Satellite Map */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'map' && styles.activeTabCircle]}
          onPress={() => onTabChange('map')}
          activeOpacity={0.7}
          accessibilityLabel="Satellite Map & Analytics"
        >
          <Text style={[styles.icon, activeTab === 'map' && styles.activeIcon]}>📊</Text>
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'profile' && styles.activeTabCircle]}
          onPress={() => onTabChange('profile')}
          activeOpacity={0.7}
          accessibilityLabel="Farmer Profile"
        >
          <Text style={[styles.icon, activeTab === 'profile' && styles.activeIcon]}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 100,
  },
  glassBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(28, 48, 35, 0.88)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 36,
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
    width: '100%',
    maxWidth: 320,
  },
  tabButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabCircle: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  icon: {
    fontSize: 20,
    opacity: 0.75,
  },
  activeIcon: {
    opacity: 1,
    transform: [{ scale: 1.1 }],
  },
});
