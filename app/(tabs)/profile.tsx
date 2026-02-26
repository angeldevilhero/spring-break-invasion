import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { 
  User, 
  Award, 
  QrCode, 
  Gift, 
  History,
  Settings,
  X,
  Database 
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useFestival } from '@/hooks/festival-store';
import { rewards } from '@/mocks/rewards';
import GlowCard from '@/components/GlowCard';
import QRScanner from '@/components/QRScanner';
import QRGenerator from '@/components/QRGenerator';
import { router } from 'expo-router';


export default function ProfileScreen() {
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const { userPoints, scanQR, redeemReward } = useFestival();


  const handleQRScan = async (qrData: string) => {