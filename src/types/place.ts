export type PlaceCategory =
  | "restaurant"
  | "cafe"
  | "bar"
  | "bakery"
  | "other";

export type PlaceStatus = "to_try" | "tried" | "favorite";

export interface Place {
  id: string;
  name: string;
  address: string;
  category: PlaceCategory;
  cuisine?: string;
  neighborhood?: string;
  status: PlaceStatus;
  reelUrl?: string;
  imageUrl?: string;
  notes?: string;
  tryBefore?: string; // ISO date
  createdAt: string;
  lat?: number;
  lng?: number;
}
