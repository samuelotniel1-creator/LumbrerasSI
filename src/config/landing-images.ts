/**
 * Imágenes de la landing que se pueden cambiar desde /admin/imagenes.
 * `default` es la imagen original incluida en el sitio; si se sube otra, se guarda en
 * Supabase Storage (bucket "sitio", carpeta "landing") y reemplaza a la original.
 */

import type { StaticImageData } from "next/image";
import heroImg from "@/assets/images/hero-tecnico.webp";
import aireImg from "@/assets/images/aire-acondicionado.webp";
import plomeriaImg from "@/assets/images/plomeria.webp";
import electricidadImg from "@/assets/images/electricidad.webp";
import tinacosImg from "@/assets/images/tinacos.webp";
import mantenimientoImg from "@/assets/images/mantenimiento.webp";
import otrosImg from "@/assets/images/otros.webp";
import nosotrosImg from "@/assets/images/nosotros.webp";

export const slotIds = [
  "hero",
  "aire",
  "plomeria",
  "electricidad",
  "tinacos",
  "mantenimiento",
  "otros",
  "nosotros",
] as const;

export type SlotId = (typeof slotIds)[number];

export type ImageSlot = {
  id: SlotId;
  label: string;
  usage: string;
  /** Proporción recomendada para la foto nueva. */
  ratio: string;
  default: StaticImageData;
};

export const imageSlots: ImageSlot[] = [
  { id: "hero", label: "Portada principal", usage: "Foto grande al inicio de la página", ratio: "Horizontal 16:9", default: heroImg },
  { id: "aire", label: "Aire acondicionado", usage: "Tarjeta de servicio y cuestionario", ratio: "Horizontal 4:3", default: aireImg },
  { id: "plomeria", label: "Plomería", usage: "Tarjeta de servicio y cuestionario", ratio: "Horizontal 4:3", default: plomeriaImg },
  { id: "electricidad", label: "Electricidad", usage: "Tarjeta de servicio y cuestionario", ratio: "Horizontal 4:3", default: electricidadImg },
  { id: "tinacos", label: "Limpieza de tinacos", usage: "Tarjeta de servicio y cuestionario", ratio: "Horizontal 4:3", default: tinacosImg },
  { id: "mantenimiento", label: "Mantenimiento general", usage: "Tarjeta de servicio y cuestionario", ratio: "Horizontal 4:3", default: mantenimientoImg },
  { id: "otros", label: "Otros servicios", usage: "Banda «Otros servicios» y cuestionario", ratio: "Horizontal 16:9", default: otrosImg },
  { id: "nosotros", label: "Nosotros", usage: "Foto de la sección «Somos de aquí»", ratio: "Horizontal 4:3", default: nosotrosImg },
];

export type ResolvedImage = {
  src: string;
  blurDataURL?: string;
  /** true si es una imagen subida desde el panel. */
  custom: boolean;
  /** Ruta en Storage de la imagen subida. */
  path?: string;
};

export type LandingImages = Record<SlotId, ResolvedImage>;

export const STORAGE_BUCKET = "sitio";
export const STORAGE_PREFIX = "landing";
