import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ticket, Calendar, MapPin, Star, Music } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import GlowCard from '@/components/GlowCard';
import CountdownTimer from '@/components/CountdownTimer';
import { router } from 'expo-router';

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
              />
              <Text style={styles.festivalSubtitle}>Zrće Beach, Croatia</Text>
              <View style={styles.dateRow}>
                <Calendar size={16} color={Colors.warmGold} />
                <Text style={styles.dateText}>24–26 Aprile 2026</Text>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* Countdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conto alla Rovescia</Text>
          <CountdownTimer targetDate={festivalDate} />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Esplora</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/lineup')}>
              <GlowCard style={styles.actionGlow}>
                <Music size={28} color={Colors.neonMagenta} />
                <Text style={styles.actionLabel}>Lineup</Text>
              </GlowCard>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/map')}>
              <GlowCard style={styles.actionGlow}>
                <MapPin size={28} color={Colors.warmGold} />
                <Text style={styles.actionLabel}>Mappa</Text>
              </GlowCard>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/tour')}>
              <GlowCard style={styles.actionGlow}>
                <Calendar size={28} color={Colors.festivalFuchsia} />
                <Text style={styles.actionLabel}>Tour</Text>
              </GlowCard>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/profile')}>
              <GlowCard style={styles.actionGlow}>
                <Star size={28} color={Colors.sandBeige} />
                <Text style={styles.actionLabel}>Profilo</Text>
              </GlowCard>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Box */}
        <View style={styles.section}>
          <GlowCard glowColor={Colors.warmGold} style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ticket size={20} color={Colors.warmGold} />
              <Text style={styles.infoTitle}>Biglietti Disponibili</Text>
            </View>
            <Text style={styles.infoText}>
              Acquista ora i tuoi biglietti per Spring Break Invasion 2026 e non perderti il festival dell'anno!
            </Text>
            <TouchableOpacity style={styles.ticketButton}>
              <Text style={styles.ticketButtonText}>Acquista Biglietti</Text>
            </TouchableOpacity>
          </GlowCard>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.deepBlack,
  },
  hero: {
    height: 320,
  },
  heroGradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  heroContent: {
    padding: 24,
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 80,
    marginBottom: 8,
  },
  festivalSubtitle: {
    color: Colors.lavenderGrey,
    fontSize: 14,
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    color: Colors.warmGold,
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    color: Colors.softOffWhite,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '46%',
  },
  actionGlow: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: Colors.plum,
    borderRadius: 12,
    gap: 8,
  },
  actionLabel: {
    color: Colors.softOffWhite,
    fontSize: 14,
    fontWeight: '600',
  },
  infoCard: {
    padding: 20,
    backgroundColor: Colors.plum,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  infoTitle: {
    color: Colors.warmGold,
    fontSize: 16,
    fontWeight: '700',
  },
  infoText: {
    color: Colors.lavenderGrey,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  ticketButton: {
    backgroundColor: Colors.neonMagenta,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  ticketButtonText: {
    color: Colors.softOffWhite,
    fontSize: 15,
    fontWeight: '700',
  },
});
