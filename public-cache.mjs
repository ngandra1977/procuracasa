// Only anonymous HTML navigations to known public pages are shared.
const pages = /^\/(?:ferramentas(?:\/(?:seguros|custos-compra|prestacao-credito|documentos|checklist-visita))?|privacidade|termos|imoveis\/[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})?$/;
export async function publicPage(request, cache, context, render) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/(en|es|fr|de)(?=\/|$)/, "") || "/";
  const h = request.headers;
  if (request.method !== "GET" || url.search || !pages.test(path) ||
      !h.get("accept")?.includes("text/html") ||
      ["cookie", "authorization", "range", "rsc", "next-action", "next-router-state-tree", "next-router-prefetch"].some(k => h.has(k))) {
    return render(request);
  }
  // Rebuild requests so forwarded headers and client router state cannot affect shared HTML.
  const clean = new Request(url, {headers: {accept: "text/html"}});
  const key = new Request(url.origin + url.pathname + "?pc-html=v1");
  const hit = await cache.match(key).catch(() => undefined);
  const response = hit || await render(clean);
  if (response.status !== 200 || response.headers.has("set-cookie") ||
      !response.headers.get("content-type")?.startsWith("text/html")) return response;
  if (!hit) {
    const copy = new Response(response.clone().body, response);
    copy.headers.set("Cache-Control", "public, max-age=60");
    context.waitUntil(cache.put(key, copy).catch(() => {}));
  }
  const result = new Response(response.body, response);
  result.headers.set("Cache-Control", "private, no-store");
  result.headers.set("X-PC-Cache", hit ? "HIT" : "MISS");
  return result;
}
