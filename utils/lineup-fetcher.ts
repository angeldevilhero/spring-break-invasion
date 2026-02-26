import { Artist } from '@/types/festival';
import { lineup as fallbackLineup } from '@/mocks/lineup';

const SPREADSHEET_ID = '1ISg8-2-uM7fCstiBFjh4yV0SuCepzZYoLHDLwdxuwzA';

const GOOGLE_SHEETS_URLS = [
  `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&gid=0`,
  `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv`,
  `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/pub?output=csv`,
];

function parseCSVLineup(csvText: string): Artist[] {
  const lines = csvText.split('\n').filter(Boolean);
  if (lines.length < 2) return [];

  const artists: Artist[] = [];
  // Skip header row
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.replace(/"/g, '').trim());
    if (cols.length < 8) continue;
    try {
      artists.push({
        id: cols[0] || String(i),
        name: cols[1],
        genre: cols[2],
        stage: cols[3],
        day: parseInt(cols[4]) || 1,
        startTime: cols[5],
        endTime: cols[6],
        image: cols[7] || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
        bio: cols[8] || '',
        spotifyUrl: cols[9] || undefined,
        instagramUrl: cols[10] || undefined,
      });
    } catch {
      // skip malformed row
    }
  }
  return artists;
}

export async function fetchLineupFromExternal(): Promise<Artist[]> {
  for (const url of GOOGLE_SHEETS_URLS) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) continue;
      const text = await response.text();
      const artists = parseCSVLineup(text);
      if (artists.length > 0) {
        console.log(`✅ Lineup caricata: ${artists.length} artisti`);
        return artists;
      }
    } catch (err) {
      console.log(`⚠️ Fonte non disponibile: ${url}`);
    }
  }
  console.log('📱 Usando lineup locale');
  return fallbackLineup;
}

// These functions are used by lineup-config screen
let lineupSources = [
  { id: 'google-sheets', name: 'Google Sheets', url: GOOGLE_SHEETS_URLS[0], enabled: true, type: 'json' as const },
];

export function getLineupSources() {
  return lineupSources;
}

export function toggleLineupSource(id: string) {
  lineupSources = lineupSources.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s);
  return lineupSources;
}

export function addLineupSource(source: { name: string; url: string; type: string }) {
  const newSource = { ...source, id: `custom-${Date.now()}`, enabled: true, type: source.type as any };
  lineupSources = [...lineupSources, newSource];
  return lineupSources;
}

export async function testLineupSource(url: string): Promise<{ success: boolean; message: string; count: number }> {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return { success: false, message: `HTTP ${response.status}`, count: 0 };
    const text = await response.text();
    const artists = parseCSVLineup(text);
    return { success: true, message: `Connesso! ${artists.length} artisti trovati`, count: artists.length };
  } catch (err) {
    return { success: false, message: 'Impossibile raggiungere la fonte', count: 0 };
  }
}

export const EXAMPLE_CONFIGURATIONS = [
  {
    name: 'Google Sheets CSV',
    url: 'https://docs.google.com/spreadsheets/d/ID/export?format=csv',
    type: 'json',
    description: 'Pubblica il tuo Google Sheet come CSV',
  },
  {
    name: 'JSON API',
    url: 'https://tuosito.com/api/lineup.json',
    type: 'api',
    description: 'API REST che restituisce array di artisti',
  },
];
