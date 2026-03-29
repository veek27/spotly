import { PlaceCategory } from "@/types/place";

interface ExtractedInfo {
  name?: string;
  address?: string;
  category?: PlaceCategory;
  cuisine?: string;
  neighborhood?: string;
  lat?: number;
  lng?: number;
}

const cuisineKeywords: Record<string, string> = {
  italien: "Italien",
  pizza: "Italien",
  pasta: "Italien",
  japonais: "Japonais",
  sushi: "Japonais",
  ramen: "Japonais",
  chinois: "Chinois",
  thai: "Thaï",
  thaï: "Thaï",
  indien: "Indien",
  mexicain: "Mexicain",
  tacos: "Mexicain",
  burger: "Burger",
  libanais: "Libanais",
  grec: "Grec",
  kebab: "Kebab",
  coréen: "Coréen",
  korean: "Coréen",
  vietnamien: "Vietnamien",
  pho: "Vietnamien",
  brunch: "Brunch",
  vegan: "Vegan",
  bio: "Bio",
  gastronomique: "Gastronomique",
  bistrot: "Bistrot",
  brasserie: "Brasserie",
  crêpe: "Crêperie",
  pâtisserie: "Pâtisserie",
};

const categoryKeywords: Record<string, PlaceCategory> = {
  restaurant: "restaurant",
  resto: "restaurant",
  restau: "restaurant",
  café: "cafe",
  cafe: "cafe",
  coffee: "cafe",
  "coffee shop": "cafe",
  bar: "bar",
  cocktail: "bar",
  rooftop: "bar",
  boulangerie: "bakery",
  "pâtisserie": "bakery",
  bakery: "bakery",
};

const parisNeighborhoods = [
  "Marais", "Bastille", "Oberkampf", "Belleville", "Montmartre",
  "Pigalle", "Saint-Germain", "Odéon", "Châtelet", "Opéra",
  "République", "Nation", "Batignolles", "Abbesses", "Canal Saint-Martin",
  "Ménilmontant", "Butte-aux-Cailles", "Bercy", "La Défense",
  "Champs-Élysées", "Trocadéro", "Invalides", "Mouffetard",
  "Sentier", "Étienne Marcel", "Arts et Métiers", "Place de Clichy",
  "Grands Boulevards", "Bonne Nouvelle", "Saint-Paul", "Rambuteau",
];

export function extractFromText(text: string): ExtractedInfo {
  const lower = text.toLowerCase();
  const result: ExtractedInfo = {};

  // Detect category
  for (const [keyword, cat] of Object.entries(categoryKeywords)) {
    if (lower.includes(keyword)) {
      result.category = cat;
      break;
    }
  }

  // Detect cuisine
  for (const [keyword, cuisine] of Object.entries(cuisineKeywords)) {
    if (lower.includes(keyword)) {
      result.cuisine = cuisine;
      break;
    }
  }

  // Detect neighborhood
  for (const neighborhood of parisNeighborhoods) {
    if (lower.includes(neighborhood.toLowerCase())) {
      result.neighborhood = neighborhood;
      break;
    }
  }

  // Try to extract address (pattern: number + rue/avenue/boulevard)
  const addressMatch = text.match(
    /(\d+[\s,]*(?:rue|avenue|av\.|boulevard|bd|place|passage|impasse|quai|allée)[^,.\n]{3,50})/i
  );
  if (addressMatch) {
    result.address = addressMatch[1].trim();
  }

  // Try to extract place name from common patterns in food reel descriptions
  // Stop words that should not be part of a place name
  const stopWords = new Set(["dans", "pour", "avec", "sur", "les", "des", "une", "qui", "est", "pas", "plus", "très", "trop", "bien", "bon", "bonne", "super", "meilleur", "le", "la", "du", "de", "en", "ce", "cette", "son", "sa", "ça", "vraiment"]);

  // Pattern 1: "chez X", "au X", "à la X" — stop at stop words or punctuation
  const chezMatch = text.match(/(?:chez|au|à la|à l')\s+([\wÀ-ü'-]+(?:\s+[\wÀ-ü'-]+){0,4})/i);
  if (chezMatch) {
    // Trim stop words from the end of the name
    const words = chezMatch[1].split(/\s+/);
    const cleanWords: string[] = [];
    for (const w of words) {
      if (stopWords.has(w.toLowerCase())) break;
      cleanWords.push(w);
    }
    if (cleanWords.length > 0) {
      const prefix = chezMatch[0].split(/\s+/)[0]; // "chez", "au", etc.
      result.name = (prefix + " " + cleanWords.join(" "))
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }
  }

  // Pattern 2: Quoted name "Le Bouillon" or «Le Bouillon»
  if (!result.name) {
    const quotedMatch = text.match(/[«""]([A-ZÀ-Ü][\w\sà-ü'-]{2,40})[»""]/);
    if (quotedMatch) {
      result.name = quotedMatch[1].trim();
    }
  }

  // Pattern 3: Name followed by a dash or pipe (common in titles like "Pizza Popolare - Le meilleur resto")
  if (!result.name) {
    const dashMatch = text.match(/^([A-ZÀ-Ü][\w\sà-ü'-]{2,30})\s*[-|–—]/m);
    if (dashMatch) {
      result.name = dashMatch[1].trim();
    }
  }

  // Pattern 4: ALL CAPS name (influencers often write restaurant names in caps)
  if (!result.name) {
    const capsMatch = text.match(/\b([A-ZÀ-Ü]{2,}(?:\s+[A-ZÀ-Ü]{2,}){0,4})\b/);
    if (capsMatch && capsMatch[1].length > 3) {
      result.name = capsMatch[1]
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }
  }

  return result;
}

export async function geocodeAddress(query: string): Promise<{ lat: number; lng: number; displayName: string } | null> {
  try {
    const params = new URLSearchParams({
      q: query,
      format: "json",
      limit: "1",
      countrycodes: "fr",
    });
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?${params}`,
      {
        headers: { "User-Agent": "Spotly/1.0" },
      }
    );
    const data = await res.json();
    if (data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        displayName: data[0].display_name,
      };
    }
  } catch (e) {
    console.error("Geocoding error:", e);
  }
  return null;
}
