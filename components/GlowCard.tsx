import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';

interface GlowCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  glowColor?: string;
  intensity?: number;
}

export default function GlowCard({
  children,
  style,
  glowColor = Colors.neonMagenta,
  intensity = 0.15,
}: GlowCardProps) {
  return (
    <View style={[styles.container, { shadowColor: glowColor, shadowOpacity: intensity * 3, backgroundColor: Colors.plum }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    elevation: 4,
  },
});
