import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, Alert,
} from 'react-native';
import { X, QrCode } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { createCustomQRCode, QR_TYPES, SAMPLE_QR_CODES } from '@/utils/qr-system';
import GlowCard from '@/components/GlowCard';

interface QRGeneratorProps {
  visible: boolean;
  onClose: () => void;
  onTestQR: (qrCode: string) => void;
}

export default function QRGenerator({ visible, onClose, onTestQR }: QRGeneratorProps) {
  const [selectedType, setSelectedType] = useState<keyof typeof QR_TYPES>('FESTIVAL');
  const [selectedSubtype, setSelectedSubtype] = useState('MAIN_STAGE');
  const [customLocation, setCustomLocation] = useState('Test Location');
  const [customPoints, setCustomPoints] = useState('50');
  const [generatedQR, setGeneratedQR] = useState('');

  const handleGenerateCustomQR = () => {
    const qr = createCustomQRCode(selectedType, selectedSubtype, customLocation, parseInt(customPoints) || 50);
    setGeneratedQR(qr);
  };

  const subtypes = Object.keys(QR_TYPES[selectedType]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>QR Code di Test</Text>
          <TouchableOpacity onPress={onClose}>
            <X size={24} color={Colors.lavenderGrey} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
          {/* Sample QR Codes */}
          <Text style={styles.sectionTitle}>QR Predefiniti</Text>
          {Object.entries(SAMPLE_QR_CODES).map(([key, data]) => (
            <GlowCard key={key} style={styles.qrCard}>
              <View style={styles.qrRow}>
                <View>
                  <Text style={styles.qrName}>{data.description}</Text>
                  <Text style={styles.qrPoints}>{data.points} punti · {data.location}</Text>
                </View>
                <TouchableOpacity style={styles.testBtn} onPress={() => onTestQR(key)}>
                  <QrCode size={16} color={Colors.softOffWhite} />
                  <Text style={styles.testBtnText}>Testa</Text>
                </TouchableOpacity>
              </View>
            </GlowCard>
          ))}

          {/* Custom QR Generator */}
          <Text style={styles.sectionTitle}>Genera QR Personalizzato</Text>

          <Text style={styles.fieldLabel}>Tipo</Text>
          <View style={styles.chipRow}>
            {Object.keys(QR_TYPES).map(type => (
              <TouchableOpacity
                key={type}
                style={[styles.chip, selectedType === type && styles.chipActive]}
                onPress={() => { setSelectedType(type as keyof typeof QR_TYPES); setSelectedSubtype(Object.keys(QR_TYPES[type as keyof typeof QR_TYPES])[0]); }}
              >
                <Text style={[styles.chipText, selectedType === type && styles.chipTextActive]}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>Sotto-tipo</Text>
          <View style={styles.chipRow}>
            {subtypes.map(sub => (
              <TouchableOpacity
                key={sub}
                style={[styles.chip, selectedSubtype === sub && styles.chipActive]}
                onPress={() => setSelectedSubtype(sub)}
              >
                <Text style={[styles.chipText, selectedSubtype === sub && styles.chipTextActive]}>{sub.replace('_', ' ')}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>Posizione</Text>
          <TextInput
            style={styles.input}
            value={customLocation}
            onChangeText={setCustomLocation}
            placeholderTextColor={Colors.lavenderGrey}
          />

          <Text style={styles.fieldLabel}>Punti</Text>
          <TextInput
            style={styles.input}
            value={customPoints}
            onChangeText={setCustomPoints}
            keyboardType="numeric"
            placeholderTextColor={Colors.lavenderGrey}
          />

          <TouchableOpacity style={styles.generateBtn} onPress={handleGenerateCustomQR}>
            <Text style={styles.generateBtnText}>Genera QR</Text>
          </TouchableOpacity>

          {generatedQR ? (
            <GlowCard style={styles.generatedCard}>
              <Text style={styles.generatedLabel}>QR Generato</Text>
              <Text style={styles.generatedCode} numberOfLines={3}>{generatedQR}</Text>
              <TouchableOpacity style={styles.testBtn} onPress={() => onTestQR(generatedQR)}>
                <Text style={styles.testBtnText}>Testa Questo QR</Text>
              </TouchableOpacity>
            </GlowCard>
          ) : null}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56 },
  title: { color: Colors.softOffWhite, fontSize: 22, fontWeight: '800' },
  sectionTitle: { color: Colors.softOffWhite, fontSize: 16, fontWeight: '700', marginTop: 8 },
  qrCard: { backgroundColor: Colors.plum, borderRadius: 12, padding: 14 },
  qrRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qrName: { color: Colors.softOffWhite, fontSize: 14, fontWeight: '600' },
  qrPoints: { color: Colors.lavenderGrey, fontSize: 12, marginTop: 3 },
  testBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.neonMagenta, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  testBtnText: { color: Colors.softOffWhite, fontSize: 13, fontWeight: '600' },
  fieldLabel: { color: Colors.lavenderGrey, fontSize: 13, marginBottom: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: Colors.plum },
  chipActive: { backgroundColor: Colors.neonMagenta, borderColor: Colors.neonMagenta },
  chipText: { color: Colors.lavenderGrey, fontSize: 12 },
  chipTextActive: { color: '#fff' },
  input: { backgroundColor: Colors.plum, borderRadius: 8, padding: 12, color: Colors.softOffWhite, fontSize: 14 },
  generateBtn: { backgroundColor: Colors.warmGold, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  generateBtnText: { color: Colors.deepBlack, fontWeight: '700', fontSize: 15 },
  generatedCard: { backgroundColor: Colors.plum, borderRadius: 12, padding: 16, gap: 10 },
  generatedLabel: { color: Colors.warmGold, fontWeight: '700' },
  generatedCode: { color: Colors.lavenderGrey, fontSize: 11, fontFamily: 'monospace' },
});
