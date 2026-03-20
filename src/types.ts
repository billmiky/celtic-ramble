export type Screen = 'home' | 'explore' | 'map' | 'detail' | 'cocktail' | 'itinerary' | 'logbook' | 'logistics';

export interface Chapter {
  id: string;
  number: string;
  title: string;
  image: string;
  alt: string;
}

export interface Destination {
  id: string;
  name: string;
  country: 'Scotland' | 'Ireland';
  description: string;
  image: string;
  alt: string;
  linkText: string;
}

export interface ItineraryActivity {
  title: string;
  description: string;
  type: 'activity' | 'drive' | 'stay' | 'plan' | 'celebration' | 'wildlife' | 'festival';
}

export interface ItineraryDay {
  date: string;
  title: string;
  activities: ItineraryActivity[];
}

export interface ItineraryPhase {
  title: string;
  days: ItineraryDay[];
}

export interface WildlifeSighting {
  id: string;
  species: string;
  location: string;
  date: string;
  notes: string;
  image?: string;
}

export interface TidePoolObservation {
  id: string;
  location: string;
  tide: 'Low' | 'Incoming' | 'Outgoing';
  species: string[];
  notes: string;
}

export interface HotelInfo {
  id: string;
  name: string;
  location: string;
  dates: string;
  confirmation: string;
  address: string;
}

export interface TravelInfo {
  type: 'Flight' | 'Car Rental' | 'Train';
  details: string;
  confirmation?: string;
  time?: string;
}
