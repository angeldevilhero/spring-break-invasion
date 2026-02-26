import { QRReward } from '@/types/festival';

export const rewards: QRReward[] = [
  {
    id: '1',
    name: 'Festival T-Shirt',
    description: 'Maglietta ufficiale Spring Break Invasion 2026',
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
    id: '5',
    name: 'Drink Token x5',
    description: '5 token per drink gratuiti ai bar del festival',
    pointsCost: 100,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400',
    available: true,
  },
  {
    id: '6',
    name: 'Photo Package',
    description: 'Accesso alle foto ufficiali del festival con te',
    pointsCost: 300,
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400',
    available: true,
  },
];
