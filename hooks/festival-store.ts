import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { UserPoints, QRReward, Artist } from '@/types/festival';
import { decodeQRCode, validateQRCode, QRCodeData } from '@/utils/qr-system';
import { fetchLineupFromExternal } from '@/utils/lineup-fetcher';


export const [FestivalProvider, useFestival] = createContextHook(() => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userPoints, setUserPoints] = useState<UserPoints>({ total: 0, history: [] });
  const [scannedQRs, setScannedQRs] = useState<Set<string>>(new Set());
  const [userQRHistory, setUserQRHistory] = useState<Map<string, { lastScan: number; scanCount: number }>>(new Map());
  const [lineup, setLineup] = useState<Artist[]>([]);
  const [lineupLoading, setLineupLoading] = useState<boolean>(false);
  const [lineupError, setLineupError] = useState<string | null>(null);
  const [lastLineupUpdate, setLastLineupUpdate] = useState<number>(0);


  useEffect(() => {
    loadStoredData();
    loadLineup();
  }, []);


  const loadLineup = async (forceRefresh = false) => {
    const now = Date.now();
    const cacheExpiry = 30 * 60 * 1000; // 30 minuti
    
    // Controlla se abbiamo dati in cache e non sono scaduti
    if (!forceRefresh && lineup.length > 0 && (now - lastLineupUpdate) < cacheExpiry) {
      console.log('📱 Usando lineup dalla cache');
      return;
    }


    setLineupLoading(true);
    setLineupError(null);
    
    try {