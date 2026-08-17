/**
 * GradientBackground – Full-screen animated dark green backdrop
 * Uses react-native ImageBackground with an overlay for consistent
 * depth across all auth screens.
 */
import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  View,
  ViewProps,
} from 'react-native';
import { Colors } from '../theme/colors';

interface Props extends ViewProps {
  children: React.ReactNode;
}

export const GradientBackground: React.FC<Props> = ({ children, style, ...rest }) => {
  return (
    <ImageBackground
      source={require('../assets/auth_bg.png')}
      style={[styles.bg, style]}
      resizeMode="cover"
      {...rest}
    >
      {/* Dark overlay for readability */}
      <View style={styles.overlay} />
      {children}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.overlay,
  },
});
