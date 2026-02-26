// Sistema QR Code per Spring Break Invasion Festival
// Genera QR code unici per diverse categorie di punti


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


export interface QRCodeConfig {
  festivalId: string;
  secretKey: string;
  baseUrl: string;
}


// Configurazione del festival
export const FESTIVAL_CONFIG: QRCodeConfig = {
  festivalId: 'SBI2026',
  secretKey: 'SpringBreakInvasion2026Croatia',
  baseUrl: 'https://springbreakinvasion.com/qr',
};


// Tipi di QR code disponibili
export const QR_TYPES = {
  // QR Festival (durante l'evento)
  FESTIVAL: {
    MAIN_STAGE: { points: 50, description: 'Main Stage Check-in' },
    BEACH_STAGE: { points: 40, description: 'Beach Stage Check-in' },
    POOL_PARTY: { points: 60, description: 'Pool Party Access' },
    FOOD_COURT: { points: 20, description: 'Food Court Visit' },