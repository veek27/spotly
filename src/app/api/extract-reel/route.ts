import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || !url.includes("instagram.com")) {
      return NextResponse.json(
        { error: "URL Instagram invalide" },
        { status: 400 }
      );
    }

    // Try to fetch Instagram page and extract meta tags
    const pageData = await fetchInstagramMeta(url);

    return NextResponse.json(pageData);
  } catch (error) {
    console.error("Extract reel error:", error);
    return NextResponse.json(
      { error: "Impossible d'extraire les infos du reel" },
      { status: 500 }
    );
  }
}

async function fetchInstagramMeta(url: string) {
  const result: {
    title?: string;
    description?: string;
    thumbnail?: string;
    author?: string;
  } = {};

  try {
    // Method 1: Try Instagram oEmbed (public, no auth needed for basic info)
    const oembedUrl = `https://www.instagram.com/api/v1/oembed/?url=${encodeURIComponent(url)}`;
    const oembedRes = await fetch(oembedUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      },
    });

    if (oembedRes.ok) {
      const data = await oembedRes.json();
      result.title = data.title || undefined;
      result.author = data.author_name || undefined;
      result.thumbnail = data.thumbnail_url || undefined;

      // The title from oEmbed often contains the caption
      if (data.title) {
        result.description = data.title;
      }
    }
  } catch (e) {
    console.log("oEmbed failed, trying meta tags...", e);
  }

  // Method 2: Fallback - fetch page HTML and parse meta tags
  if (!result.description) {
    try {
      const pageRes = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
          Accept: "text/html",
        },
        redirect: "follow",
      });

      if (pageRes.ok) {
        const html = await pageRes.text();

        // Extract og:title
        const ogTitle = html.match(
          /<meta[^>]*property="og:title"[^>]*content="([^"]*)"[^>]*>/i
        );
        if (ogTitle) result.title = decodeHtml(ogTitle[1]);

        // Extract og:description (usually contains the caption)
        const ogDesc = html.match(
          /<meta[^>]*property="og:description"[^>]*content="([^"]*)"[^>]*>/i
        );
        if (ogDesc) result.description = decodeHtml(ogDesc[1]);

        // Extract og:image (thumbnail)
        const ogImage = html.match(
          /<meta[^>]*property="og:image"[^>]*content="([^"]*)"[^>]*>/i
        );
        if (ogImage) result.thumbnail = ogImage[1];
      }
    } catch (e) {
      console.log("Page fetch failed", e);
    }
  }

  return result;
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
