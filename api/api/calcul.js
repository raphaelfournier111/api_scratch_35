export function GET(request) {
  const url = new URL(request.url);

  const aParam = url.searchParams.get("a");
  const bParam = url.searchParams.get("b");
  const op = url.searchParams.get("op");

  const a = Number(aParam);
  const b = Number(bParam);

  if (aParam === null || bParam === null ||
      aParam.trim() === "" || bParam.trim() === "" ||
      !Number.isFinite(a) || !Number.isFinite(b)) {
    return new Response("ERREUR : nombres invalides", {
      status: 400
    });
  }

  let result;

  switch (op) {
    case "add":
      result = a + b;
      break;

    case "subtract":
      result = a - b;
      break;

    case "multiply":
      result = a * b;
      break;

    case "divide":
      if (b === 0) {
        return new Response("ERREUR : division par zéro");
      }
      result = a / b;
      break;

    default:
      return new Response("ERREUR : opération inconnue");
  }

  return new Response(String(result), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
