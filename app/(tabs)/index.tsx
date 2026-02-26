import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  ImageBackground,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ticket, Calendar, MapPin, Star, Music } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import GlowCard from '@/components/GlowCard';
import CountdownTimer from '@/components/CountdownTimer';


export default function HomeScreen() {
  const festivalDate = new Date('2026-04-24T18:00:00');


  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800' }}
          style={styles.hero}
        >
          <LinearGradient
            colors={['transparent', Colors.deepBlack + 'CC', Colors.deepBlack]}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              <Image 
                source={{ uri: 'https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/4smsjyfqbdrhzt13i2kqg' }}
                style={styles.logo}
                resizeMode="contain"