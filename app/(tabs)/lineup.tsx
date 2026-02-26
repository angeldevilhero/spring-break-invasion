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


export default function LineupScreen() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { 
    favorites, 
    toggleFavorite, 
    lineup, 
    lineupLoading, 
    lineupError, 
    lastLineupUpdate,
    refreshLineup 
  } = useFestival();


  const filteredLineup = useMemo(() => {
    return lineup
      .filter(artist => artist.day === selectedDay)
      .filter(artist => !selectedStage || artist.stage === selectedStage)