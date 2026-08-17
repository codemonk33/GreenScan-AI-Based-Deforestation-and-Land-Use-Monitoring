/**
 * SignupScreen – GreenScanAI new user registration.
 *
 * Features:
 *  - Name, email, password, confirm-password fields
 *  - Real-time password strength meter
 *  - Terms of service checkbox
 *  - Animated entrance
 *  - Navigation back to Login
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthInput } from '../components/AuthInput';
import { GlassCard } from '../components/GlassCard';
import { GradientBackground } from '../components/GradientBackground';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors } from '../theme/colors';
import { RootStackParamList } from '../../App';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

// ── Password strength ─────────────────────────────────────────────────────────
const getPasswordStrength = (pw: string): { score: number; label: string; color: string } => {
  if (!pw) { return { score: 0, label: '', color: 'transparent' }; }
  let score = 0;
  if (pw.length >= 8) { score++; }
  if (/[A-Z]/.test(pw)) { score++; }
  if (/[0-9]/.test(pw)) { score++; }
  if (/[^A-Za-z0-9]/.test(pw)) { score++; }
  const map = [
    { score: 1, label: 'Weak', color: Colors.error },
    { score: 2, label: 'Fair', color: Colors.warning },
    { score: 3, label: 'Good', color: '#A8E063' },
    { score: 4, label: 'Strong', color: Colors.success },
  ];
  return map[score - 1] ?? { score, label: 'Weak', color: Colors.error };
};

// ── Validation ────────────────────────────────────────────────────────────────
const validate = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
  agreed: boolean,
) => {
  const errors: Record<string, string> = {};
  if (!name.trim()) { errors.name = 'Full name is required'; }
  if (!email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email';
  }
  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 8) {
    errors.password = 'Must be at least 8 characters';
  }
  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  if (!agreed) { errors.terms = 'You must accept the terms to continue'; }
  return errors;
};

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { signup } = useAuth();

  // Form state
  const [name, setName] = useState('');
  const [farmName, setFarmName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(password);

  // Entrance animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 55, friction: 10, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleSignup = async () => {
    Keyboard.dismiss();
    const validationErrors = validate(name, email, password, confirmPassword, agreed);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) { return; }

    setLoading(true);
    const result = await signup(name.trim(), email.trim().toLowerCase(), password, farmName.trim());
    setLoading(false);

    if (result.success) {
      navigation.replace('Dashboard');
    } else {
      setErrors({ api: result.message || 'Registration failed. Try again.' });
    }
  };

  const clearError = (key: string) =>
    setErrors(prev => { const next = { ...prev }; delete next[key]; return next; });

  return (
    <GradientBackground>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Back button ── */}
          <Animated.View style={{ opacity: fadeAnim }}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={styles.backIcon}>←</Text>
              <Text style={styles.backText}>Back to Login</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* ── Header ── */}
          <Animated.View
            style={[
              styles.header,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}
          >
            <View style={styles.logoRow}>
              <Text style={styles.logoEmoji}>🌱</Text>
              <Text style={styles.appName}>GreenScan AI</Text>
            </View>
            <Text style={styles.heading}>Create your account</Text>
            <Text style={styles.subheading}>Join thousands of plant enthusiasts</Text>
          </Animated.View>

          {/* ── Card ── */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <GlassCard style={styles.card}>
              <AuthInput
                label="Full Name"
                icon="👤"
                placeholder="Jane Doe"
                value={name}
                onChangeText={t => { setName(t); clearError('name'); }}
                autoComplete="name"
                error={errors.name}
              />
              <AuthInput
                label="Farm / Valley Name"
                icon="🚜"
                placeholder="e.g. Green Valley Farm"
                value={farmName}
                onChangeText={t => { setFarmName(t); clearError('farmName'); }}
                error={errors.farmName}
              />
              <AuthInput
                label="Email"
                icon="📧"
                placeholder="you@example.com"
                value={email}
                onChangeText={t => { setEmail(t); clearError('email'); }}
                keyboardType="email-address"
                autoComplete="email"
                error={errors.email}
              />
              <AuthInput
                label="Password"
                icon="🔒"
                placeholder="Create a strong password"
                value={password}
                onChangeText={t => { setPassword(t); clearError('password'); }}
                isPassword
                error={errors.password}
              />

              {/* Password strength meter */}
              {password.length > 0 && (
                <View style={styles.strengthContainer}>
                  <View style={styles.strengthBars}>
                    {[1, 2, 3, 4].map(i => (
                      <View
                        key={i}
                        style={[
                          styles.strengthBar,
                          {
                            backgroundColor:
                              i <= strength.score ? strength.color : Colors.borderDefault,
                          },
                        ]}
                      />
                    ))}
                  </View>
                  <Text style={[styles.strengthLabel, { color: strength.color }]}>
                    {strength.label}
                  </Text>
                </View>
              )}

              <AuthInput
                label="Confirm Password"
                icon="✅"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChangeText={t => { setConfirmPassword(t); clearError('confirmPassword'); }}
                isPassword
                error={errors.confirmPassword}
              />

              {/* Terms checkbox */}
              <TouchableOpacity
                style={styles.termsRow}
                onPress={() => { setAgreed(v => !v); clearError('terms'); }}
                accessibilityRole="checkbox"
                accessibilityLabel="Accept terms and conditions"
                accessibilityState={{ checked: agreed }}
              >
                <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                  {agreed && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text style={styles.termsLink}>Terms of Service</Text>
                  {' & '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>
              {errors.terms ? (
                <Text style={styles.termsError}>{errors.terms}</Text>
              ) : null}

              {errors.api ? (
                <View style={styles.apiErrorBanner}>
                  <Text style={styles.apiErrorText}>⚠️  {errors.api}</Text>
                </View>
              ) : null}

              <PrimaryButton
                title="Create Account"
                onPress={handleSignup}
                loading={loading}
                style={styles.cta}
              />
            </GlassCard>

            {/* Login link */}
            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                accessibilityRole="button"
                accessibilityLabel="Go to Login"
              >
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  // Back
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  backIcon: {
    color: Colors.primary,
    fontSize: 18,
    marginRight: 6,
  },
  backText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  // Header
  header: { marginBottom: 24 },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  logoEmoji: { fontSize: 28 },
  appName: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  heading: {
    color: Colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subheading: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  // Card
  card: { marginBottom: 20 },
  // Strength meter
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -10,
    marginBottom: 16,
    gap: 8,
  },
  strengthBars: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  strengthLabel: {
    fontSize: 12,
    fontWeight: '600',
    width: 46,
    textAlign: 'right',
  },
  // Terms
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 22,
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 16,
  },
  termsText: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    flex: 1,
  },
  termsLink: {
    color: Colors.primary,
    fontWeight: '600',
  },
  termsError: {
    color: Colors.error,
    fontSize: 12,
    marginTop: -14,
    marginBottom: 14,
    marginLeft: 34,
    fontWeight: '500',
  },
  cta: {},
  // Login link
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: { color: Colors.textSecondary, fontSize: 14 },
  loginLink: { color: Colors.primary, fontSize: 14, fontWeight: '700' },
  // API Error
  apiErrorBanner: {
    backgroundColor: 'rgba(231, 111, 81, 0.18)',
    borderWidth: 1,
    borderColor: Colors.borderError,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  apiErrorText: {
    color: Colors.error,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
});
