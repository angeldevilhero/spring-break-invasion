import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Alert,
} from 'react-native';
import { User, Award, QrCode, Gift, History, X } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useFestival } from '@/hooks/festival-store';
import { rewards } from '@/mocks/rewards';
import GlowCard from '@/components/GlowCard';
import QRScanner from '@/components/QRScanner';
import QRGenerator from '@/components/QRGenerator';

export default function ProfileScreen() {
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showQRGenerator, setShowQRGenerator] = useState(false);

  const { userPoints, scanQR, redeemReward } = useFestival();

  const handleQRScan = async (qrData: string) => {
    setShowQRScanner(false);
    const result = await scanQR(qrData);
    Alert.alert(
      result.success ? '🎉 Punti Guadagnati!' : '❌ Errore',
      result.message,
      [{ text: 'OK' }]
    );
  };

  const handleRedeemReward = async (reward: typeof rewards[0]) => {
    if (!reward.available) {
      Alert.alert('Non Disponibile', 'Questo premio non è al momento disponibile.');
      return;
    }
    Alert.alert(
      'Conferma Riscatto',
      `Vuoi riscattare "${reward.name}" per ${reward.pointsCost} punti?`,
      [
        { text: 'Annulla', style: 'cancel' },
        {
          text: 'Riscatta',
          onPress: async () => {
            const result = await redeemReward(reward);
            Alert.alert(result.success ? '✅ Successo' : '❌ Errore', result.message);
          },
        },
      ]
    );
  };

  const handleTestQR = async (qrCode: string) => {
    setShowQRGenerator(false);
    const result = await scanQR(qrCode);
    Alert.alert(result.success ? '🎉 Test riuscito!' : '❌ Test fallito', result.message);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Il Mio Profilo</Text>
        </View>

        {/* Points Card */}
        <View style={styles.section}>
          <GlowCard glowColor={Colors.warmGold} style={styles.pointsCard}>
            <View style={styles.pointsRow}>
              <Award size={32} color={Colors.warmGold} />
              <View style={styles.pointsInfo}>
                <Text style={styles.pointsNumber}>{userPoints.total}</Text>
                <Text style={styles.pointsLabel}>Punti Totali</Text>
              </View>
            </View>
          </GlowCard>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Azioni</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => setShowQRScanner(true)}>
              <QrCode size={24} color={Colors.neonMagenta} />
              <Text style={styles.actionBtnText}>Scansiona QR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => setShowRewards(true)}>
              <Gift size={24} color={Colors.warmGold} />
              <Text style={styles.actionBtnText}>Premi</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => setShowHistory(true)}>
              <History size={24} color={Colors.lavenderGrey} />
              <Text style={styles.actionBtnText}>Storico</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => setShowQRGenerator(true)}>
              <User size={24} color={Colors.sandBeige} />
              <Text style={styles.actionBtnText}>QR Test</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent History Preview */}
        {userPoints.history.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Attività Recente</Text>
            {userPoints.history.slice(0, 3).map(entry => (
              <View key={entry.id} style={styles.historyItem}>
                <Text style={styles.historyDesc}>{entry.description}</Text>
                <Text style={[styles.historyPoints, { color: entry.type === 'earned' ? Colors.warmGold : '#FF6B6B' }]}>
                  {entry.type === 'earned' ? '+' : ''}{entry.points}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* QR Scanner Modal */}
      <Modal visible={showQRScanner} animationType="slide" onRequestClose={() => setShowQRScanner(false)}>
        <QRScanner onScan={handleQRScan} onClose={() => setShowQRScanner(false)} />
      </Modal>

      {/* Rewards Modal */}
      <Modal visible={showRewards} animationType="slide" onRequestClose={() => setShowRewards(false)}>
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Premi Disponibili</Text>
            <TouchableOpacity onPress={() => setShowRewards(false)}>
              <X size={24} color={Colors.lavenderGrey} />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
            {rewards.map(reward => (
              <GlowCard key={reward.id} style={styles.rewardCard}>
                <View style={styles.rewardRow}>
                  <View style={styles.rewardInfo}>
                    <Text style={styles.rewardName}>{reward.name}</Text>
                    <Text style={styles.rewardDesc}>{reward.description}</Text>
                    <Text style={styles.rewardCost}>{reward.pointsCost} punti</Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.redeemBtn, !reward.available && styles.redeemBtnDisabled]}
                    onPress={() => handleRedeemReward(reward)}
                    disabled={!reward.available}
                  >
                    <Text style={styles.redeemBtnText}>{reward.available ? 'Riscatta' : 'N/D'}</Text>
                  </TouchableOpacity>
                </View>
              </GlowCard>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* History Modal */}
      <Modal visible={showHistory} animationType="slide" onRequestClose={() => setShowHistory(false)}>
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Storico Punti</Text>
            <TouchableOpacity onPress={() => setShowHistory(false)}>
              <X size={24} color={Colors.lavenderGrey} />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={{ padding: 16 }}>
            {userPoints.history.length === 0 ? (
              <Text style={{ color: Colors.lavenderGrey, textAlign: 'center', marginTop: 40 }}>
                Nessuna attività ancora. Scansiona un QR per iniziare!
              </Text>
            ) : (
              userPoints.history.map(entry => (
                <View key={entry.id} style={styles.historyItem}>
                  <View>
                    <Text style={styles.historyDesc}>{entry.description}</Text>
                    <Text style={styles.historyDate}>
                      {new Date(entry.timestamp).toLocaleDateString('it-IT')}
                    </Text>
                  </View>
                  <Text style={[styles.historyPoints, { color: entry.type === 'earned' ? Colors.warmGold : '#FF6B6B' }]}>
                    {entry.type === 'earned' ? '+' : ''}{entry.points}
                  </Text>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* QR Generator Modal */}
      <QRGenerator visible={showQRGenerator} onClose={() => setShowQRGenerator(false)} onTestQR={handleTestQR} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  header: { padding: 20, paddingTop: 56 },
  title: { color: Colors.softOffWhite, fontSize: 24, fontWeight: '800' },
  section: { padding: 20, paddingTop: 0 },
  sectionTitle: { color: Colors.softOffWhite, fontSize: 18, fontWeight: '700', marginBottom: 14 },
  pointsCard: { backgroundColor: Colors.plum, borderRadius: 16, padding: 24 },
  pointsRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  pointsInfo: {},
  pointsNumber: { color: Colors.warmGold, fontSize: 40, fontWeight: '800' },
  pointsLabel: { color: Colors.lavenderGrey, fontSize: 14 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionBtn: { width: '46%', backgroundColor: Colors.plum, borderRadius: 12, padding: 18, alignItems: 'center', gap: 8 },
  actionBtnText: { color: Colors.softOffWhite, fontSize: 13, fontWeight: '600' },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.plum },
  historyDesc: { color: Colors.softOffWhite, fontSize: 14 },
  historyDate: { color: Colors.lavenderGrey, fontSize: 12, marginTop: 2 },
  historyPoints: { fontSize: 16, fontWeight: '700' },
  modal: { flex: 1, backgroundColor: Colors.deepBlack },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56 },
  modalTitle: { color: Colors.softOffWhite, fontSize: 22, fontWeight: '800' },
  rewardCard: { backgroundColor: Colors.plum, borderRadius: 12, padding: 16 },
  rewardRow: { flexDirection: 'row', alignItems: 'center' },
  rewardInfo: { flex: 1 },
  rewardName: { color: Colors.softOffWhite, fontSize: 16, fontWeight: '700' },
  rewardDesc: { color: Colors.lavenderGrey, fontSize: 13, marginTop: 4 },
  rewardCost: { color: Colors.warmGold, fontSize: 14, fontWeight: '600', marginTop: 6 },
  redeemBtn: { backgroundColor: Colors.neonMagenta, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  redeemBtnDisabled: { backgroundColor: Colors.plum },
  redeemBtnText: { color: Colors.softOffWhite, fontWeight: '700', fontSize: 13 },
});
