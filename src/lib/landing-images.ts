import "server-only";
import {
  STORAGE_BUCKET,
  STORAGE_PREFIX,
  imageSlots,
  slotIds,
  type LandingImages,
  type ResolvedImage,
  type SlotId,
} from "@/config/landing-images";
import { supabaseAdmin } from "./supabase-admin";

/** Archivos subidos: landing/<slot>-<timestamp>.<ext>. Gana el más reciente de cada espacio. */
export async function listCustomImages(): Promise<Partial<Record<SlotId, string>>> {
  const supabase = supabaseAdmin();
  if (!supabase) return {};
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .list(STORAGE_PREFIX, { limit: 500, sortBy: { column: "name", order: "desc" } });
  if (error || !data) {
    if (error) console.error("Storage list error:", error.message);
    return {};
  }

  const latest: Partial<Record<SlotId, { path: string; ts: number }>> = {};
  for (const obj of data) {
    const m = obj.name.match(/^([a-z]+)-(\d+)\.(webp|jpe?g|png)$/);
    if (!m || !(slotIds as readonly string[]).includes(m[1])) continue;
    const slot = m[1] as SlotId;
    const ts = Number(m[2]);
    if (!latest[slot] || ts > latest[slot]!.ts) latest[slot] = { path: `${STORAGE_PREFIX}/${obj.name}`, ts };
  }
  return Object.fromEntries(Object.entries(latest).map(([k, v]) => [k, v!.path]));
}

export function publicUrl(path: string): string {
  return `${process.env.SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${path}`;
}

export async function getLandingImages(): Promise<LandingImages> {
  const custom = await listCustomImages();
  return Object.fromEntries(
    imageSlots.map((slot) => {
      const path = custom[slot.id];
      const image: ResolvedImage = path
        ? { src: publicUrl(path), custom: true, path }
        : { src: slot.default.src, blurDataURL: slot.default.blurDataURL, custom: false };
      return [slot.id, image];
    }),
  ) as LandingImages;
}
