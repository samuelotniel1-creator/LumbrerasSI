import { createClient } from "@supabase/supabase-js";
import { communities, otherTask, places, services, timings } from "@/config/site";

const MAX = 120;

function clean(v: unknown, max = MAX): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s && s.length <= max ? s : null;
}

export async function POST(req: Request) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const service = services.find((s) => s.name === body.service);
  const task = clean(body.task);
  const place = clean(body.place);
  const timing = clean(body.timing);
  const community = clean(body.community, 80);
  const comment = typeof body.comment === "string" ? body.comment.trim().slice(0, 500) : "";

  // Solo se aceptan las opciones que ofrece el cuestionario.
  const valid =
    service &&
    task &&
    [...service.tasks, otherTask].includes(task) &&
    place &&
    (places as readonly string[]).includes(place) &&
    timing &&
    (timings as readonly string[]).includes(timing) &&
    community;

  if (!valid) return Response.json({ ok: false, error: "invalid" }, { status: 422 });

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("solicitudes").insert({
    servicio: service.name,
    necesidad: task,
    lugar: place,
    cuando: timing,
    comunidad: community,
    comentario: comment || null,
  });

  if (error) {
    console.error("Supabase insert error:", error.message);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true, known: communities.includes(community) });
}
