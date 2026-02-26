import { QRReward } from '@/types/festival';


export const rewards: QRReward[] = [
  {
    id: '1',
    name: 'Festival T-Shirt',
    description: 'Maglietta ufficiale Spring Break Invasion 2025',
    pointsCost: 200,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    available: true,
  },
  {
    id: '2',
    name: 'VIP Upgrade',
    description: 'Upgrade a VIP per il prossimo giorno del festival',
    pointsCost: 500,
    image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400',
    available: true,
  },
  {
    id: '3',
    name: 'Meet & Greet',
    description: 'Incontro esclusivo con uno degli artisti headliner',
    pointsCost: 1000,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    available: false,
  },
  {
    id: '4',
    name: 'Festival Cap',
    description: 'Cappellino ufficiale del festival',
    pointsCost: 150,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400',
    available: true,
  },
  {