import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { 
  Music, 
  Coffee, 
  Navigation, 
  Heart, 
  Info,
  DoorOpen 
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { mapPins } from '@/mocks/mapPins';
import GlowCard from '@/components/GlowCard';


const pinIcons: Record<string, React.ComponentType<any>> = {
  stage: Music,
  entrance: DoorOpen,
  bar: Coffee,
  toilet: Navigation,
  firstaid: Heart,
  info: Info,
};


const pinColors: Record<string, string> = {
  stage: Colors.neonMagenta,
  entrance: Colors.warmGold,
  bar: Colors.festivalFuchsia,
  toilet: Colors.lavenderGrey,
  firstaid: '#FF4444',
  info: Colors.sandBeige,