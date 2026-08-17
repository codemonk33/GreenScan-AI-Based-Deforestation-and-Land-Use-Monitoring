/**
 * ProfileScreen – GreenScan AI Farmer Profile & Farm Management Center
 * Displays farmer avatar, personal details, total land stats, subscription tier,
 * farm parcels summary, security/settings options, and sign-out action.
 */
import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNavBar, TabType } from '../components/BottomNavBar';
import { GlassCard } from '../components/GlassCard';
import { GradientBackground } from '../components/GradientBackground';
import { useAuth } from '../context/AuthContext';
import { ApiClient } from '../services/apiClient';
import { Colors } from '../theme/colors';
import { CultivatedField } from '../types/agri';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { farmer, token, logout } = useAuth();
  const [fields, setFields] = useState<CultivatedField[]>([]);
  const [profileExtra, setProfileExtra] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      if (token) {
        const pRes = await ApiClient.getProfile(token);
        if (pRes?.data) { setProfileExtra(pRes.data); }
      }
      const fRes = await ApiClient.getFields();
      if (fRes) { setFields(fRes); }
    }
    loadData();
  }, [token]);

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of GreenScan AI?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.replace('Login');
          },
        },
      ],
    );
  };

  const handleTabPress = (tab: TabType) => {
    if (tab === 'home') { navigation.navigate('Dashboard'); }
    else if (tab === 'map') { navigation.navigate('AgriMonitor'); }
    else if (tab === 'crops') { navigation.navigate('SoilAdvisor'); }
  };

  const displayName = farmer?.name || profileExtra?.name || 'John Farmer';
  const displayEmail = farmer?.email || profileExtra?.email || 'farmer@greenscanai.com';
  const displayFarm = farmer?.farmName || profileExtra?.farmName || 'Central Agro Valley';
  const totalAcres = fields.reduce((acc, f) => acc + (f.areaAcres || 0), 0) || farmer?.totalAcres || 167.4;
  const fieldsCount = fields.length || farmer?.totalFieldsCount || 3;

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, styles.scrollContentPadded]}
        >
          {/* ── Top Header ── */}
          <View style={styles.topHeader}>
            <View>
              <Text style={styles.headerSubtitle}>ACCOUNT & SETTINGS</Text>
              <Text style={styles.headerTitle}>Farmer Profile</Text>
            </View>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>🌱 PRO</Text>
            </View>
          </View>

          {/* ── Profile Hero Card ── */}
          <GlassCard style={styles.profileHeroCard}>
            <View style={styles.avatarRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarEmoji}>{farmer?.avatarEmoji || '🧑‍🌾'}</Text>
                <View style={styles.onlineBadge} />
              </View>
              <View style={styles.heroTextCol}>
                <Text style={styles.profileName}>{displayName}</Text>
                <Text style={styles.profileFarm}>🚜 {displayFarm}</Text>
                <Text style={styles.profileEmail}>📧 {displayEmail}</Text>
              </View>
            </View>

            <View style={styles.heroDivider} />

            {/* Quick Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{fieldsCount}</Text>
                <Text style={styles.statLabel}>Cultivated Fields</Text>
              </View>
              <View style={styles.statSeparator} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{totalAcres.toFixed(1)}</Text>
                <Text style={styles.statLabel}>Total Acres</Text>
              </View>
              <View style={styles.statSeparator} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>100%</Text>
                <Text style={styles.statLabel}>Satellite Synced</Text>
              </View>
            </View>
          </GlassCard>

          {/* ── Precision Agriculture Subscription ── */}
          <GlassCard style={styles.planCard}>
            <View style={styles.planHeader}>
              <View>
                <Text style={styles.planBadge}>PRECISION TIER</Text>
                <Text style={styles.planTitle}>GreenScan Sentinel Enterprise</Text>
              </View>
              <Text style={styles.planIcon}>🛰️</Text>
            </View>
            <Text style={styles.planDesc}>
              Daily multispectral Sentinel-2 & Landsat-9 10m NDVI scans, AI soil advisor, and auto-irrigation alerts.
            </Text>
            <View style={styles.syncStatusRow}>
              <View style={styles.syncDot} />
              <Text style={styles.syncText}>Connected to Copernicus & OpenMeteo APIs</Text>
            </View>
          </GlassCard>

          {/* ── Registered Field Parcels ── */}
          <Text style={styles.sectionHeading}>My Agricultural Parcels</Text>
          {fields.map(f => (
            <TouchableOpacity
              key={f.id}
              style={styles.fieldItemTouchable}
              onPress={() => navigation.navigate('FieldDetails', { fieldId: f.id })}
              activeOpacity={0.7}
            >
              <GlassCard style={styles.fieldCard}>
                <View style={styles.fieldCardRow}>
                  <View style={styles.fieldEmojiBadge}>
                    <Text style={styles.fieldEmoji}>{f.cropEmoji || '🌾'}</Text>
                  </View>
                  <View style={styles.fieldInfo}>
                    <Text style={styles.fieldName}>{f.name}</Text>
                    <Text style={styles.fieldMeta}>{f.cropType} • {f.areaAcres} Acres</Text>
                  </View>
                  <View style={styles.fieldHealthBadge}>
                    <Text style={styles.fieldHealthText}>{f.healthScore}%</Text>
                    <Text style={styles.fieldHealthLabel}>Health</Text>
                  </View>
                </View>
              </GlassCard>
            </TouchableOpacity>
          ))}

          {/* ── App & Security Settings ── */}
          <Text style={styles.sectionHeading}>Settings & Preferences</Text>
          <GlassCard style={styles.settingsCard}>
            <TouchableOpacity
              style={styles.settingRow}
              activeOpacity={0.7}
              onPress={() => {
                Alert.alert(
                  '🛰️ Satellite Refresh Frequency',
                  'Sentinel-2 constellation revisits every 5 days.\nLandsat-9 revisits every 8 days.\nNASA GIBS provides daily thermal/weather composite.',
                  [{ text: 'OK' }],
                );
              }}
            >
              <Text style={styles.settingIcon}>📡</Text>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Satellite Refresh Frequency</Text>
                <Text style={styles.settingSub}>Every 5 days (Sentinel-2 Orbit)</Text>
              </View>
              <Text style={styles.settingChevron}>›</Text>
            </TouchableOpacity>

            <View style={styles.settingDivider} />

            <TouchableOpacity
              style={styles.settingRow}
              activeOpacity={0.7}
              onPress={() => {
                Alert.alert(
                  '🔔 Notification Preferences',
                  '• Urgent Dehydration Alerts: ENABLED\n• Pest Infestation Detection: ENABLED\n• NDVI Anomalies: ENABLED',
                  [{ text: 'Update' }, { text: 'Done', style: 'cancel' }],
                );
              }}
            >
              <Text style={styles.settingIcon}>🔔</Text>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Irrigation & Pest Push Alerts</Text>
                <Text style={styles.settingSub}>Instant alerts for urgent risks</Text>
              </View>
              <Text style={styles.settingChevron}>›</Text>
            </TouchableOpacity>

            <View style={styles.settingDivider} />

            <TouchableOpacity
              style={styles.settingRow}
              activeOpacity={0.7}
              onPress={() => {
                Alert.alert(
                  '🧪 Measurement Units',
                  'Current Unit System: Metric (Celsius, Liters/Acre, mg/kg)\n\nSwitch to Imperial (Fahrenheit, Gallons, ppm)?',
                  [{ text: 'Keep Metric' }, { text: 'Switch to Imperial' }],
                );
              }}
            >
              <Text style={styles.settingIcon}>🧪</Text>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Soil Diagnostics Unit</Text>
                <Text style={styles.settingSub}>Metric (mg/kg, Celsius)</Text>
              </View>
              <Text style={styles.settingChevron}>›</Text>
            </TouchableOpacity>
          </GlassCard>

          {/* ── Sign Out CTA ── */}
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Sign Out"
          >
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Sign Out of GreenScan AI</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>GreenScan AI v1.0.0 (Build 2026) • Precision AgriTech</Text>
        </ScrollView>

        {/* Bottom Navigation */}
        <BottomNavBar activeTab="profile" onTabChange={handleTabPress} />
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  scrollContentPadded: { paddingBottom: 115 },

  // Header
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerSubtitle: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    marginTop: 2,
  },
  verifiedBadge: {
    backgroundColor: 'rgba(46, 204, 113, 0.22)',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  verifiedText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },

  // Hero Card
  profileHeroCard: {
    padding: 20,
    marginBottom: 16,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(46, 204, 113, 0.22)',
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarEmoji: { fontSize: 34 },
  onlineBadge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: Colors.bgDark,
    position: 'absolute',
    bottom: 2,
    right: 2,
  },
  heroTextCol: { flex: 1 },
  profileName: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 2,
  },
  profileFarm: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  profileEmail: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  heroDivider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: { alignItems: 'center' },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  statSeparator: {
    width: 1,
    height: 30,
    backgroundColor: Colors.divider,
  },

  // Subscription Plan Card
  planCard: {
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(46, 204, 113, 0.35)',
    backgroundColor: 'rgba(20, 42, 28, 0.85)',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  planBadge: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  planTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  planIcon: { fontSize: 24 },
  planDesc: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 12,
  },
  syncStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  syncDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  syncText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '600',
  },

  // Headings
  sectionHeading: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: 0.2,
  },

  // Field Cards
  fieldItemTouchable: { marginBottom: 10 },
  fieldCard: { padding: 14 },
  fieldCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fieldEmojiBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldEmoji: { fontSize: 22 },
  fieldInfo: { flex: 1 },
  fieldName: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  fieldMeta: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  fieldHealthBadge: {
    alignItems: 'flex-end',
  },
  fieldHealthText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  fieldHealthLabel: {
    color: Colors.textMuted,
    fontSize: 10,
    fontWeight: '600',
  },

  // Settings Card
  settingsCard: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  settingIcon: { fontSize: 20 },
  settingContent: { flex: 1 },
  settingLabel: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  settingSub: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  settingChevron: {
    color: Colors.textMuted,
    fontSize: 20,
    fontWeight: '400',
  },
  settingDivider: {
    height: 1,
    backgroundColor: Colors.divider,
  },

  // Logout Button
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(231, 111, 81, 0.16)',
    borderWidth: 1.5,
    borderColor: Colors.borderError,
    borderRadius: 16,
    height: 56,
    gap: 10,
    marginBottom: 16,
  },
  logoutIcon: { fontSize: 18 },
  logoutText: {
    color: Colors.error,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  versionText: {
    color: Colors.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 10,
  },
});
