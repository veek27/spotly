import { NextRequest, NextResponse } from "next/server";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

export async function POST(request: NextRequest) {
  try {
    const { url, text } = await request.json();

    // Step 1: Try to get info from Instagram oEmbed
    let caption = text || "";
    let author = "";
    let thumbnail = "";

    if (url && url.includes("instagram.com")) {
      try {
        const oembedUrl = `https://www.instagram.com/api/v1/oembed/?url=${encodeURIComponent(url)}`;
        const oembedRes = await fetch(oembedUrl, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
          },
        });
        if (oembedRes.ok) {
          const data = await oembedRes.json();
          if (data.title) caption = caption + " " + data.title;
          if (data.author_name) author = data.author_name;
          if (data.thumbnail_url) thumbnail = data.thumbnail_url;
        }
      } catch (e) {
        console.log("oEmbed failed:", e);
      }
    }

    // Step 2: Try to fetch the Instagram page meta tags for more info
    if (url && url.includes("instagram.com")) {
      try {
        const pageRes = await fetch(url, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
            Accept: "text/html,application/xhtml+xml",
          },
          redirect: "follow",
        });
        if (pageRes.ok) {
          const html = await pageRes.text();
          const ogDesc = html.match(
            /<meta[^>]*property="og:description"[^>]*content="([^"]*)"[^>]*>/i
          );
          if (ogDesc && ogDesc[1]) {
            caption = caption + " " + decodeHtml(ogDesc[1]);
          }
          const ogTitle = html.match(
            /<meta[^>]*property="og:title"[^>]*content="([^"]*)"[^>]*>/i
          );
          if (ogTitle && ogTitle[1]) {
            caption = caption + " " + decodeHtml(ogTitle[1]);
          }
        }
      } catch (e) {
        console.log("Page fetch failed:", e);
      }
    }

    // Step 3: Use Claude to analyze, identify the restaurant, and provide ALL details
    const prompt = buildPrompt(url, caption, author);
    const extracted = await callClaude(prompt);

    if (!extracted) {
      return NextResponse.json({
        name: "",
        address: "",
        category: "restaurant",
        cuisine: "",
        neighborhood: "",
        thumbnail,
        source: "none",
      });
    }

    // Step 4: Geocode the result
    let lat: number | undefined;
    let lng: number | undefined;

    const geoQuery = extracted.address
      ? extracted.address
      : extracted.name
      ? `${extracted.name} restaurant Paris`
      : "";

    if (geoQuery) {
      try {
        const params = new URLSearchParams({
          q: geoQuery,
          format: "json",
          limit: "1",
          countrycodes: "fr",
          addressdetails: "1",
        });
        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/search?${params}`,
          { headers: { "User-Agent": "Spotly/1.0" } }
        );
        const geoData = await geoRes.json();
        if (geoData.length > 0) {
          lat = parseFloat(geoData[0].lat);
          lng = parseFloat(geoData[0].lon);
          if (!extracted.address && geoData[0].display_name) {
            extracted.address = geoData[0].display_name
              .split(",")
              .slice(0, 3)
              .join(",")
              .trim();
          }
          // Get neighborhood from geo data if not already set
          if (!extracted.neighborhood && geoData[0].address) {
            extracted.neighborhood =
              geoData[0].address.suburb ||
              geoData[0].address.neighbourhood ||
              geoData[0].address.city_district ||
              "";
          }
        }
      } catch (e) {
        console.log("Geocode failed:", e);
      }
    }

    return NextResponse.json({
      ...extracted,
      lat,
      lng,
      thumbnail,
      source: "claude",
    });
  } catch (error) {
    console.error("Smart extract error:", error);
    return NextResponse.json(
      { error: "Extraction échouée" },
      { status: 500 }
    );
  }
}

function buildPrompt(url: string, caption: string, author: string): string {
  return `Tu es un expert food/restaurant qui aide à identifier des restaurants à partir de reels Instagram.

INFORMATIONS DISPONIBLES :
- URL du reel : ${url || "non disponible"}
- Auteur du reel (souvent un influenceur, PAS le restaurant) : ${author || "non disponible"}
- Description/caption extraite : ${caption || "non disponible"}

MISSION : Identifie le restaurant/café/bar mentionné dans ce reel.

INSTRUCTIONS IMPORTANTES :
1. L'auteur est généralement un INFLUENCEUR FOOD, pas le restaurant. Ne confonds pas les deux.
2. Si la caption mentionne un lieu, un @ de restaurant, ou un nom de resto, c'est ça qu'il faut extraire.
3. Utilise tes connaissances pour enrichir : si tu reconnais le restaurant, donne l'adresse complète, le type de cuisine, le quartier, etc.
4. Si tu reconnais des indices (tag d'un restaurant, mention d'un quartier, type de plat), utilise-les pour identifier le lieu.
5. Remplis TOUS les champs au maximum. Ne laisse des champs vides que si tu n'as vraiment aucune info.
6. Pour le champ "notes", mets des infos utiles : spécialités recommandées, fourchette de prix, ambiance, ce qui est montré dans le reel.

Réponds UNIQUEMENT en JSON valide, sans markdown, sans backticks :
{
  "name": "Nom exact du restaurant/café/bar",
  "address": "Adresse complète avec numéro, rue, code postal, ville",
  "category": "restaurant" ou "cafe" ou "bar" ou "bakery" ou "other",
  "cuisine": "Type de cuisine (ex: Italien, Japonais, Français, Libanais, Brunch, etc.)",
  "neighborhood": "Quartier (ex: Marais, Montmartre, Bastille, etc.)",
  "notes": "Infos utiles : spécialités, prix moyen, ambiance, ce qui est recommandé..."
}`;
}

async function callClaude(prompt: string): Promise<{
  name: string;
  address: string;
  category: string;
  cuisine: string;
  neighborhood: string;
  notes: string;
} | null> {
  if (!ANTHROPIC_API_KEY) {
    console.error("No Anthropic API key");
    return null;
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 800,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Claude API error:", err);
      return null;
    }

    const data = await res.json();
    const text = data.content[0]?.text;

    if (!text) return null;

    // Parse JSON response - handle various formats
    const cleaned = text
      .trim()
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "");
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Claude call failed:", e);
    return null;
  }
}

function decodeHtml(html: string): string {
  return html
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#xA;/g, "\n");
}
