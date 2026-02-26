import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Switch } from 'react-native';
import { Settings, Plus, Globe, CheckCircle, XCircle, ArrowLeft } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import {
  getLineupSources, toggleLineupSource, addLineupSource, testLineupSource, EXAMPLE_CONFIGURATIONS
} from '@/utils/lineup-fetcher';
import { useFestival } from '@/hooks/festival-store';
import GlowCard from '@/components/GlowCard';
import { router } from 'expo-router';

export default function LineupConfigScreen() {
  const [sources, setSources] = useState(getLineupSources());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [testingId, setTestingId] = useState<string | null>(null);
  const { refreshLineup } = useFestival();

  const handleToggle = (id: string) => {
    const updated = toggleLineupSource(id);
    setSources([...updated]);
  };

  const handleTest = async (id: string, url: string) => {
    setTestingId(id);
    const result = await testLineupSource(url);
    setTestingId(null);
    Alert.alert(result.success ? '✅ Connessione riuscita' : '❌ Errore', result.message);
  };

  const handleAdd = () => {
    if (!newName.trim() || !newUrl.trim()) {
      Alert.alert('Errore', 'Inserisci nome e URL');
      return;
    }
    const updated = addLineupSource({ name: newName, url: newUrl, type: 'json' });
    setSources([...updated]);
    setNewName('');
    setNewUrl('');
    setShowAddForm(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.lavenderGrey} />
        </TouchableOpacity>
        <Text style={styles.title}>Configurazione Lineup</Text>
        <Settings size={22} color={Colors.lavenderGrey} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <Text style={styles.sectionTitle}>Fonti Attive</Text>
        {sources.map(source => (
          <GlowCard key={source.id} style={styles.sourceCard}>
            <View style={styles.sourceRow}>
              <Globe size={20} color={Colors.warmGold} />
              <View style={styles.sourceInfo}>
                <Text style={styles.sourceName}>{source.name}</Text>
                <Text style={styles.sourceUrl} numberOfLines={1}>{source.url}</Text>
              </View>
              <Switch
                value={source.enabled}
                onValueChange={() => handleToggle(source.id)}
                trackColor={{ false: Colors.plum, true: Colors.neonMagenta }}
                thumbColor={Colors.softOffWhite}
              />
            </View>
            <TouchableOpacity
              style={styles.testBtn}
              onPress={() => handleTest(source.id, source.url)}
              disabled={testingId === source.id}
            >
              {testingId === source.id
                ? <Text style={styles.testBtnText}>Test in corso...</Text>
                : <><CheckCircle size={14} color={Colors.softOffWhite} /><Text style={styles.testBtnText}>Testa connessione</Text></>
              }
            </TouchableOpacity>
          </GlowCard>
        ))}

        {/* Add new source */}
        {showAddForm ? (
          <GlowCard style={styles.addForm}>
            <Text style={styles.fieldLabel}>Nome</Text>
            <TextInput style={styles.input} value={newName} onChangeText={setNewName} placeholder="Es. Google Sheets" placeholderTextColor={Colors.lavenderGrey} />
            <Text style={styles.fieldLabel}>URL</Text>
            <TextInput style={styles.input} value={newUrl} onChangeText={setNewUrl} placeholder="https://..." placeholderTextColor={Colors.lavenderGrey} autoCapitalize="none" />
            <View style={styles.formBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddForm(false)}>
                <Text style={styles.cancelBtnText}>Annulla</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
                <Text style={styles.addBtnText}>Aggiungi</Text>
              </TouchableOpacity>
            </View>
          </GlowCard>
        ) : (
          <TouchableOpacity style={styles.addSourceBtn} onPress={() => setShowAddForm(true)}>
            <Plus size={18} color={Colors.neonMagenta} />
            <Text style={styles.addSourceBtnText}>Aggiungi Fonte</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.sectionTitle}>Esempi</Text>
        {EXAMPLE_CONFIGURATIONS.map((ex, i) => (
          <GlowCard key={i} style={styles.exampleCard}>
            <Text style={styles.exampleName}>{ex.name}</Text>
            <Text style={styles.exampleUrl}>{ex.url}</Text>
            <Text style={styles.exampleDesc}>{ex.description}</Text>
          </GlowCard>
        ))}

        <TouchableOpacity style={styles.refreshBtn} onPress={refreshLineup}>
          <Text style={styles.refreshBtnText}>Ricarica Lineup Ora</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56 },
  title: { color: Colors.softOffWhite, fontSize: 18, fontWeight: '700' },
  sectionTitle: { color: Colors.softOffWhite, fontSize: 16, fontWeight: '700', marginTop: 8 },
  sourceCard: { backgroundColor: Colors.plum, borderRadius: 12, padding: 14, gap: 10 },
  sourceRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sourceInfo: { flex: 1 },
  sourceName: { color: Colors.softOffWhite, fontSize: 14, fontWeight: '600' },
  sourceUrl: { color: Colors.lavenderGrey, fontSize: 11, marginTop: 2 },
  testBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.warmGold + '30', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  testBtnText: { color: Colors.softOffWhite, fontSize: 13 },
  addForm: { backgroundColor: Colors.plum, borderRadius: 12, padding: 16, gap: 8 },
  fieldLabel: { color: Colors.lavenderGrey, fontSize: 13 },
  input: { backgroundColor: Colors.deepBlack, borderRadius: 8, padding: 10, color: Colors.softOffWhite },
  formBtns: { flexDirection: 'row', gap: 10, marginTop: 4 },
  cancelBtn: { flex: 1, padding: 10, alignItems: 'center', borderRadius: 8, borderWidth: 1, borderColor: Colors.plum },
  cancelBtnText: { color: Colors.lavenderGrey },
  addBtn: { flex: 1, padding: 10, alignItems: 'center', borderRadius: 8, backgroundColor: Colors.neonMagenta },
  addBtnText: { color: '#fff', fontWeight: '700' },
  addSourceBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: Colors.neonMagenta, borderRadius: 10, padding: 14, justifyContent: 'center', borderStyle: 'dashed' },
  addSourceBtnText: { color: Colors.neonMagenta, fontWeight: '600' },
  exampleCard: { backgroundColor: Colors.plum, borderRadius: 10, padding: 14 },
  exampleName: { color: Colors.softOffWhite, fontSize: 14, fontWeight: '600' },
  exampleUrl: { color: Colors.lavenderGrey, fontSize: 11, marginTop: 3 },
  exampleDesc: { color: Colors.sandBeige, fontSize: 12, marginTop: 4 },
  refreshBtn: { backgroundColor: Colors.warmGold, padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  refreshBtnText: { color: Colors.deepBlack, fontWeight: '700', fontSize: 15 },
});
