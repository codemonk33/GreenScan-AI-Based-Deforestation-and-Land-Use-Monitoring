/**
 * FieldDetailsScreen – Screen 2 from AgriTech Mockup
 * Connected to Backend API (SatelliteEngine & WeatherAdvisory endpoints).
 */
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MetricBadge } from '../components/MetricBadge';
import { CULTIVATED_FIELDS } from '../data/mockAgriData';
import { ApiClient } from '../services/apiClient';
import { Colors, HealthStatusColors } from '../theme/colors';
import { CultivatedField } from '../types/agri';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'FieldDetails'>;

export const FieldDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const fieldId = route?.params?.fieldId || 'field-a1';
  const [field, setField] = useState<CultivatedField>(
    CULTIVATED_FIELDS.find(f => f.id === fieldId) || CULTIVATED_FIELDS[0]
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [activeLayer, setActiveLayer] = useState<'NDVI' | 'NDWI' | 'RGB'>('NDVI');
  const [satelliteData, setSatelliteData] = useState<any>(null);

  useEffect(() => {
    async function loadFieldData() {
      try {
        const [fieldRes, satRes] = await Promise.all([
          ApiClient.getFieldById(fieldId),
          ApiClient.getSatelliteIndices(fieldId),
        ]);
        if (fieldRes) { setField(fieldRes); }
        if (satRes) { setSatelliteData(satRes); }
      } catch (e) {
        console.warn('FieldDetails load error:', e);
      } finally {
        setLoading(false);
      }
    }
    loadFieldData();
  }, [fieldId]);

  return (
    <View style={styles.container}>
      {/* ── Background: Lush Aerial Agricultural Landscape ── */}
      <View style={styles.aerialBackground}>
        <View style={styles.fieldTextureOverlay} />
        <View style={styles.contourLines} />
      </View>

      {/* ── Top Bar: Back, Title, Menu ── */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity
          style={styles.circleNavBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Go back"
        >
          <Text style={styles.navBtnIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.screenTitle}>Field Details</Text>

        <TouchableOpacity
          style={styles.circleNavBtn}
          onPress={() => {
            Alert.alert(
              `Field Options: ${field.name}`,
              `Crop: ${field.cropType}\nHealth Score: ${field.healthScore}%\nSoil Moisture: ${field.soilMoisture}%\nPest Risk: ${field.pestRisk}%`,
              [
                {
                  text: '📤 Share Health Report',
                  onPress: () => {
                    Share.share({
                      message: `🌾 GreenScan AI Report for ${field.name} (${field.cropType})\n• Crop Health: ${field.healthScore}%\n• Soil Moisture: ${field.soilMoisture}%\n• Status: ${field.statusLabel}\n• Satellite Sync: ${field.satelliteLastUpdated}`,
                    });
                  },
                },
                {
                  text: '🧪 Soil Recommendations',
                  onPress: () => navigation.navigate('SoilAdvisor'),
                },
                {
                  text: '🗺️ Satellite Map View',
                  onPress: () => navigation.navigate('AgriMonitor'),
                },
                { text: 'Cancel', style: 'cancel' },
              ],
            );
          }}
          accessibilityLabel="Options Menu"
        >
          <Text style={styles.navBtnIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* ── Satellite Mission Pill Tag ── */}
      <View style={styles.missionTagRow}>
        <View style={styles.missionBadge}>
          <Text style={styles.missionDot}>🛰️</Text>
          <Text style={styles.missionText}>
            {satelliteData ? `${satelliteData.mission} • Live Sync` : field.satelliteLastUpdated}
          </Text>
        </View>

        {/* Spectral Index Switcher */}
        <View style={styles.indexSwitcher}>
          {(['NDVI', 'NDWI', 'RGB'] as const).map(layer => (
            <TouchableOpacity
              key={layer}
              style={[styles.switcherTab, activeLayer === layer && styles.activeSwitcherTab]}
              onPress={() => setActiveLayer(layer)}
            >
              <Text style={[styles.switcherText, activeLayer === layer && styles.activeSwitcherText]}>
                {layer}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ── Bottom Glass Analytics Hub ── */}
      <View style={[styles.glassSheet, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.dragHandle} />

        {loading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetScroll}>
            {/* Header Info */}
            <View style={styles.fieldTitleRow}>
              <View>
                <Text style={styles.sheetFieldName}>{field.name}</Text>
                <Text style={styles.sheetFieldSub}>{field.cropType} • {field.areaAcres} Acres</Text>
              </View>
              <View style={styles.statusPill}>
              <View style={[styles.statusDot, { backgroundColor: HealthStatusColors[field.healthStatus] }]} />
                <Text style={styles.statusPillText}>{field.statusLabel}</Text>
              </View>
            </View>

            {/* 4 KPIs Matrix (Matching Screen 2 in Mockup) */}
            <View style={styles.metricGrid}>
              <View style={styles.metricRow}>
                <MetricBadge
                  icon="🌱"
                  label="Crop Health"
                  value={field.healthScore}
                  unit="%"
                  style={styles.metricHalf}
                  highlightColor={Colors.optimal}
                />
                <MetricBadge
                  icon="🧪"
                  label="Soil Quality"
                  value={field.soilQuality}
                  unit="%"
                  style={styles.metricHalf}
                />
              </View>

              <View style={styles.metricRow}>
                <MetricBadge
                  icon="💧"
                  label="Soil Moisture"
                  value={field.soilMoisture}
                  unit="%"
                  style={styles.metricHalf}
                />
                <MetricBadge
                  icon="🪲"
                  label="Pest Risk"
                  value={field.pestRisk}
                  unit="%"
                  style={styles.metricHalf}
                  highlightColor={field.pestRisk > 20 ? Colors.warning : undefined}
                />
              </View>
            </View>

            {/* ── Health Trend Section ── */}
            <Text style={styles.sectionHeading}>Health Trend</Text>

            {field.subSectors && field.subSectors.length > 0 ? (
              field.subSectors.map(sector => (
                <View key={sector.id} style={styles.trendCard}>
                  <View style={styles.trendThumb}>
                    <Text style={styles.trendThumbEmoji}>🌾</Text>
                  </View>
                  <View style={styles.trendInfo}>
                    <Text style={styles.trendTitle}>{sector.name}</Text>
                    <Text style={styles.trendSubtitle}>📍 {sector.location}</Text>
                  </View>
                  <View style={styles.trendScoreBadge}>
                    <Text style={styles.trendScoreText}>{sector.healthScore}%</Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.trendCard}>
                <View style={styles.trendThumb}>
                  <Text style={styles.trendThumbEmoji}>🌷</Text>
                </View>
                <View style={styles.trendInfo}>
                  <Text style={styles.trendTitle}>Spring Tulip Fields</Text>
                  <Text style={styles.trendSubtitle}>📍 Sector 05, North Farm</Text>
                </View>
                <View style={styles.trendScoreBadge}>
                  <Text style={styles.trendScoreText}>94%</Text>
                </View>
              </View>
            )}

            {/* Action to Full Map */}
            <TouchableOpacity
              style={styles.exploreMapBtn}
              onPress={() => navigation.navigate('AgriMonitor')}
            >
              <Text style={styles.exploreMapText}>Open in AgriMonitor Satellite 🗺️</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1F14',
  },
  aerialBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#1E4D2B',
  },
  fieldTextureOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#2D6A4F',
    opacity: 0.85,
  },
  contourLines: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  loader: {
    marginVertical: 40,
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
    fontWeight: '700',
  },

  // Mission Tag
  missionTagRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
  },
  missionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 31, 20, 0.82)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 6,
  },
  missionDot: {
    fontSize: 12,
  },
  missionText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  indexSwitcher: {
    flexDirection: 'row',
    backgroundColor: 'rgba(10, 31, 20, 0.82)',
    borderRadius: 16,
    padding: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  switcherTab: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  activeSwitcherTab: {
    backgroundColor: Colors.primary,
  },
  switcherText: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  activeSwitcherText: {
    color: '#0A1F14',
  },

  // Bottom Glass Sheet
  glassSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(15, 36, 23, 0.92)',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    paddingTop: 12,
    paddingHorizontal: 20,
    maxHeight: '68%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 20,
  },
  dragHandle: {
    width: 48,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetScroll: {
    paddingBottom: 24,
  },
  fieldTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetFieldName: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  sheetFieldSub: {
    color: Colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusPillText: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },

  // Matrix
  metricGrid: {
    gap: 12,
    marginBottom: 24,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricHalf: {
    flex: 1,
  },

  // Trend Section
  sectionHeading: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  trendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    marginBottom: 12,
  },
  trendThumb: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#355E3B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trendThumbEmoji: {
    fontSize: 22,
  },
  trendInfo: {
    flex: 1,
  },
  trendTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  trendSubtitle: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  trendScoreBadge: {
    backgroundColor: 'rgba(46, 204, 113, 0.25)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  trendScoreText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  exploreMapBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  exploreMapText: {
    color: '#0A1F14',
    fontSize: 14,
    fontWeight: '800',
  },
});
