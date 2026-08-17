/**
 * GlassCard – Frosted glass card container used for the auth form panel.
 * Applies border, semi-transparent background, and subtle shadow.
 */
import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { Colors } from '../theme/colors';

interface Props extends ViewProps {
  children: React.ReactNode;
}

export const GlassCard: React.FC<Props> = ({ children, style, ...rest }) => {
  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    padding: 28,
    // Shadow (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    // Shadow (Android)
    elevation: 16,
  },
});
