/**
 * DashboardScreen – Screen 1 from AgriTech Mockup
 * Connected directly to Backend REST API (ApiClient) with pull-to-refresh & live satellite data.
 */
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNavBar, TabType } from '../components/BottomNavBar';
import { GlassCard } from '../components/GlassCard';
import { GradientBackground } from '../components/GradientBackground';
import { ProduceItem } from '../components/ProduceItem';
import { useAuth } from '../context/AuthContext';
import { CULTIVATED_FIELDS, FARM_PRODUCES, USER_PROFILE } from '../data/mockAgriData';
import { ApiClient } from '../services/apiClient';
import { Colors } from '../theme/colors';
import { CultivatedField } from '../types/agri';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export const DashboardScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { farmer } = useAuth();
  const [fields, setFields] = useState<CultivatedField[]>(CULTIVATED_FIELDS);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedProduce, setSelectedProduce] = useState<string>('rice');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const loadData = async () => {
    try {
      const data = await ApiClient.getFields();
      if (data && data.length > 0) {
        setFields(data);
      }
    } catch (err) {
      console.warn('Dashboard load error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const filteredFields = fields.filter(field =>
    field.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    field.cropType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    if (tab === 'crops') {
      navigation.navigate('SoilAdvisor');
    } else if (tab === 'map') {
      navigation.navigate('AgriMonitor');
    } else if (tab === 'profile') {
      navigation.navigate('Profile');
    }
  };

  const activeQuickField = fields[0] || CULTIVATED_FIELDS[0];

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, styles.scrollPaddingBottom]}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primary}
            />
          }
        >
          {/* ── Top Header ── */}
          <View style={styles.headerRow}>
            <View style={styles.greetingContainer}>
              <View style={styles.brandIconSmall}>
                <Text style={styles.brandEmoji}>🔥</Text>
              </View>
              <View>
                <Text style={styles.greetingText}>Good Morning 👋</Text>
                <Text style={styles.farmerName}>{farmer?.name || USER_PROFILE.name}</Text>
              </View>
            </View>

            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.actionCircle}
                onPress={() => navigation.navigate('Profile')}
                accessibilityLabel="Notifications"
              >
                <Text style={styles.actionEmoji}>🔔</Text>
                {(farmer?.unreadNotifications ?? USER_PROFILE.unreadAlertsCount) > 0 && (
                  <View style={styles.unreadBadge} />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.avatarCircle}
                onPress={() => navigation.navigate('Profile')}
                accessibilityLabel="Profile"
              >
                <Text style={styles.avatarEmoji}>{farmer?.avatarEmoji || USER_PROFILE.avatarEmoji}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Search Bar ── */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search fields..."
              placeholderTextColor={Colors.textPlaceholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* ── Quick Weather & Field Condition Card ── */}
          <GlassCard style={styles.weatherCard}>
            <View style={styles.weatherTopRow}>
              <View style={styles.cropPill}>
                <Text style={styles.cropPillEmoji}>{activeQuickField.cropEmoji}</Text>
                <Text style={styles.cropPillText}>{activeQuickField.cropType}</Text>
                <Text style={styles.dropdownArrow}>⌄</Text>
              </View>
              <View style={styles.tempContainer}>
                <Text style={styles.temperature}>{activeQuickField.temperatureC}°C</Text>
                <Text style={styles.weatherSunIcon}>☀️</Text>
              </View>
            </View>

            {/* Sub-Metrics Glass Tiles */}
            <View style={styles.subMetricsRow}>
              <View style={styles.subMetricBox}>
                <Text style={styles.subMetricLabel}>Area</Text>
                <Text style={styles.subMetricValue}>{activeQuickField.areaAcres} Acre</Text>
              </View>
              <View style={styles.subMetricBox}>
                <Text style={styles.subMetricLabel}>Wind</Text>
                <Text style={styles.subMetricValue}>{activeQuickField.windSpeedKmh} km/h</Text>
              </View>
              <View style={styles.subMetricBox}>
                <Text style={styles.subMetricLabel}>Pressure</Text>
                <Text style={styles.subMetricValue}>{activeQuickField.pressureHpa} hpa</Text>
              </View>
            </View>
          </GlassCard>

          {/* ── Farm Produce Section ── */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Farm Produce</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.produceSlider}
          >
            {FARM_PRODUCES.map(produce => (
              <ProduceItem
                key={produce.id}
                name={produce.name}
                emoji={produce.emoji}
                isSelected={selectedProduce === produce.id}
                onPress={() => setSelectedProduce(produce.id)}
              />
            ))}
          </ScrollView>

          {/* ── Our Cultivated Area Section ── */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Our Cultivated Area</Text>
            <TouchableOpacity onPress={() => navigation.navigate('AgriMonitor')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
          ) : (
            filteredFields.map(field => (
              <FieldCard
                key={field.id}
                field={field}
                onPress={() => navigation.navigate('FieldDetails', { fieldId: field.id })}
              />
            ))
          )}
        </ScrollView>

        {/* Floating Bottom Nav */}
        <BottomNavBar
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </View>
    </GradientBackground>
  );
};

