import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
} from 'react-native';
import { 
  Settings, 
  Plus, 
  TestTube, 
  Globe, 
  Database, 
  Code, 
  CheckCircle, 
  XCircle,
  ArrowLeft 
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { 
  getLineupSources, 
  toggleLineupSource, 
  addLineupSource, 
  testLineupSource,
  EXAMPLE_CONFIGURATIONS 
} from '@/utils/lineup-fetcher';
import { useFestival } from '@/hooks/festival-store';
import GlowCard from '@/components/GlowCard';
import { router } from 'expo-router';


export default function LineupConfigScreen() {
  const [sources, setSources] = useState(getLineupSources());