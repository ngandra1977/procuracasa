import { authorized } from "@/lib/auth";
import { database } from "@/lib/server";
import { rateLimited } from "@/lib/rate-limit";
import { record, validPage } from "@/lib/activity";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return new Response(null,{status:403});
  if (rateLimited(request,"activity",120)) return new Response(null,{status:429});
  const body = await request.json().catch(()=>null);
  if (!validPage(body?.page) || !["view","phone","whatsapp","share","copy"].includes(body?.action))
    return new Response(null,{status:400});
  try {
    await record(request,body.page,body.action);
    return new Response(null,{status:204});
  } catch {
    return new Response(null,{status:503});
  }
}

export async function GET() {
  if (!(await authorized())) return new Response(null,{status:401});
  try {
    const result = await database("/rest/v1/rpc/activity_summary",{method:"POST",body:"{}"});
    return Response.json(await result.json(),{headers:{"Cache-Control":"private, no-store"}});
  } catch {
    return new Response(null,{status:503});
  }
}
