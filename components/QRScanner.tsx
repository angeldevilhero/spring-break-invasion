import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { X, Zap, ZapOff } from 'lucide-react-native';
import { Colors } from '@/constants/colors';

interface QRScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
}

export default function QRScanner({ onScan, onClose }: QRScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [flashOn, setFlashOn] = useState(false);

  const handleRequestPermission = useCallback(() => {
    requestPermission();
  }, [requestPermission]);

  useEffect(() => {
    if (!permission?.granted) {
      handleRequestPermission();
    }
  }, [permission, handleRequestPermission]);

  const handleBarCodeScanned = ({ data }: { type: string; data: string }) => {
    if (!scanned) {
      setScanned(true);
      onScan(data);
    }
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Caricamento fotocamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Permesso fotocamera richiesto</Text>
        <TouchableOpacity style={styles.permissionBtn} onPress={handleRequestPermission}>
          <Text style={styles.permissionBtnText}>Concedi Permesso</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeBtnText}>Annulla</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        enableTorch={flashOn}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
      />

      {/* Overlay */}
      <View style={styles.overlay}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
            <X size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>Scansiona QR</Text>
          <TouchableOpacity onPress={() => setFlashOn(!flashOn)} style={styles.iconBtn}>
            {flashOn ? <ZapOff size={24} color="#fff" /> : <Zap size={24} color="#fff" />}
          </TouchableOpacity>
        </View>

        {/* Scanner Frame */}
        <View style={styles.scanArea}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
          <Text style={styles.hint}>
            {scanned ? 'QR scansionato!' : 'Inquadra il QR code'}
          </Text>
        </View>

        {scanned && (
          <TouchableOpacity style={styles.retryBtn} onPress={() => setScanned(false)}>
            <Text style={styles.retryBtnText}>Scansiona di nuovo</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, backgroundColor: Colors.deepBlack, alignItems: 'center', justifyContent: 'center', padding: 24 },
  text: { color: Colors.softOffWhite, fontSize: 16, textAlign: 'center', marginBottom: 16 },
  permissionBtn: { backgroundColor: Colors.neonMagenta, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8, marginBottom: 12 },
  permissionBtnText: { color: '#fff', fontWeight: '700' },
  closeBtn: { padding: 12 },
  closeBtnText: { color: Colors.lavenderGrey },
  overlay: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56, backgroundColor: 'rgba(0,0,0,0.5)' },
  iconBtn: { padding: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  scanArea: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
  scanFrame: { width: 240, height: 240, position: 'relative' },
  corner: { position: 'absolute', width: 30, height: 30, borderColor: Colors.neonMagenta, borderWidth: 3 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  hint: { color: '#fff', fontSize: 15, fontWeight: '600', textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 4 },
  retryBtn: { margin: 24, backgroundColor: Colors.neonMagenta, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 10, alignSelf: 'center' },
  retryBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
