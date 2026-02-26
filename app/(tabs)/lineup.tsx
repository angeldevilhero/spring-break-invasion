import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Heart, Clock, MapPin, Filter, RefreshCw, AlertCircle } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { stages } from '@/mocks/lineup';
import { useFestival } from '@/hooks/festival-store';
import GlowCard from '@/components/GlowCard';

const DAYS = [
  { id: 1, label: 'Giorno 1', date: '24 Apr' },
  { id: 2, label: 'Giorno 2', date: '25 Apr' },
  { id: 3, label: 'Giorno 3', date: '26 Apr' },
];

export default function LineupScreen() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const { favorites, toggleFavorite, lineup, lineupLoading, lineupError, refreshLineup } = useFestival();

  const filteredLineup = useMemo(() => {
    return lineup
      .filter(artist => artist.day === selectedDay)
      .filter(artist => !selectedStage || artist.stage === selectedStage)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [lineup, selectedDay, selectedStage]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshLineup();
    setRefreshing(false);
  };

  const getStageColor = (stageId: string) => {
    return stages.find(s => s.id === stageId)?.color ?? Colors.lavenderGrey;
  };

  const getStageName = (stageId: string) => {
    return stages.find(s => s.id === stageId)?.name ?? stageId;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Lineup</Text>
        <TouchableOpacity onPress={() => setShowFilters(!showFilters)}>
          <Filter size={22} color={showFilters ? Colors.neonMagenta : Colors.lavenderGrey} />
        </TouchableOpacity>
      </View>

      {/* Day Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daySelector}>
        {DAYS.map(day => (
          <TouchableOpacity
            key={day.id}
            style={[styles.dayTab, selectedDay === day.id && styles.dayTabActive]}
            onPress={() => setSelectedDay(day.id)}
          >
            <Text style={[styles.dayLabel, selectedDay === day.id && styles.dayLabelActive]}>{day.label}</Text>
            <Text style={[styles.dayDate, selectedDay === day.id && styles.dayDateActive]}>{day.date}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stage Filter */}
      {showFilters && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stageSelector}>
          <TouchableOpacity
            style={[styles.stageChip, !selectedStage && styles.stageChipActive]}
            onPress={() => setSelectedStage(null)}
          >
            <Text style={[styles.stageChipText, !selectedStage && styles.stageChipTextActive]}>Tutti</Text>
          </TouchableOpacity>
          {stages.map(stage => (
            <TouchableOpacity
              key={stage.id}
              style={[styles.stageChip, selectedStage === stage.id && { backgroundColor: stage.color + '30', borderColor: stage.color }]}
              onPress={() => setSelectedStage(selectedStage === stage.id ? null : stage.id)}
            >
              <Text style={[styles.stageChipText, selectedStage === stage.id && { color: stage.color }]}>{stage.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Content */}
      {lineupLoading && !refreshing ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.neonMagenta} />
          <Text style={styles.loadingText}>Caricamento lineup...</Text>
        </View>
      ) : lineupError ? (
        <View style={styles.centered}>
          <AlertCircle size={40} color={Colors.warmGold} />
          <Text style={styles.errorText}>{lineupError}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
            <RefreshCw size={16} color={Colors.softOffWhite} />
            <Text style={styles.retryText}>Riprova</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={Colors.neonMagenta} />}
          contentContainerStyle={styles.listContent}
        >
          {filteredLineup.length === 0 ? (
            <View style={styles.centered}>
              <Text style={styles.emptyText}>Nessun artista per questo giorno / stage</Text>
            </View>
          ) : (
            filteredLineup.map(artist => (
              <GlowCard key={artist.id} glowColor={getStageColor(artist.stage)} style={styles.artistCard}>
                <View style={styles.artistRow}>
                  <Image source={{ uri: artist.image }} style={styles.artistImage} />
                  <View style={styles.artistInfo}>
                    <Text style={styles.artistName}>{artist.name}</Text>
                    <Text style={styles.artistGenre}>{artist.genre}</Text>
                    <View style={styles.artistMeta}>
                      <View style={styles.metaItem}>
                        <Clock size={12} color={Colors.lavenderGrey} />
                        <Text style={styles.metaText}>{artist.startTime} – {artist.endTime}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <MapPin size={12} color={getStageColor(artist.stage)} />
                        <Text style={[styles.metaText, { color: getStageColor(artist.stage) }]}>
                          {getStageName(artist.stage)}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => toggleFavorite(artist.id)} style={styles.heartButton}>
                    <Heart
                      size={22}
                      color={favorites.includes(artist.id) ? Colors.neonMagenta : Colors.lavenderGrey}
                      fill={favorites.includes(artist.id) ? Colors.neonMagenta : 'transparent'}
                    />
                  </TouchableOpacity>
                </View>
                {artist.bio ? <Text style={styles.artistBio} numberOfLines={2}>{artist.bio}</Text> : null}
              </GlowCard>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 56,
  },
  title: { color: Colors.softOffWhite, fontSize: 24, fontWeight: '800' },
  daySelector: { paddingHorizontal: 16, marginBottom: 4 },
  dayTab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: Colors.plum,
    alignItems: 'center',
  },
  dayTabActive: { backgroundColor: Colors.neonMagenta },
  dayLabel: { color: Colors.lavenderGrey, fontSize: 13, fontWeight: '600' },
  dayLabelActive: { color: Colors.softOffWhite },
  dayDate: { color: Colors.lavenderGrey, fontSize: 11 },
  dayDateActive: { color: Colors.softOffWhite },
  stageSelector: { paddingHorizontal: 16, marginTop: 8, marginBottom: 4 },
  stageChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.plum,
    backgroundColor: 'transparent',
  },
  stageChipActive: { backgroundColor: Colors.neonMagenta + '30', borderColor: Colors.neonMagenta },
  stageChipText: { color: Colors.lavenderGrey, fontSize: 13 },
  stageChipTextActive: { color: Colors.neonMagenta },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, marginTop: 60 },
  loadingText: { color: Colors.lavenderGrey, marginTop: 12 },
  errorText: { color: Colors.sandBeige, marginTop: 12, textAlign: 'center' },
  retryButton: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, backgroundColor: Colors.plum, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  retryText: { color: Colors.softOffWhite },
  emptyText: { color: Colors.lavenderGrey, textAlign: 'center' },
  listContent: { padding: 16, gap: 12 },
  artistCard: { backgroundColor: Colors.plum, borderRadius: 12, padding: 14 },
  artistRow: { flexDirection: 'row', alignItems: 'center' },
  artistImage: { width: 64, height: 64, borderRadius: 32, marginRight: 12 },
  artistInfo: { flex: 1 },
  artistName: { color: Colors.softOffWhite, fontSize: 16, fontWeight: '700' },
  artistGenre: { color: Colors.lavenderGrey, fontSize: 13, marginBottom: 6 },
  artistMeta: { flexDirection: 'row', gap: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: Colors.lavenderGrey, fontSize: 12 },
  heartButton: { padding: 4 },
  artistBio: { color: Colors.lavenderGrey, fontSize: 12, marginTop: 10, lineHeight: 18 },
});
