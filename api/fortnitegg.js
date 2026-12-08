export async function GET() {
  try {
    const response = await fetch(
      "https://fortnite.gg/player-count",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "text/html"
        },
        cache: "no-store"
      }
    );

    if (!response.ok) {
      return new Response("ERREUR FORTNITE.GG", {
        status: 502
      });
    }

    const html = await response.text();

    const text = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;|&#160;/g, " ")
      .replace(/\s+/g, " ");

    const match = text.match(/([\d,]+)\s+Online now/i);

    if (!match) {
      return new Response("COMPTEUR INTROUVABLE", {
        status: 502
      });
    }

    const players = Number(match[1].replace(/,/g, ""));

    return new Response(String(players), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {
    return new Response("ERREUR SERVEUR", {
      status: 500
    });
  }
}
