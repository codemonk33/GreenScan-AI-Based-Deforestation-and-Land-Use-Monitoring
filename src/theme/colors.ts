// GreenScanAI – Design Token: Color Palette & Glassmorphic Tokens
export const Colors = {
  // Brand greens
  primary: '#2ECC71',
  primaryDark: '#1A8A4A',
  primaryDeep: '#0D4A28',
  primaryLight: '#A8F0C6',
  emerald: '#27AE60',
  forestGreen: '#1E4620',
  darkMoss: '#132A13',

  // Crop Health Status
  optimal: '#2ECC71',
  warning: '#F4A261',
  critical: '#E76F51',
  optimalBadgeBg: 'rgba(46, 204, 113, 0.22)',
  warningBadgeBg: 'rgba(244, 162, 97, 0.22)',
  criticalBadgeBg: 'rgba(231, 111, 81, 0.22)',

  // Backgrounds & Glass
  bgDark: '#0A1F14',
  bgCard: 'rgba(255, 255, 255, 0.08)',
  bgCardDark: 'rgba(10, 31, 20, 0.75)',
  bgGlassFrosted: 'rgba(20, 42, 28, 0.72)',
  bgGlassLight: 'rgba(255, 255, 255, 0.15)',
  bgGlassUltra: 'rgba(255, 255, 255, 0.25)',
  bgInput: 'rgba(255, 255, 255, 0.10)',
  bgInputFocused: 'rgba(46, 204, 113, 0.18)',
  navGlassBg: 'rgba(15, 36, 23, 0.88)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.75)',
  textMuted: 'rgba(255, 255, 255, 0.48)',
  textPlaceholder: 'rgba(255, 255, 255, 0.35)',

  // Borders & Accents
  borderDefault: 'rgba(255, 255, 255, 0.14)',
  borderLight: 'rgba(255, 255, 255, 0.25)',
  borderFocused: '#2ECC71',
  borderError: '#E76F51',
  borderGlass: 'rgba(255, 255, 255, 0.20)',

  // Status Colors
  success: '#2ECC71',
  error: '#E76F51',
  info: '#48CAE4',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  divider: 'rgba(255, 255, 255, 0.10)',
  overlay: 'rgba(10, 31, 20, 0.72)',
  gold: '#F4D06F',
};

/**
 * Type-safe health-status → color lookup.
 * Use this instead of `Colors[field.healthStatus]` to avoid unsafe index access.
 */
export const HealthStatusColors: Record<'optimal' | 'warning' | 'critical', string> = {
  optimal: Colors.optimal,
  warning: Colors.warning,
  critical: Colors.critical,
};

