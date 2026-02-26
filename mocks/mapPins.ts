import { MapPin } from '@/types/festival';


export const mapPins: MapPin[] = [
  // Stages
  { id: 'main-stage', type: 'stage', name: 'Main Stage', location: { x: 50, y: 30 } },
  { id: 'beach-stage', type: 'stage', name: 'Beach Stage', location: { x: 80, y: 60 } },
  { id: 'underground', type: 'stage', name: 'Underground', location: { x: 20, y: 70 } },
  { id: 'chill-zone', type: 'stage', name: 'Chill Zone', location: { x: 60, y: 80 } },


  // Entrances
  { id: 'main-entrance', type: 'entrance', name: 'Main Entrance', location: { x: 50, y: 10 } },
  { id: 'vip-entrance', type: 'entrance', name: 'VIP Entrance', location: { x: 30, y: 15 } },


  // Bars
  { id: 'bar-1', type: 'bar', name: 'Cocktail Bar', location: { x: 40, y: 50 } },
  { id: 'bar-2', type: 'bar', name: 'Beach Bar', location: { x: 75, y: 45 } },
  { id: 'bar-3', type: 'bar', name: 'Underground Bar', location: { x: 25, y: 55 } },


  // Toilets
  { id: 'toilet-1', type: 'toilet', name: 'Toilets', location: { x: 35, y: 40 } },
  { id: 'toilet-2', type: 'toilet', name: 'Toilets', location: { x: 65, y: 65 } },
  { id: 'toilet-3', type: 'toilet', name: 'VIP Toilets', location: { x: 45, y: 25 } },


  // First Aid
  { id: 'firstaid-1', type: 'firstaid', name: 'First Aid', location: { x: 55, y: 45 } },
  { id: 'firstaid-2', type: 'firstaid', name: 'Medical Tent', location: { x: 70, y: 35 } },


  // Info
  { id: 'info-1', type: 'info', name: 'Info Point', location: { x: 45, y: 20 } },
];