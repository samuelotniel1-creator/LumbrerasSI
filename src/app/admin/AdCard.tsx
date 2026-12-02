"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, Share2 } from "lucide-react";
import type { Anuncio } from "@/config/publicidad";

export default function AdCard({ anuncio }: { anuncio: Anuncio }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const imageUrl = `/api/admin/publicidad/${anuncio.file}.jpg`;
  const thumbUrl = `/api/admin/publicidad/${anuncio.file}-thumb.webp`;

  useEffect(() => {
    const probe = new File([new Blob()], "x.jpg", { type: "image/jpeg" });
    setCanShare(typeof navigator.canShare === "function" && navigator.canShare({ files: [probe] }));
  }, []);

  async function copyText() {
    setError(null);
    try {
      await navigator.clipboard.writeText(anuncio.copy);
    } catch {
      // Respaldo para navegadores sin permiso de portapapeles.
      const ta = document.createElement("textarea");
      ta.value = anuncio.copy;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function share() {
    setError(null);
    setSharing(true);
    try {
      const blob = await (await fetch(imageUrl)).blob();
      const file = new File([blob], `${anuncio.file}.jpg`, { type: "image/jpeg" });
      // Muchas apps ignoran el texto al compartir imágenes: lo copiamos para pegarlo.
      await navigator.clipboard.writeText(anuncio.copy).catch(() => {});
      await navigator.share({ files: [file], text: anuncio.copy });
    } catch (e) {
      if ((e as Error).name !== "AbortError") setError("No se pudo compartir. Descarga la imagen y copia el texto.");
    } finally {
      setSharing(false);
    }
  }

  return (
    <article className="grid overflow-hidden rounded-[26px] bg-white shadow-suave sm:grid-cols-[minmax(0,240px)_1fr] lg:grid-cols-1 xl:grid-cols-[minmax(0,260px)_1fr]">
      {/* eslint-disable-next-line @next/next/no-img-element -- imagen privada servida con sesión */}
      <img
        src={thumbUrl}
        alt={`Anuncio de ${anuncio.title.toLowerCase()}`}
        width={640}
        height={640}
        className="aspect-square w-full bg-niebla object-cover"
      />

      <div className="flex min-w-0 flex-col p-5 sm:p-6">
        <h2 className="text-2xl leading-tight font-extrabold">{anuncio.title}</h2>
        <div
          className="mt-3 max-h-56 flex-1 overflow-y-auto rounded-2xl bg-niebla p-4 text-base leading-relaxed whitespace-pre-line text-tinta"
          tabIndex={0}
          aria-label={`Texto del anuncio de ${anuncio.title.toLowerCase()}`}
        >
          {anuncio.copy}
        </div>

        <div className="mt-5 grid gap-2.5">
          <a href={`${imageUrl}?download`} download className="btn btn-dark min-h-13 px-5 text-base">
            <Download className="size-5" strokeWidth={1.75} aria-hidden="true" />
            Descargar imagen
          </a>
          <button
            type="button"
            onClick={copyText}
            className={`btn min-h-13 px-5 text-base ring-2 ring-inset ${
              copied ? "bg-turquesa-100 text-petroleo ring-turquesa" : "btn-outline"
            }`}
          >
            {copied ? (
              <Check className="size-5" strokeWidth={2.25} aria-hidden="true" />
            ) : (
              <Copy className="size-5" strokeWidth={1.75} aria-hidden="true" />
            )}
            {copied ? "¡Texto copiado!" : "Copiar texto"}
          </button>
          {canShare && (
            <button
              type="button"
              onClick={share}
              disabled={sharing}
              className="btn btn-wa min-h-13 px-5 text-base disabled:opacity-70"
            >
              <Share2 className="size-5" strokeWidth={1.75} aria-hidden="true" />
              {sharing ? "Preparando…" : "Compartir imagen y texto"}
            </button>
          )}
        </div>
        <p aria-live="polite" className="mt-2 min-h-6 text-sm text-tinta-suave">
          {error ?? (canShare ? "Al compartir, el texto también se copia para que lo pegues." : "")}
        </p>
      </div>
    </article>
  );
}
