import { NextRequest, NextResponse } from "next/server";

// Search for a place using Nominatim (OpenStreetMap) with enriched queries
// This searches for actual restaurants/cafes/bars by name
export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name") || "";
  const cuisine = request.nextUrl.searchParams.get("cuisine") || "";
  const neighborhood = request.nextUrl.searchParams.get("neighborhood") || "";
  const city = request.nextUrl.searchParams.get("city") || "Paris";

  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }

  try {
    // Build search query: "Pizza Popolare restaurant Paris Sentier"
    const queryParts = [name];
    if (cuisine) queryParts.push(cuisine);
    if (neighborhood) queryParts.push(neighborhood);
    queryParts.push(city);
    const query = queryParts.join(" ");

    // Search Nominatim for the place
    const nominatimParams = new URLSearchParams({
      q: query,
      format: "json",
      limit: "3",
      countrycodes: "fr",
      addressdetails: "1",
    });

    const nominatimRes = await fetch(
      `https://nominatim.openstreetmap.org/search?${nominatimParams}`,
      { headers: { "User-Agent": "Spotly/1.0" } }
    );
    const nominatimData = await nominatimRes.json();

    // Also try a more specific search with just the name + city
    const simpleParams = new URLSearchParams({
      q: `${name} ${city}`,
      format: "json",
      limit: "3",
      countrycodes: "fr",
      addressdetails: "1",
    });

    const simpleRes = await fetch(
      `https://nominatim.openstreetmap.org/search?${simpleParams}`,
      { headers: { "User-Agent": "Spotly/1.0" } }
    );
    const simpleData = await simpleRes.json();

    // Merge and deduplicate results
    const allResults = [...nominatimData, ...simpleData];
    const seen = new Set<string>();
    const unique = allResults.filter((r: { place_id: string }) => {
      const id = String(r.place_id);
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });

    // Format results
    const results = unique.slice(0, 3).map((r: {
      lat: string;
      lon: string;
      display_name: string;
      name?: string;
      type?: string;
      address?: {
        road?: string;
        house_number?: string;
        suburb?: string;
        city?: string;
        postcode?: string;
        neighbourhood?: string;
        city_district?: string;
      };
    }) => ({
      lat: parseFloat(r.lat),
      lng: parseFloat(r.lon),
      displayName: r.display_name,
      name: r.name || name,
      type: r.type,
      address: r.address
        ? [
            r.address.house_number,
            r.address.road,
            r.address.postcode,
            r.address.city,
          ]
            .filter(Boolean)
            .join(" ")
        : undefined,
      neighborhood:
        r.address?.suburb ||
        r.address?.neighbourhood ||
        r.address?.city_district ||
        neighborhood ||
        undefined,
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Recherche échouée" },
      { status: 500 }
    );
  }
}
