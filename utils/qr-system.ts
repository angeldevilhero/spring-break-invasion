export interface QRCodeData {
  id: string;
  type: 'FESTIVAL' | 'TOUR' | 'SPECIAL' | 'VIP' | 'SPONSOR';
  location: string;
  points: number;
  description: string;
  validFrom: string;
  validUntil: string;
  maxScansPerUser: number;
  cooldownMinutes: number;
}

export const FESTIVAL_CONFIG = {
  festivalId: 'SBI2026',
  secretKey: 'SpringBreakInvasion2026Croatia',
  baseUrl: 'https://springbreakinvasion.com/qr',
};

export const QR_TYPES = {
  FESTIVAL: {
    MAIN_STAGE:   { points: 50,  description: 'Main Stage Check-in' },
    BEACH_STAGE:  { points: 40,  description: 'Beach Stage Check-in' },
    POOL_PARTY:   { points: 60,  description: 'Pool Party Access' },
    FOOD_COURT:   { points: 20,  description: 'Food Court Visit' },
    UNDERGROUND:  { points: 45,  description: 'Underground Check-in' },
  },
  TOUR: {
    VENUE:        { points: 30,  description: 'Tour Date Check-in' },
    VIP_AREA:     { points: 70,  description: 'VIP Area Access' },
  },
  SPECIAL: {
    DAILY_BONUS:  { points: 100, description: 'Daily Bonus' },
    EARLY_BIRD:   { points: 150, description: 'Early Bird Bonus' },
  },
  VIP: {
    WRISTBAND:    { points: 200, description: 'VIP Wristband Scan' },
  },
  SPONSOR: {
    BOOTH:        { points: 25,  description: 'Sponsor Booth Visit' },
  },
};

export const SAMPLE_QR_CODES: Record<string, QRCodeData> = {
  'SBI2026-MAIN-001': {
    id: 'SBI2026-MAIN-001',
    type: 'FESTIVAL',
    location: 'Main Stage',
    points: 50,
    description: 'Main Stage Check-in',
    validFrom: '2026-04-24T00:00:00',
    validUntil: '2026-04-26T23:59:59',
    maxScansPerUser: 3,
    cooldownMinutes: 60,
  },
  'SBI2026-BEACH-001': {
    id: 'SBI2026-BEACH-001',
    type: 'FESTIVAL',
    location: 'Beach Stage',
    points: 40,
    description: 'Beach Stage Check-in',
    validFrom: '2026-04-24T00:00:00',
    validUntil: '2026-04-26T23:59:59',
    maxScansPerUser: 3,
    cooldownMinutes: 60,
  },
  'SBI2026-VIP-001': {
    id: 'SBI2026-VIP-001',
    type: 'VIP',
    location: 'VIP Area',
    points: 200,
    description: 'VIP Wristband Scan',
    validFrom: '2026-04-24T00:00:00',
    validUntil: '2026-04-26T23:59:59',
    maxScansPerUser: 1,
    cooldownMinutes: 0,
  },
};

export function decodeQRCode(qrString: string): QRCodeData | null {
  try {
    // Try direct lookup
    if (SAMPLE_QR_CODES[qrString]) {
      return SAMPLE_QR_CODES[qrString];
    }
    // Try JSON parse
    const parsed = JSON.parse(qrString);
    if (parsed.id && parsed.type && parsed.points) {
      return parsed as QRCodeData;
    }
    return null;
  } catch {
    return null;
  }
}

export function validateQRCode(
  qrData: QRCodeData,
  userHistory: Map<string, { lastScan: number; scanCount: number }>
): { valid: boolean; message: string } {
  const now = Date.now();
  const validFrom = new Date(qrData.validFrom).getTime();
  const validUntil = new Date(qrData.validUntil).getTime();

  if (now < validFrom) return { valid: false, message: 'QR non ancora attivo' };
  if (now > validUntil) return { valid: false, message: 'QR scaduto' };

  const history = userHistory.get(qrData.id);
  if (history) {
    if (history.scanCount >= qrData.maxScansPerUser) {
      return { valid: false, message: 'Hai già scansionato questo QR il numero massimo di volte' };
    }
    const cooldownMs = qrData.cooldownMinutes * 60 * 1000;
    if (now - history.lastScan < cooldownMs) {
      const minutesLeft = Math.ceil((cooldownMs - (now - history.lastScan)) / 60000);
      return { valid: false, message: `Riprova tra ${minutesLeft} minuti` };
    }
  }

  return { valid: true, message: 'QR valido!' };
}

export function createCustomQRCode(
  type: keyof typeof QR_TYPES,
  subtype: string,
  location: string,
  customPoints?: number
): string {
  const typeConfig = (QR_TYPES[type] as any)[subtype];
  const points = customPoints ?? typeConfig?.points ?? 10;
  const data: QRCodeData = {
    id: `CUSTOM-${Date.now()}`,
    type,
    location,
    points,
    description: typeConfig?.description ?? 'Custom QR',
    validFrom: new Date().toISOString(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    maxScansPerUser: 5,
    cooldownMinutes: 30,
  };
  return JSON.stringify(data);
}

export function printTestQRCodes(): void {
  console.log('=== QR Codes di Test ===');
  Object.entries(SAMPLE_QR_CODES).forEach(([key, data]) => {
    console.log(`${key}: ${data.points} punti - ${data.description}`);
  });
}
