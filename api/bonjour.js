export function GET(request) {
  const url = new URL(request.url);
  const message = url.searchParams.get("message") || "Bonjour";

  return new Response(message + " !", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
