import { revalidatePath } from "next/cache";
import { STORAGE_BUCKET, STORAGE_PREFIX, slotIds, type SlotId } from "@/config/landing-images";
import { isAdmin } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";

const TYPES: Record<string, string> = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };
const MAX_BYTES = 4 * 1024 * 1024; // límite de Vercel para el cuerpo de la petición: ~4.5 MB

function isSlot(v: unknown): v is SlotId {
  return typeof v === "string" && (slotIds as readonly string[]).includes(v);
}

async function removeSlotFiles(supabase: NonNullable<ReturnType<typeof supabaseAdmin>>, slot: SlotId, keep?: string) {
  const { data } = await supabase.storage.from(STORAGE_BUCKET).list(STORAGE_PREFIX, { limit: 500, search: `${slot}-` });
  const old = (data ?? [])
    .map((o) => `${STORAGE_PREFIX}/${o.name}`)
    .filter((p) => p.startsWith(`${STORAGE_PREFIX}/${slot}-`) && p !== keep);
  if (old.length) await supabase.storage.from(STORAGE_BUCKET).remove(old);
}

/** Sube una imagen nueva para un espacio de la landing. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "No autorizado" }, { status: 401 });
  const supabase = supabaseAdmin();
  if (!supabase) return Response.json({ error: "Supabase no está configurado" }, { status: 503 });

  const form = await req.formData();
  const slot = form.get("slot");
  const file = form.get("file");
  if (!isSlot(slot) || !(file instanceof File)) return Response.json({ error: "Datos inválidos" }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return Response.json({ error: "Formato no permitido. Usa JPG, PNG o WEBP." }, { status: 415 });
  if (file.size > MAX_BYTES) return Response.json({ error: "La imagen pesa demasiado (máximo 4 MB)." }, { status: 413 });

  const path = `${STORAGE_PREFIX}/${slot}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) {
    console.error("Storage upload error:", error.message);
    return Response.json({ error: "No se pudo guardar la imagen." }, { status: 500 });
  }

  await removeSlotFiles(supabase, slot, path);
  revalidatePath("/");
  revalidatePath("/admin/imagenes");
  return Response.json({ ok: true, path });
}

/** Restaura la imagen original de un espacio (borra la subida). */
export async function DELETE(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "No autorizado" }, { status: 401 });
  const supabase = supabaseAdmin();
  if (!supabase) return Response.json({ error: "Supabase no está configurado" }, { status: 503 });

  const slot = new URL(req.url).searchParams.get("slot");
  if (!isSlot(slot)) return Response.json({ error: "Datos inválidos" }, { status: 400 });

  await removeSlotFiles(supabase, slot);
  revalidatePath("/");
  revalidatePath("/admin/imagenes");
  return Response.json({ ok: true });
}
