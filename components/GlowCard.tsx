import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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
  intensity = 0.3 
}: GlowCardProps) {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={[`${glowColor}${Math.round(intensity * 255).toString(16).padStart(2, '0')}`, 'transparent']}
        style={styles.glow}
      />
      <View style={styles.card}>
        {children}
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  glow: {