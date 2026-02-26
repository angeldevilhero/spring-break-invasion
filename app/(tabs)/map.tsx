import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Music, Coffee, Navigation, Heart, Info, DoorOpen } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { mapPins } from '@/mocks/mapPins';
import GlowCard from '@/components/GlowCard';
import { MapPin } from '@/types/festival';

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
};

const pinLabels: Record<string, string> = {
  stage: 'Palchi',
  entrance: 'Ingressi',
  bar: 'Bar',
  toilet: 'Bagni',
  firstaid: 'Primo Soccorso',
  info: 'Info',
};

export default function MapScreen() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedPin, setSelectedPin] = useState<MapPin | null>(null);

  const pinTypes = Array.from(new Set(mapPins.map(p => p.type)));

  const filteredPins = selectedType
    ? mapPins.filter(p => p.type === selectedType)
    : mapPins;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mappa Festival</Text>
      </View>

      {/* Map Area */}
      <View style={styles.mapContainer}>
        <View style={styles.mapArea}>
          {/* Background grid */}
          <Text style={styles.mapLabel}>Zrće Beach Festival</Text>
          {filteredPins.map(pin => {
            const IconComponent = pinIcons[pin.type] ?? Info;
            const color = pinColors[pin.type] ?? Colors.lavenderGrey;
            return (
              <TouchableOpacity
                key={pin.id}
                style={[
                  styles.pin,
                  {
                    left: `${pin.location.x}%`,
                    top: `${pin.location.y}%`,
                    backgroundColor: color + '33',
                    borderColor: color,
                  },
                  selectedPin?.id === pin.id && styles.pinSelected,
                ]}
                onPress={() => setSelectedPin(selectedPin?.id === pin.id ? null : pin)}
              >
                <IconComponent size={14} color={color} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Selected Pin Info */}
      {selectedPin && (
        <View style={styles.pinInfoContainer}>
          <GlowCard glowColor={pinColors[selectedPin.type]} style={styles.pinInfo}>
            <Text style={[styles.pinInfoTitle, { color: pinColors[selectedPin.type] }]}>{selectedPin.name}</Text>
            <Text style={styles.pinInfoType}>{pinLabels[selectedPin.type]}</Text>
          </GlowCard>
        </View>
      )}

      {/* Filter Legend */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.legend}>
        <TouchableOpacity
          style={[styles.legendItem, !selectedType && styles.legendItemActive]}
          onPress={() => setSelectedType(null)}
        >
          <Text style={[styles.legendText, !selectedType && { color: Colors.softOffWhite }]}>Tutti</Text>
        </TouchableOpacity>
        {pinTypes.map(type => {
          const IconComponent = pinIcons[type] ?? Info;
          const color = pinColors[type] ?? Colors.lavenderGrey;
          return (
            <TouchableOpacity
              key={type}
              style={[styles.legendItem, selectedType === type && { borderColor: color, backgroundColor: color + '20' }]}
              onPress={() => setSelectedType(selectedType === type ? null : type)}
            >
              <IconComponent size={14} color={color} />
              <Text style={[styles.legendText, selectedType === type && { color }]}>{pinLabels[type]}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Pin List */}
      <ScrollView style={styles.pinList} contentContainerStyle={{ padding: 16, gap: 8 }}>
        {filteredPins.map(pin => {
          const IconComponent = pinIcons[pin.type] ?? Info;
          const color = pinColors[pin.type] ?? Colors.lavenderGrey;
          return (
            <TouchableOpacity key={pin.id} onPress={() => setSelectedPin(pin)}>
              <View style={styles.pinListItem}>
                <View style={[styles.pinListIcon, { backgroundColor: color + '20' }]}>
                  <IconComponent size={18} color={color} />
                </View>
                <View>
                  <Text style={styles.pinListName}>{pin.name}</Text>
                  <Text style={[styles.pinListType, { color }]}>{pinLabels[pin.type]}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  header: { padding: 20, paddingTop: 56 },
  title: { color: Colors.softOffWhite, fontSize: 24, fontWeight: '800' },
  mapContainer: { height: 240, marginHorizontal: 16, marginBottom: 8 },
  mapArea: {
    flex: 1,
    backgroundColor: Colors.plum,
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.neonMagenta + '40',
  },
  mapLabel: {
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: Colors.lavenderGrey,
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.6,
  },
  pin: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -14 }, { translateY: -14 }],
  },
  pinSelected: { width: 36, height: 36, borderRadius: 18, transform: [{ translateX: -18 }, { translateY: -18 }] },
  pinInfoContainer: { marginHorizontal: 16, marginBottom: 8 },
  pinInfo: { backgroundColor: Colors.plum, borderRadius: 10, padding: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pinInfoTitle: { fontSize: 15, fontWeight: '700' },
  pinInfoType: { color: Colors.lavenderGrey, fontSize: 12 },
  legend: { paddingHorizontal: 12, marginBottom: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8, borderRadius: 20, borderWidth: 1, borderColor: Colors.plum },
  legendItemActive: { backgroundColor: Colors.plum },
  legendText: { color: Colors.lavenderGrey, fontSize: 12 },
  pinList: { flex: 1 },
  pinListItem: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.plum, borderRadius: 10, padding: 12 },
  pinListIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  pinListName: { color: Colors.softOffWhite, fontSize: 14, fontWeight: '600' },
  pinListType: { fontSize: 12, marginTop: 2 },
});
