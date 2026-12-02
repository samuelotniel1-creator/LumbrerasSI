import { readFile } from "node:fs/promises";
import path from "node:path";
import { anuncios } from "@/config/publicidad";
import { isAdmin } from "@/lib/admin-auth";

const DIR = path.join(process.cwd(), "private", "publicidad");

// Solo se sirven los archivos declarados en la configuración.
const allowed = new Map<string, string>(
  anuncios.flatMap((a) => [
    [`${a.file}.jpg`, "image/jpeg"],
    [`${a.file}-thumb.webp`, "image/webp"],
  ]),
);

export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  if (!(await isAdmin())) return new Response("No autorizado", { status: 401 });

  const { file } = await params;
  const type = allowed.get(file);
  if (!type) return new Response("No encontrado", { status: 404 });

  const data = await readFile(path.join(DIR, file));
  const download = new URL(req.url).searchParams.has("download");

  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, max-age=3600",
      ...(download ? { "Content-Disposition": `attachment; filename="${file}"` } : {}),
    },
  });
}
