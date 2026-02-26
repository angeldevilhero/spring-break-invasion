import { TourDate } from '@/types/festival';


export const tourDates: TourDate[] = [
  {
    id: '1',
    city: 'Milano',
    venue: 'Fabrique',
    date: '2025-03-15',
    time: '22:00',
    ticketUrl: 'https://example.com/tickets/milano',
    location: { lat: 45.4642, lng: 9.1900 },
  },
  {
    id: '2',
    city: 'Roma',
    venue: 'Atlantico Live',
    date: '2025-03-18',
    time: '21:30',
    ticketUrl: 'https://example.com/tickets/roma',
    location: { lat: 41.9028, lng: 12.4964 },
  },
  {
    id: '3',
    city: 'Napoli',
    venue: 'Casa della Musica',
    date: '2025-03-22',
    time: '22:00',
    ticketUrl: 'https://example.com/tickets/napoli',
    location: { lat: 40.8518, lng: 14.2681 },
  },
  {
    id: '4',
    city: 'Torino',
    venue: 'Hiroshima Mon Amour',
    date: '2025-03-25',
    time: '23:00',