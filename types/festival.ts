export interface Artist {
  id: string;
  name: string;
  genre: string;
  stage: string;
  day: number;
  startTime: string;
  endTime: string;
  image: string;
  bio: string;
  spotifyUrl?: string;
  instagramUrl?: string;
  isFavorite?: boolean;
}


export interface Stage {
  id: string;
  name: string;
  color: string;
  location: {
    x: number;
    y: number;
  };
}


export interface TourDate {
  id: string;
  city: string;
  venue: string;
  date: string;
  time: string;
  ticketUrl: string;
  location: {
    lat: number;
    lng: number;
  };