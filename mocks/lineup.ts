import { Artist, Stage } from '@/types/festival';


export const stages: Stage[] = [
  { id: 'main', name: 'Main Stage', color: '#FD34B1', location: { x: 50, y: 30 } },
  { id: 'beach', name: 'Beach Stage', color: '#CE1995', location: { x: 80, y: 60 } },
  { id: 'underground', name: 'Underground', color: '#D3AF59', location: { x: 20, y: 70 } },
  { id: 'chill', name: 'Chill Zone', color: '#8E81A6', location: { x: 60, y: 80 } },
];


export const lineup: Artist[] = [
  // Day 1
  {
    id: '1',
    name: 'David Guetta',
    genre: 'EDM',
    stage: 'main',
    day: 1,
    startTime: '23:00',
    endTime: '01:00',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    bio: 'French DJ and music producer, one of the most successful DJs worldwide.',
    spotifyUrl: 'https://open.spotify.com/artist/1Cs0zKBU1kc0i8ypK3B9ai',
    instagramUrl: 'https://instagram.com/davidguetta',
  },
  {
    id: '2',
    name: 'Amelie Lens',
    genre: 'Techno',
    stage: 'underground',
    day: 1,
    startTime: '22:00',
    endTime: '23:30',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400',
    bio: 'Belgian techno DJ and producer, known for her powerful and energetic sets.',
  },
  {