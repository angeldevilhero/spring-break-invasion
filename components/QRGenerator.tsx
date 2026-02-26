import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { X, QrCode, Copy, TestTube } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { 
  SAMPLE_QR_CODES, 
  createCustomQRCode, 
  decodeQRCode, 
  QR_TYPES,
  printTestQRCodes 
} from '@/utils/qr-system';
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