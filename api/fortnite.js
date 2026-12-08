export async function GET(request) {
  try {
    const response = await fetch(
      "https://fnterminal.live/api/v1/ecosystem"
    );

    if (!response.ok) {
      return new Response("ERREUR API FORTNITE", {
        status: 502
      });
    }

    const data = await response.json();

    const joueurs = data.now.inClient;

    if (!Number.isFinite(joueurs)) {
      return new Response("DONNEES INVALIDES", {
        status: 502
      });
    }

    return new Response(String(joueurs), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      }
    });

  } catch (error) {
    return new Response("ERREUR SERVEUR", {
      status: 500
    });
  }
}
