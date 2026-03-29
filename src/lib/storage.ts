import { Place } from "@/types/place";
import { supabase } from "./supabase";

// --- Supabase functions ---

export async function fetchPlaces(): Promise<Place[]> {
  const { data, error } = await supabase
    .from("places")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching places:", error);
    return [];
  }

  return (data || []).map(dbToPlace);
}

export async function savePlaceDB(place: Place, userId: string): Promise<Place | null> {
  const row = placeToDb(place, userId);
  const { data, error } = await supabase
    .from("places")
    .insert(row)
    .select()
    .single();

  if (error) {
    console.error("Error saving place:", error);
    return null;
  }
  return dbToPlace(data);
}

export async function updatePlaceDB(place: Place): Promise<void> {
  const { error } = await supabase
    .from("places")
    .update({
      name: place.name,
      address: place.address,
      category: place.category,
      cuisine: place.cuisine || null,
      neighborhood: place.neighborhood || null,
      reel_url: place.reelUrl || null,
      notes: place.notes || null,
      try_before: place.tryBefore || null,
      status: place.status,
      lat: place.lat || null,
      lng: place.lng || null,
    })
    .eq("id", place.id);

  if (error) console.error("Error updating place:", error);
}

export async function deletePlaceDB(id: string): Promise<void> {
  const { error } = await supabase.from("places").delete().eq("id", id);
  if (error) console.error("Error deleting place:", error);
}

// --- Helpers ---

function dbToPlace(row: Record<string, unknown>): Place {
  return {
    id: row.id as string,
    name: row.name as string,
    address: row.address as string,
    category: row.category as Place["category"],
    cuisine: (row.cuisine as string) || undefined,
    neighborhood: (row.neighborhood as string) || undefined,
    reelUrl: (row.reel_url as string) || undefined,
    notes: (row.notes as string) || undefined,
    tryBefore: (row.try_before as string) || undefined,
    status: (row.status as Place["status"]) || "to_try",
    lat: row.lat as number | undefined,
    lng: row.lng as number | undefined,
    createdAt: row.created_at as string,
  };
}

function placeToDb(place: Place, userId: string) {
  return {
    id: place.id,
    user_id: userId,
    name: place.name,
    address: place.address,
    category: place.category,
    cuisine: place.cuisine || null,
    neighborhood: place.neighborhood || null,
    reel_url: place.reelUrl || null,
    notes: place.notes || null,
    try_before: place.tryBefore || null,
    status: place.status,
    lat: place.lat || null,
    lng: place.lng || null,
    created_at: place.createdAt,
  };
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// Keep old localStorage functions for backward compat during migration
const STORAGE_KEY = "reelsaver_places";

export function getPlaces(): Place[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function savePlace(place: Place): void {
  const places = getPlaces();
  places.unshift(place);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
}
