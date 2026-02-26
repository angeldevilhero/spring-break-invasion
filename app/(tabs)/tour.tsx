import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';


import { Calendar, MapPin, ExternalLink, List, Map } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { tourDates } from '@/mocks/tour';
import GlowCard from '@/components/GlowCard';


export default function TourScreen() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');


  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  };


  const openTickets = (url: string) => {
    Linking.openURL(url);
  };


  const openMaps = (lat: number, lng: number, venue: string) => {
    const url = `https://maps.google.com/?q=${lat},${lng}`;
    Linking.openURL(url);
  };

