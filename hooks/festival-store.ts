import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback } from 'react';
import { UserPoints, QRReward, Artist } from '@/types/festival';
import { decodeQRCode, validateQRCode } from '@/utils/qr-system';
import { fetchLineupFromExternal } from '@/utils/lineup-fetcher';

const STORAGE_KEYS = {
  FAVORITES: 'festival_favorites',
  USER_POINTS: 'festival_user_points',
  SCANNED_QRS: 'festival_scanned_qrs',
  QR_HISTORY: 'festival_qr_history',
};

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

  const loadStoredData = async () => {
    try {
      const [favData, pointsData, scannedData, historyData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.FAVORITES),
        AsyncStorage.getItem(STORAGE_KEYS.USER_POINTS),
        AsyncStorage.getItem(STORAGE_KEYS.SCANNED_QRS),
        AsyncStorage.getItem(STORAGE_KEYS.QR_HISTORY),
      ]);

      if (favData) setFavorites(JSON.parse(favData));
      if (pointsData) setUserPoints(JSON.parse(pointsData));
      if (scannedData) setScannedQRs(new Set(JSON.parse(scannedData)));
      if (historyData) setUserQRHistory(new Map(JSON.parse(historyData)));
    } catch (err) {
      console.error('Errore caricamento dati:', err);
    }
  };

  const loadLineup = useCallback(async (forceRefresh = false) => {
    const now = Date.now();
    const cacheExpiry = 30 * 60 * 1000;

    if (!forceRefresh && lineup.length > 0 && (now - lastLineupUpdate) < cacheExpiry) {
      return;
    }

    setLineupLoading(true);
    setLineupError(null);

    try {
      const artists = await fetchLineupFromExternal();
      setLineup(artists);
      setLastLineupUpdate(Date.now());
    } catch (err) {
      setLineupError('Impossibile caricare il lineup. Prova a ricaricare.');
    } finally {
      setLineupLoading(false);
    }
  }, [lineup.length, lastLineupUpdate]);

  const refreshLineup = useCallback(() => loadLineup(true), [loadLineup]);

  const toggleFavorite = useCallback(async (artistId: string) => {
    setFavorites(prev => {
      const updated = prev.includes(artistId)
        ? prev.filter(id => id !== artistId)
        : [...prev, artistId];
      AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const scanQR = useCallback(async (qrString: string): Promise<{ success: boolean; message: string; points?: number }> => {
    const qrData = decodeQRCode(qrString);

    if (!qrData) {
      return { success: false, message: 'QR non riconosciuto' };
    }

    const validation = validateQRCode(qrData, userQRHistory);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    // Update points
    const newEntry = {
      id: `${qrData.id}-${Date.now()}`,
      points: qrData.points,
      description: qrData.description,
      timestamp: Date.now(),
      type: 'earned' as const,
    };

    const updatedPoints: UserPoints = {
      total: userPoints.total + qrData.points,
      history: [newEntry, ...userPoints.history],
    };

    // Update QR history
    const currentHistory = userQRHistory.get(qrData.id) ?? { lastScan: 0, scanCount: 0 };
    const updatedQRHistory = new Map(userQRHistory);
    updatedQRHistory.set(qrData.id, {
      lastScan: Date.now(),
      scanCount: currentHistory.scanCount + 1,
    });

    setUserPoints(updatedPoints);
    setScannedQRs(prev => new Set([...prev, qrData.id]));
    setUserQRHistory(updatedQRHistory);

    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEYS.USER_POINTS, JSON.stringify(updatedPoints)),
      AsyncStorage.setItem(STORAGE_KEYS.SCANNED_QRS, JSON.stringify([...scannedQRs, qrData.id])),
      AsyncStorage.setItem(STORAGE_KEYS.QR_HISTORY, JSON.stringify([...updatedQRHistory.entries()])),
    ]);

    return { success: true, message: `+${qrData.points} punti! ${qrData.description}`, points: qrData.points };
  }, [userPoints, userQRHistory, scannedQRs]);

  const redeemReward = useCallback(async (reward: QRReward): Promise<{ success: boolean; message: string }> => {
    if (!reward.available) {
      return { success: false, message: 'Premio non disponibile' };
    }
    if (userPoints.total < reward.pointsCost) {
      return { success: false, message: `Punti insufficienti. Ti servono ${reward.pointsCost - userPoints.total} punti in più` };
    }

    const newEntry = {
      id: `redeem-${reward.id}-${Date.now()}`,
      points: -reward.pointsCost,
      description: `Premio riscattato: ${reward.name}`,
      timestamp: Date.now(),
      type: 'redeemed' as const,
    };

    const updatedPoints: UserPoints = {
      total: userPoints.total - reward.pointsCost,
      history: [newEntry, ...userPoints.history],
    };

    setUserPoints(updatedPoints);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_POINTS, JSON.stringify(updatedPoints));

    return { success: true, message: `Hai riscattato: ${reward.name}! Mostra questo messaggio allo staff.` };
  }, [userPoints]);

  return {
    favorites,
    toggleFavorite,
    userPoints,
    scanQR,
    redeemReward,
    scannedQRs,
    lineup,
    lineupLoading,
    lineupError,
    lastLineupUpdate,
    refreshLineup,
  };
});
