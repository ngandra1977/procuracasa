import { zones } from "./properties";
import { database } from "./server";

export function validPage(page: unknown): page is string {
  return typeof page === "string" && (page === "home" || page === "other" ||
    zones.some(z=>z.slug === page) || /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(page));
}
export async function record(request: Request, page: unknown, action: string) {
  const h = request.headers;
  if (!validPage(page) || h.get("dnt")==="1" || h.get("sec-gpc")==="1" ||
      /bot|crawler|spider|preview|facebookexternalhit/i.test(h.get("user-agent") || "")) return;
  await database("/rest/v1/rpc/record_activity", {
    method:"POST", signal: AbortSignal.timeout(1800),
    body:JSON.stringify({page_key:page,event_name:action})
  });
}
