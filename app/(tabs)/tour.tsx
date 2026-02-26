import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Calendar, MapPin, ExternalLink } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { tourDates } from '@/mocks/tour';
import GlowCard from '@/components/GlowCard';

export default function TourScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const openTickets = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  const openMaps = (lat: number, lng: number) => {
    Linking.openURL(`https://maps.google.com/?q=${lat},${lng}`).catch(() => {});
  };

  const isFestival = (id: string) => id === '6';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tour & Festival</Text>
        <Text style={styles.subtitle}>Tutti gli eventi 2026</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {tourDates.map(event => (
          <TouchableOpacity key={event.id} onPress={() => setSelectedId(selectedId === event.id ? null : event.id)}>
            <GlowCard
              glowColor={isFestival(event.id) ? Colors.neonMagenta : Colors.warmGold}
              style={[styles.card, isFestival(event.id) && styles.cardFestival]}
            >
              {isFestival(event.id) && (
                <View style={styles.festivalBadge}>
                  <Text style={styles.festivalBadgeText}>🎉 FESTIVAL PRINCIPALE</Text>
                </View>
              )}
              <View style={styles.cardRow}>
                <View style={styles.cardInfo}>
                  <Text style={styles.cityName}>{event.city}</Text>
                  <Text style={styles.venueName}>{event.venue}</Text>
                  <View style={styles.metaRow}>
                    <Calendar size={13} color={Colors.warmGold} />
                    <Text style={styles.metaText}>{formatDate(event.date)}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <MapPin size={13} color={Colors.lavenderGrey} />
                    <Text style={styles.metaText}>Ore {event.time}</Text>
                  </View>
                </View>
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.ticketBtn}
                    onPress={() => openTickets(event.ticketUrl)}
                  >
                    <ExternalLink size={14} color={Colors.softOffWhite} />
                    <Text style={styles.ticketBtnText}>Biglietti</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {selectedId === event.id && (
                <TouchableOpacity
                  style={styles.mapsBtn}
                  onPress={() => openMaps(event.location.lat, event.location.lng)}
                >
                  <MapPin size={14} color={Colors.warmGold} />
                  <Text style={styles.mapsBtnText}>Apri su Google Maps</Text>
                </TouchableOpacity>
              )}
            </GlowCard>
          </TouchableOpacity>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  header: { padding: 20, paddingTop: 56 },
  title: { color: Colors.softOffWhite, fontSize: 24, fontWeight: '800' },
  subtitle: { color: Colors.lavenderGrey, fontSize: 14, marginTop: 4 },
  content: { padding: 16, gap: 12 },
  card: { backgroundColor: Colors.plum, borderRadius: 12, padding: 16 },
  cardFestival: { borderWidth: 1, borderColor: Colors.neonMagenta + '60' },
  festivalBadge: { backgroundColor: Colors.neonMagenta + '20', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  festivalBadgeText: { color: Colors.neonMagenta, fontSize: 11, fontWeight: '700' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardInfo: { flex: 1 },
  cityName: { color: Colors.softOffWhite, fontSize: 18, fontWeight: '700' },
  venueName: { color: Colors.lavenderGrey, fontSize: 14, marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  metaText: { color: Colors.lavenderGrey, fontSize: 13 },
  cardActions: { marginLeft: 12 },
  ticketBtn: {
    backgroundColor: Colors.warmGold,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ticketBtnText: { color: Colors.deepBlack, fontSize: 13, fontWeight: '700' },
  mapsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.plum + '80',
  },
  mapsBtnText: { color: Colors.warmGold, fontSize: 13 },
});
