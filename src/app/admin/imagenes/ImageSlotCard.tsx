"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, ImageUp, LoaderCircle, RotateCcw } from "lucide-react";
import type { ResolvedImage, SlotId } from "@/config/landing-images";

type Props = {
  slot: { id: SlotId; label: string; usage: string; ratio: string };
  image: ResolvedImage;
};

const MAX_SIDE = 2000;

/** Reduce la foto en el navegador (máx. 2000 px, WEBP) para que suba rápido y pese poco. */
async function prepare(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.86));
  if (!blob) throw new Error("No se pudo procesar la imagen.");
  return blob;
}

export default function ImageSlotCard({ slot, image }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<null | "subiendo" | "restaurando">(null);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const ext = image.src.split("?")[0].split(".").pop() || "webp";
  const downloadName = `lumbreras-${slot.id}.${ext}`;

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage({ type: "error", text: "El archivo no es una imagen." });
      return;
    }
    setBusy("subiendo");
    setMessage(null);
    try {
      const blob = await prepare(file);
      const form = new FormData();
      form.append("slot", slot.id);
      form.append("file", new File([blob], `${slot.id}.webp`, { type: "image/webp" }));
      const res = await fetch("/api/admin/imagenes", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "No se pudo subir la imagen.");
      setMessage({ type: "ok", text: "Imagen cambiada. Ya se ve en el sitio." });
      router.refresh();
    } catch (err) {
      setMessage({ type: "error", text: (err as Error).message });
    } finally {
      setBusy(null);
    }
  }

  async function restore() {
    if (!confirm(`¿Volver a la foto original de «${slot.label}»?`)) return;
    setBusy("restaurando");
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/imagenes?slot=${slot.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("No se pudo restaurar la imagen.");
      setMessage({ type: "ok", text: "Se restauró la foto original." });
      router.refresh();
    } catch (err) {
      setMessage({ type: "error", text: (err as Error).message });
    } finally {
      setBusy(null);
    }
  }

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[26px] bg-white shadow-suave">
      <div className="relative aspect-[4/3] bg-niebla">
        {/* eslint-disable-next-line @next/next/no-img-element -- vista previa exacta del archivo actual */}
        <img src={image.src} alt={`Imagen actual: ${slot.label}`} className="size-full object-cover" />
        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 font-display text-sm font-bold ${
            image.custom ? "bg-turquesa text-petroleo-900" : "bg-white/90 text-petroleo"
          }`}
        >
          {image.custom ? "Personalizada" : "Original"}
        </span>
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-petroleo/60 text-white">
            <span className="flex items-center gap-2 font-display text-lg font-bold">
              <LoaderCircle className="size-6 animate-spin" strokeWidth={2} aria-hidden="true" />
              {busy === "subiendo" ? "Subiendo…" : "Restaurando…"}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="text-[1.375rem] leading-tight font-extrabold">{slot.label}</h2>
        <p className="mt-1 text-base text-tinta-suave">{slot.usage}</p>
        <p className="mt-1 text-sm text-tinta-suave">Recomendado: {slot.ratio}</p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <a
            href={image.custom ? `${image.src}?download=${downloadName}` : image.src}
            download={downloadName}
            className="btn btn-outline min-h-12 px-4 text-base">
            <Download className="size-5" strokeWidth={1.75} aria-hidden="true" />
            Descargar
          </a>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={Boolean(busy)}
            className="btn btn-dark min-h-12 px-4 text-base disabled:opacity-60"
          >
            <ImageUp className="size-5" strokeWidth={1.75} aria-hidden="true" />
            Cambiar
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onFile}
            className="sr-only"
            tabIndex={-1}
            aria-label={`Elegir nueva imagen para ${slot.label}`}
          />
          {image.custom && (
            <button
              type="button"
              onClick={restore}
              disabled={Boolean(busy)}
              className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-display text-base font-bold text-tinta-suave transition-colors hover:bg-niebla hover:text-petroleo disabled:opacity-60"
            >
              <RotateCcw className="size-5" strokeWidth={1.75} aria-hidden="true" />
              Volver a la original
            </button>
          )}
        </div>
        <p
          aria-live="polite"
          className={`mt-3 min-h-6 text-sm font-semibold ${message?.type === "error" ? "text-red-700" : "text-wa"}`}
        >
          {message?.text}
        </p>
      </div>
    </article>
  );
}
