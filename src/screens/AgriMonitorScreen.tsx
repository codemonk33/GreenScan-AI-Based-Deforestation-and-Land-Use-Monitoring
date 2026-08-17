/**
 * AgriMonitorScreen – Screen 3 from AgriTech Mockup
 * Connected to Backend Field & Satellite APIs.
 */
import React, { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNavBar, TabType } from '../components/BottomNavBar';
import { CropStatusLegend } from '../components/CropStatusLegend';
import { CULTIVATED_FIELDS } from '../data/mockAgriData';
import { ApiClient } from '../services/apiClient';
import { Colors, HealthStatusColors } from '../theme/colors';
import { CultivatedField } from '../types/agri';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'AgriMonitor'>;

export const AgriMonitorScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [fields, setFields] = useState<CultivatedField[]>(CULTIVATED_FIELDS);
  const [selectedField, setSelectedField] = useState<CultivatedField>(
    CULTIVATED_FIELDS.find(f => f.id === 'north-field-alpha') || CULTIVATED_FIELDS[0]
  );
  const [activeTab, setActiveTab] = useState<TabType>('map');

  useEffect(() => {
    async function loadFields() {
      const data = await ApiClient.getFields();
      if (data && data.length > 0) {
        setFields(data);
        const alpha = data.find(f => f.id === 'north-field-alpha') || data[0];
        setSelectedField(alpha);
      }
    }
    loadFields();
  }, []);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigation.navigate('Dashboard');
    } else if (tab === 'crops') {
      navigation.navigate('SoilAdvisor');
    } else if (tab === 'profile') {
      navigation.navigate('Profile');
    }
  };

  return (
    <View style={styles.container}>
      {/* ── Simulated High-Resolution Satellite Top-Down Map View ── */}
      <View style={styles.mapCanvas}>
        <View style={styles.fieldParcel1} />
        <View style={styles.fieldParcel2} />
        <View style={styles.fieldParcel3} />
        <View style={styles.fieldParcel4} />

        {/* Node 1: North Field Alpha (Soybeans) */}
        <TouchableOpacity
          style={[
            styles.fieldNodePin,
            styles.pinPosAlpha,
            selectedField.id === 'north-field-alpha' && styles.selectedPinRing,
          ]}
          onPress={() => {
            const f = fields.find(item => item.id === 'north-field-alpha') || fields[0];
            setSelectedField(f);
          }}
          activeOpacity={0.8}
        >
          <View style={styles.pinCircle}>
            <Text style={styles.pinIcon}>🌱</Text>
          </View>
        </TouchableOpacity>

        {/* Node 2: Golden Harvest Field A1 (Wheat) */}
        <TouchableOpacity
          style={[
            styles.fieldNodePin,
            styles.pinPosA1,
            selectedField.id === 'field-a1' && styles.selectedPinRing,
          ]}
          onPress={() => {
            const f = fields.find(item => item.id === 'field-a1') || fields[0];
            setSelectedField(f);
          }}
          activeOpacity={0.8}
        >
          <View style={styles.pinCircle}>
            <Text style={styles.pinIcon}>🌾</Text>
          </View>
        </TouchableOpacity>

        {/* Node 3: Water Droplet / Irrigation Alert Node */}
        <TouchableOpacity
          style={[
            styles.fieldNodePin,
            styles.pinPosG2,
            selectedField.id === 'sunrise-rice-field-g2' && styles.selectedPinRing,
          ]}
          onPress={() => {
            const f = fields.find(item => item.id === 'sunrise-rice-field-g2') || fields[0];
            setSelectedField(f);
          }}
          activeOpacity={0.8}
        >
          <View style={[styles.pinCircle, styles.waterPinCircle]}>
            <Text style={styles.pinIcon}>💧</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ── Top Bar: Back, AgriMonitor, Layer Filter ── */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity
          style={styles.circleNavBtn}
          onPress={() => navigation.navigate('Dashboard')}
          accessibilityLabel="Back to Dashboard"
        >
          <Text style={styles.navBtnIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.screenTitle}>AgriMonitor</Text>

        <TouchableOpacity
          style={styles.circleNavBtn}
          onPress={() => {
            Alert.alert(
              '🛰️ Satellite Spectrum Layers',
              'Select multispectral satellite layer to overlay on active farm parcels:',
              [
                { text: '🌿 NDVI (Vegetation Vigor & Chlorophyll)', onPress: () => {} },
                { text: '💧 NDWI (Canopy Water Stress)', onPress: () => {} },
                { text: '🌾 RedEdge (Crop Nitrogen Density)', onPress: () => {} },
                { text: 'Cancel', style: 'cancel' },
              ],
            );
          }}
          accessibilityLabel="Filter layers"
        >
          <Text style={styles.navBtnIcon}>🎚️</Text>
        </TouchableOpacity>
      </View>

      {/* ── Crop Status Legend (Top-Left overlay matching mockup) ── */}
      <View style={styles.legendContainer}>
        <CropStatusLegend />
      </View>

      {/* ── Floating Active Field Card (Bottom overlay matching mockup) ── */}
      <View style={[styles.floatingCardContainer, { bottom: insets.bottom + 90 }]}>
        <View style={styles.activeFieldCard}>
          {/* Top Title & Status */}
          <View style={styles.cardHeaderRow}>
            <View>
              <Text style={styles.cardTitle}>{selectedField.name}</Text>
              <Text style={styles.cardSubtitle}>
                {selectedField.cropType} • {selectedField.areaAcres} Acres
              </Text>
            </View>

            <View style={styles.statusIndicatorRow}>
              <View style={[styles.statusDot, { backgroundColor: HealthStatusColors[selectedField.healthStatus] }]} />
              <Text style={styles.statusText}>
                {selectedField.healthStatus.charAt(0).toUpperCase() + selectedField.healthStatus.slice(1)}
              </Text>
            </View>
          </View>

          {/* 2 Metric Boxes: Soil Moisture & Temperature */}
          <View style={styles.metricRow}>
            <View style={styles.metricBox}>
              <View style={styles.metricLabelRow}>
                <Text style={styles.metricIcon}>💧</Text>
                <Text style={styles.metricLabel}>Soil Moisture</Text>
              </View>
              <Text style={styles.metricValue}>{selectedField.soilMoisture}%</Text>
            </View>

            <View style={styles.metricBox}>
              <View style={styles.metricLabelRow}>
                <Text style={styles.metricIcon}>🌡️</Text>
                <Text style={styles.metricLabel}>Temperature</Text>
              </View>
              <Text style={styles.metricValue}>{selectedField.temperatureC}°C</Text>
            </View>
          </View>

          {/* CTA: View Detailed Analytics -> */}
          <TouchableOpacity
            style={styles.analyticsButton}
            onPress={() => navigation.navigate('FieldDetails', { fieldId: selectedField.id })}
            activeOpacity={0.8}
          >
            <Text style={styles.analyticsButtonText}>View Detailed Analytics →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Floating Bottom Nav Bar */}
      <BottomNavBar
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1F14',
  },
  mapCanvas: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#3E5C3E',
  },
  fieldParcel1: {
    position: 'absolute',
    top: '10%',
    left: '5%',
    width: '45%',
    height: '35%',
    backgroundColor: '#2F663B',
    borderRadius: 24,
    transform: [{ rotate: '-8deg' }],
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  fieldParcel2: {
    position: 'absolute',
    top: '15%',
    right: '5%',
    width: '42%',
    height: '32%',
    backgroundColor: '#8B6538',
    borderRadius: 28,
    transform: [{ rotate: '12deg' }],
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  fieldParcel3: {
    position: 'absolute',
    top: '44%',
    left: '8%',
    width: '84%',
    height: '40%',
    backgroundColor: '#4A7C59',
    borderRadius: 36,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  fieldParcel4: {
    position: 'absolute',
    bottom: '-10%',
    left: '-5%',
    width: '110%',
    height: '30%',
    backgroundColor: '#6C804B',
    borderRadius: 40,
  },

  // Map Pin Markers
  fieldNodePin: {
    position: 'absolute',
    padding: 6,
    borderRadius: 24,
  },
  pinPosAlpha: {
    top: '38%',
    left: '48%',
  },
  pinPosA1: {
    top: '22%',
    left: '30%',
  },
  pinPosG2: {
    top: '48%',
    left: '72%',
  },
  selectedPinRing: {
    backgroundColor: 'rgba(46, 204, 113, 0.35)',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  pinCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(15, 36, 23, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  waterPinCircle: {
    backgroundColor: 'rgba(24, 76, 120, 0.9)',
    borderColor: '#48CAE4',
  },
  pinIcon: {
    fontSize: 18,
  },

  // Top Bar
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    zIndex: 10,
  },
  circleNavBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(20, 42, 28, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  navBtnIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  screenTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  // Legend
  legendContainer: {
    paddingHorizontal: 20,
    marginTop: 8,
  },

  // Floating Active Field Card (Exact layout from Screen 3)
  floatingCardContainer: {
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 20,
  },
  activeFieldCard: {
    backgroundColor: 'rgba(18, 38, 25, 0.90)',
    borderRadius: 26,
    padding: 18,
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 18,
    elevation: 12,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  cardSubtitle: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  statusIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  statusText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },

  // Metrics Row
  metricRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  metricBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  metricLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  metricIcon: {
    fontSize: 13,
  },
  metricLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '500',
  },
  metricValue: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },

  // Analytics Button
  analyticsButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 16,
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  analyticsButtonText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
});
