/**
 * SoilAdvisorScreen – Core Pillar 4 ("What to Grow" & Soil Health Intelligence)
 * Connected to Backend SoilEngine & CropRecommendation API.
 */
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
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
import { CULTIVATED_FIELDS, SOIL_CROP_RECOMMENDATIONS } from '../data/mockAgriData';
import { ApiClient } from '../services/apiClient';
import { SoilIntelligenceService } from '../services/soilIntelligenceService';
import { Colors } from '../theme/colors';
import { CultivatedField, SoilRecommendation } from '../types/agri';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'SoilAdvisor'>;

export const SoilAdvisorScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [fields, setFields] = useState<CultivatedField[]>(CULTIVATED_FIELDS);
  const [selectedField, setSelectedField] = useState<CultivatedField>(CULTIVATED_FIELDS[0]);
  const [recommendations, setRecommendations] = useState<SoilRecommendation[]>(SOIL_CROP_RECOMMENDATIONS);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<TabType>('crops');

  useEffect(() => {
    async function loadFields() {
      const data = await ApiClient.getFields();
      if (data && data.length > 0) {
        setFields(data);
        setSelectedField(data[0]);
      }
    }
    loadFields();
  }, []);

  useEffect(() => {
    async function loadRecommendations() {
      setLoading(true);
      try {
        const recs = await ApiClient.getSoilRecommendations(selectedField.id);
        if (recs && recs.length > 0) {
          setRecommendations(recs);
        } else {
          setRecommendations(SoilIntelligenceService.recommendCrops(selectedField.soil));
        }
      } catch (e) {
        console.warn('Load recs error:', e);
      } finally {
        setLoading(false);
      }
    }
    loadRecommendations();
  }, [selectedField]);

  const fertilityScore = SoilIntelligenceService.computeFertilityScore(selectedField.soil);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigation.navigate('Dashboard');
    } else if (tab === 'map') {
      navigation.navigate('AgriMonitor');
    } else if (tab === 'profile') {
      navigation.navigate('Profile');
    }
  };

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, styles.scrollPaddingBottom]}
        >
          {/* Top Header */}
          <View style={styles.topHeader}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              accessibilityLabel="Back"
            >
              <Text style={styles.backBtnText}>←</Text>
            </TouchableOpacity>
            <View>
              <Text style={styles.screenTitle}>Soil & Crop Advisor</Text>
              <Text style={styles.screenSub}>Land suitability & "What to Grow" AI</Text>
            </View>
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeEmoji}>🧪</Text>
            </View>
          </View>

          {/* Field Selector Dropdown / Pills */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.fieldSelector}>
            {fields.map(f => (
              <TouchableOpacity
                key={f.id}
                style={[
                  styles.fieldSelectorPill,
                  selectedField.id === f.id && styles.selectedFieldPill,
                ]}
                onPress={() => setSelectedField(f)}
              >
                <Text style={styles.pillEmoji}>{f.cropEmoji}</Text>
                <Text style={[
                  styles.pillText,
                  selectedField.id === f.id && styles.selectedPillText,
                ]}>
                  {f.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Soil Fertility Overview Card */}
          <GlassCard style={styles.fertilityCard}>
            <View style={styles.fertilityHeader}>
              <View>
                <Text style={styles.cardSectionTag}>SOIL FERTILITY SCORE</Text>
                <Text style={styles.fertilityScoreText}>{fertilityScore}%</Text>
                <Text style={styles.soilTypeText}>
                  Structure: <Text style={styles.boldWhite}>{selectedField.soil.soilType}</Text> • pH: <Text style={styles.boldWhite}>{selectedField.soil.phLevel}</Text>
                </Text>
              </View>
              <View style={styles.fertilityBadgeCircle}>
                <Text style={styles.badgeGradeText}>Grade A</Text>
              </View>
            </View>

            {/* N-P-K Gauges */}
            <View style={styles.npkRow}>
              <View style={styles.npkItem}>
                <Text style={styles.npkSymbol}>N</Text>
                <Text style={styles.npkName}>Nitrogen</Text>
                <Text style={styles.npkValue}>{selectedField.soil.nitrogen} mg/kg</Text>
              </View>
              <View style={styles.npkItem}>
                <Text style={styles.npkSymbol}>P</Text>
                <Text style={styles.npkName}>Phosphorus</Text>
                <Text style={styles.npkValue}>{selectedField.soil.phosphorus} mg/kg</Text>
              </View>
              <View style={styles.npkItem}>
                <Text style={styles.npkSymbol}>K</Text>
                <Text style={styles.npkName}>Potassium</Text>
                <Text style={styles.npkValue}>{selectedField.soil.potassium} mg/kg</Text>
              </View>
            </View>
          </GlassCard>

          {/* What to Grow Section */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>What to Grow (Ranked by AI)</Text>
            <Text style={styles.sectionSubTitle}>Soil Match %</Text>
          </View>

          {/* Recommendation List */}
          {loading ? (
            <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
          ) : (
            recommendations.map((rec, index) => (
              <GlassCard key={rec.cropId} style={styles.recCard}>
                <View style={styles.recTopRow}>
                  <View style={styles.recEmojiCircle}>
                    <Text style={styles.recEmoji}>{rec.emoji}</Text>
                  </View>
                  <View style={styles.recMainInfo}>
                    <View style={styles.recRankRow}>
                      <Text style={styles.recRankText}>#{index + 1} Best Match</Text>
                    </View>
                    <Text style={styles.recCropName}>{rec.cropName}</Text>
                  </View>
                  <View style={styles.matchBadge}>
                    <Text style={styles.matchScoreText}>{rec.suitabilityScore}%</Text>
                  </View>
                </View>

                <Text style={styles.matchReason}>{rec.matchReason}</Text>

                <View style={styles.recDivider} />

                <View style={styles.recFooterRow}>
                  <View style={styles.footerCol}>
                    <Text style={styles.footerLabel}>Est. Yield</Text>
                    <Text style={styles.footerVal}>{rec.estimatedYieldKgPerAcre.toLocaleString()} kg/Acre</Text>
                  </View>
                  <View style={styles.footerCol}>
                    <Text style={styles.footerLabel}>Watering</Text>
                    <Text style={styles.footerVal}>{rec.waterSchedule}</Text>
                  </View>
                </View>
              </GlassCard>
            ))
          )}
        </ScrollView>

        {/* Bottom Nav Bar */}
        <BottomNavBar activeTab={activeTab} onTabChange={handleTabChange} />
      </View>
    </GradientBackground>
  );
};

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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  backBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  screenTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  screenSub: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  headerBadge: {
    marginLeft: 'auto',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(46, 204, 113, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadgeEmoji: {
    fontSize: 20,
  },

  // Field selector
  fieldSelector: {
    marginBottom: 18,
  },
  fieldSelectorPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    gap: 6,
  },
  selectedFieldPill: {
    backgroundColor: 'rgba(46, 204, 113, 0.25)',
    borderColor: Colors.primary,
  },
  pillEmoji: {
    fontSize: 14,
  },
  pillText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  selectedPillText: {
    color: Colors.primary,
    fontWeight: '700',
  },

  // Fertility Card
  fertilityCard: {
    backgroundColor: 'rgba(20, 48, 30, 0.85)',
    borderColor: 'rgba(255, 255, 255, 0.22)',
    marginBottom: 24,
  },
  fertilityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardSectionTag: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  fertilityScoreText: {
    color: Colors.textPrimary,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 2,
  },
  soilTypeText: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  boldWhite: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  fertilityBadgeCircle: {
    backgroundColor: 'rgba(46, 204, 113, 0.22)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  badgeGradeText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },

  npkRow: {
    flexDirection: 'row',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.12)',
    paddingTop: 14,
  },
  npkItem: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 14,
    padding: 10,
    alignItems: 'center',
  },
  npkSymbol: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  npkName: {
    color: Colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  npkValue: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },

  // What to grow
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
  },
  sectionSubTitle: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },

  recCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 14,
  },
  recTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  recEmojiCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recEmoji: {
    fontSize: 22,
  },
  recMainInfo: {
    flex: 1,
  },
  recRankRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recRankText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  recCropName: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  matchBadge: {
    backgroundColor: 'rgba(46, 204, 113, 0.25)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  matchScoreText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  matchReason: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 12,
  },
  recDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 10,
  },
  recFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerCol: {
    flex: 1,
  },
  footerLabel: {
    color: Colors.textMuted,
    fontSize: 10,
  },
  footerVal: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});