// ── Cultivated Field Card ──────────────────────────────────────────────────────
const FieldCard: React.FC<{ field: CultivatedField; onPress: () => void }> = ({
  field,
  onPress,
}) => {
  const isOptimal = field.healthStatus === 'optimal';
  const isWarning = field.healthStatus === 'warning';

  return (
    <TouchableOpacity
      style={fieldCardStyles.container}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={fieldCardStyles.infoRow}>
        <Text style={fieldCardStyles.fieldName}>{field.name}</Text>
      </View>
      <Text style={fieldCardStyles.locationCoords}>{field.locationName}</Text>

      {/* Field Image Box with Overlay Tags */}
      <View style={fieldCardStyles.imageBox}>
        <View style={fieldCardStyles.fieldVisualBg}>
          <View style={fieldCardStyles.gridOverlay} />
        </View>

        {/* Bottom Floating Stats inside Image */}
        <View style={fieldCardStyles.imageOverlayRow}>
          <View style={[
            fieldCardStyles.statusBadge,
            isOptimal ? fieldCardStyles.optimalBadge : isWarning ? fieldCardStyles.warningBadge : fieldCardStyles.criticalBadge,
          ]}>
            <Text style={fieldCardStyles.statusBadgeText}>{field.statusLabel}</Text>
          </View>

          <View style={fieldCardStyles.badgePill}>
            <Text style={fieldCardStyles.badgePillIcon}>🍃</Text>
            <Text style={fieldCardStyles.badgePillText}>{field.windSpeedKmh} km/h</Text>
          </View>

          <View style={fieldCardStyles.badgePill}>
            <Text style={fieldCardStyles.badgePillIcon}>📑</Text>
            <Text style={fieldCardStyles.badgePillText}>{field.activitiesCount} Activities</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const fieldCardStyles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 24,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldName: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  locationCoords: {
    color: Colors.textMuted,
    fontSize: 12,
    marginBottom: 12,
  },
  imageBox: {
    height: 140,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#1E3E26',
  },
  fieldVisualBg: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#264E36',
  },
  gridOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(46, 204, 113, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  imageOverlayRow: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  optimalBadge: {
    backgroundColor: 'rgba(46, 204, 113, 0.85)',
  },
  warningBadge: {
    backgroundColor: 'rgba(244, 162, 97, 0.85)',
  },
  criticalBadge: {
    backgroundColor: 'rgba(231, 111, 81, 0.85)',
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 31, 20, 0.75)',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  badgePillIcon: {
    fontSize: 11,
    marginRight: 4,
  },
  badgePillText: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontWeight: '600',
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  scrollPaddingBottom: {
    paddingBottom: 110,
  },
  loader: {
    marginVertical: 30,
  },
  // Header
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greetingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandIconSmall: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  brandEmoji: {
    fontSize: 18,
  },
  greetingText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  farmerName: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  actionCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    position: 'relative',
  },
  actionEmoji: {
    fontSize: 16,
  },
  unreadBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  avatarEmoji: {
    fontSize: 20,
  },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    marginBottom: 20,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
    opacity: 0.6,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    padding: 0,
  },

  // Weather Card
  weatherCard: {
    marginBottom: 24,
    backgroundColor: 'rgba(32, 60, 42, 0.68)',
    borderColor: 'rgba(255, 255, 255, 0.20)',
  },
  weatherTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cropPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    gap: 6,
  },
  cropPillEmoji: {
    fontSize: 14,
  },
  cropPillText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  dropdownArrow: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginLeft: 2,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  temperature: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
  },
  weatherSunIcon: {
    fontSize: 20,
  },
  subMetricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  subMetricBox: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  subMetricLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    marginBottom: 2,
  },
  subMetricValue: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },

  // Sections
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  viewAllText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  produceSlider: {
    paddingBottom: 22,
  },
});
