import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { X, Flashlight, FlashlightOff } from 'lucide-react-native';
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


  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    if (!scanned) {
      setScanned(true);
      console.log('🔍 QR Scansionato:', { type, data });