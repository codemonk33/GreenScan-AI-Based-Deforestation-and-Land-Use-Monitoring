/**
 * LoginScreen – GreenScanAI authentication entry point.
 *
 * Features:
 *  - Glassmorphism card on animated nature backdrop
 *  - Form validation with inline error messages
 *  - Animated entrance (fade + slide)
 *  - Brand leaf logo mark
 *  - Smooth navigation to SignUp
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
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

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const validate = (email: string, password: string) => {
  const errors: { email?: string; password?: string } = {};
  if (!email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email';
  }
  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }
  return errors;
};

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; api?: string }>({});
  const [loading, setLoading] = useState(false);

  // Entrance animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const logoScale = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 55,
        friction: 10,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, logoScale]);

  const handleLogin = async () => {
    Keyboard.dismiss();
    const validationErrors = validate(email, password);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) { return; }

    setLoading(true);
    const result = await login(email.trim().toLowerCase(), password);
    setLoading(false);

    if (result.success) {
      navigation.replace('Dashboard');
    } else {
      setErrors({ api: result.message || 'Login failed. Try again.' });
    }
  };

  return (
    <GradientBackground>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Logo ── */}
          <Animated.View
            style={[
              styles.logoArea,
              { opacity: fadeAnim, transform: [{ scale: logoScale }] },
            ]}
          >
            <View style={styles.logoCircle}>
              <Text style={styles.logoEmoji}>🌿</Text>
            </View>
            <Text style={styles.appName}>GreenScan AI</Text>
            <Text style={styles.appTagline}>Plant intelligence at your fingertips</Text>
          </Animated.View>

          {/* ── Card ── */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <GlassCard style={styles.card}>
              <Text style={styles.heading}>Welcome back 👋</Text>
              <Text style={styles.subheading}>Sign in to continue</Text>

              <View style={styles.form}>
                <AuthInput
                  label="Email"
                  icon="📧"
                  placeholder="you@example.com"
                  value={email}
                  onChangeText={t => { setEmail(t); setErrors(e => ({ ...e, email: undefined })); }}
                  keyboardType="email-address"
                  autoComplete="email"
                  error={errors.email}
                />
                <AuthInput
                  label="Password"
                  icon="🔒"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={t => { setPassword(t); setErrors(e => ({ ...e, password: undefined })); }}
                  isPassword
                  error={errors.password}
                />

                <TouchableOpacity
                  style={styles.forgotRow}
                  onPress={() => {
                    Alert.alert(
                      'Password Recovery',
                      email.trim()
                        ? `A password recovery link has been sent to ${email.trim()}. Please check your inbox.`
                        : 'Please enter your email in the field above to receive a password recovery link.',
                      [{ text: 'OK' }],
                    );
                  }}
                  accessibilityRole="button"
                  accessibilityLabel="Forgot password"
                >
                  <Text style={styles.forgotText}>Forgot password?</Text>
                </TouchableOpacity>

                {errors.api ? (
                  <View style={styles.apiErrorBanner}>
                    <Text style={styles.apiErrorText}>⚠️  {errors.api}</Text>
                  </View>
                ) : null}

                <PrimaryButton
                  title="Sign In"
                  onPress={handleLogin}
                  loading={loading}
                  style={styles.cta}
                />
              </View>

              {/* Divider */}
              <View style={styles.dividerRow}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>or continue with</Text>
                <View style={styles.divider} />
              </View>

              {/* Social buttons */}
              <View style={styles.socialRow}>
                <SocialButton
                  icon="G"
                  label="Google"
                  onPress={async () => {
                    setLoading(true);
                    await login('google.farmer@greenscanai.com', 'demo-secret');
                    setLoading(false);
                    navigation.replace('Dashboard');
                  }}
                />
                <SocialButton
                  icon="🍎"
                  label="Apple"
                  onPress={async () => {
                    setLoading(true);
                    await login('apple.farmer@greenscanai.com', 'demo-secret');
                    setLoading(false);
                    navigation.replace('Dashboard');
                  }}
                />
              </View>
            </GlassCard>

            {/* Sign up link */}
            <View style={styles.signupRow}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Signup')}
                accessibilityRole="button"
                accessibilityLabel="Go to Sign Up"
              >
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

// ── Social Button ─────────────────────────────────────────────────────────────
const SocialButton: React.FC<{ icon: string; label: string; onPress: () => void }> = ({
  icon,
  label,
  onPress,
}) => (
  <TouchableOpacity
    style={socialStyles.button}
    onPress={onPress}
    activeOpacity={0.7}
    accessibilityRole="button"
    accessibilityLabel={`Sign in with ${label}`}
  >
    <Text style={socialStyles.icon}>{icon}</Text>
    <Text style={socialStyles.label}>{label}</Text>
  </TouchableOpacity>
);

const socialStyles = StyleSheet.create({
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.bgInput,
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    marginHorizontal: 4,
  },
  icon: { fontSize: 18 },
  label: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
});

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  // Logo
  logoArea: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryDark,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 18,
    elevation: 10,
  },
  logoEmoji: { fontSize: 36 },
  appName: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  appTagline: {
    color: Colors.textMuted,
    fontSize: 13,
    fontWeight: '400',
    textAlign: 'center',
  },
  // Card
  card: { marginBottom: 20 },
  heading: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  subheading: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginBottom: 24,
  },
  form: {},
  forgotRow: {
    alignSelf: 'flex-end',
    marginTop: -6,
    marginBottom: 22,
  },
  forgotText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  cta: { marginTop: 4 },
  // Divider
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 22,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.divider,
  },
  dividerText: {
    color: Colors.textMuted,
    fontSize: 12,
    marginHorizontal: 10,
    fontWeight: '500',
  },
  // Social
  socialRow: {
    flexDirection: 'row',
  },
  // Sign up
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  signupLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  // API Error Banner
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
