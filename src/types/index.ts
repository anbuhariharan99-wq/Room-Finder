export interface Room {
  id: string;
  owner_id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  property_type: string;
  tenant_preference: string;
  bhk_count: number;
  created_at: string;
  updated_at: string;
}

export interface RoomImage {
  id: string;
  room_id: string;
  image_url: string;
  display_order: number;
  created_at: string;
}

export interface RoomWithImages extends Room {
  room_images: RoomImage[];
}

export interface RoomFilter {
  location?: string;
  priceMin?: number;
  priceMax?: number;
  propertyType?: string;
  tenantPreference?: string;
  bhkCount?: number;
  search?: string;
}

export const PROPERTY_TYPES = [
  "1BHK",
  "2BHK",
  "3BHK",
  "4BHK",
  "Studio",
  "Duplex",
];

export const TENANT_PREFERENCES = [
  "Bachelor",
  "Family",
  "Female Only",
  "Any",
];
