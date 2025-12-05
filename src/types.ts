export interface Property {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  type: 'hotel' | 'apartment' | 'resort' | 'villa' | 'hostel';
  rating: number;
  reviewCount: number;
  price: number;
  currency: string;
  image: string;
  images: string[];
  amenities: string[];
  description: string;
  featured: boolean;
  freeBreakfast: boolean;
  freeCancellation: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface SearchFilters {
  location: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  minRating: number;
}

export interface Booking {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: {
    adults: number;
    children: number;
  };
  rooms: number;
  totalPrice: number;
}
