import { Platform } from 'react-native';
import { Artist, Stage } from '@/types/festival';
import { lineup as fallbackLineup, stages } from '@/mocks/lineup';


// Configurazione per diverse fonti esterne
interface LineupSource {
  type: 'api' | 'scraping' | 'rss' | 'json';
  url: string;
  headers?: Record<string, string>;
  parser: (data: any) => Artist[];
  enabled: boolean;
}


// Configurazioni per diverse fonti
const CORS_PROXIES = [
  (url: string) => `https://corsproxy.org/?${encodeURIComponent(url)}`,
  (url: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url: string) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
];


function getCorsUrl(url: string, proxyIndex = 0): string {
  if (Platform.OS === 'web') {
    const proxy = CORS_PROXIES[proxyIndex % CORS_PROXIES.length];
    return proxy(url);
  }
  return url;
}


const SPREADSHEET_ID = '1ISg8-2-uM7fCstiBFjh4yV0SuCepzZYoLHDLwdxuwzA';


const GOOGLE_SHEETS_URLS = [
  `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&gid=0`,
  `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv`,
  `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/pub?output=csv`,
];

