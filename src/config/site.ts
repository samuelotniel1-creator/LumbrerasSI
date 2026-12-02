/**
 * Configuración del sitio. Todo lo que el negocio quiera cambiar vive aquí.
 */

import type { StaticImageData } from "next/image";
import aireImg from "@/assets/images/aire-acondicionado.webp";
import plomeriaImg from "@/assets/images/plomeria.webp";
import electricidadImg from "@/assets/images/electricidad.webp";
import tinacosImg from "@/assets/images/tinacos.webp";
import mantenimientoImg from "@/assets/images/mantenimiento.webp";
import otrosImg from "@/assets/images/otros.webp";

export const site = {
  name: "Lumbreras Servicios Integrales",
  shortName: "Lumbreras",
  slogan: "Tu hogar en buenas manos.",
  city: "Santiago Ixcuintla",
  state: "Nayarit",
  /** URL pública del sitio cuando esté publicado (para SEO). Definir NEXT_PUBLIC_SITE_URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  /**
   * Número de WhatsApp con código de país, solo dígitos.
   * Ejemplo para México: "5213231234567".
   * Se puede definir aquí o con la variable de entorno NEXT_PUBLIC_WHATSAPP_NUMBER.
   * Si está vacío, WhatsApp abrirá el mensaje y la persona elegirá el contacto.
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  /** Mostrar la sección "Nuestros trabajos". Activar cuando haya fotos reales. */
  showWorks: false,
};

export type ServiceId =
  | "aire"
  | "plomeria"
  | "electricidad"
  | "tinacos"
  | "mantenimiento"
  | "otros";

export type Service = {
  id: ServiceId;
  name: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  /** Opciones de la pregunta 2 del cuestionario. */
  tasks: string[];
};

export const services: Service[] = [
  {
    id: "aire",
    name: "Aire acondicionado",
    description: "Instalación, limpieza, mantenimiento y reparación de minisplits.",
    image: aireImg,
    imageAlt: "Técnico instalando un aire acondicionado en una casa (imagen ilustrativa)",
    tasks: [
      "Instalar un equipo nuevo",
      "Limpieza o mantenimiento",
      "No enfría o hace ruido",
      "Recarga de gas",
    ],
  },
  {
    id: "plomeria",
    name: "Plomería",
    description: "Fugas, drenajes tapados, llaves, tuberías y baños.",
    image: plomeriaImg,
    imageAlt: "Plomero reparando la tubería bajo un fregadero (imagen ilustrativa)",
    tasks: [
      "Hay una fuga de agua",
      "Destapar drenaje o fregadero",
      "Instalar o cambiar una llave",
      "Reparar baño o regadera",
    ],
  },
  {
    id: "electricidad",
    name: "Electricidad",
    description: "Contactos, apagadores, lámparas, ventiladores y fallas eléctricas.",
    image: electricidadImg,
    imageAlt: "Electricista reparando un contacto en la pared (imagen ilustrativa)",
    tasks: [
      "Instalar contactos o apagadores",
      "Instalar lámparas o ventiladores",
      "Falla eléctrica o se va la luz",
      "Revisar la instalación",
    ],
  },
  {
    id: "tinacos",
    name: "Limpieza de tinacos",
    description: "Lavado y desinfección de tinacos y cisternas para tener agua limpia.",
    image: tinacosImg,
    imageAlt: "Técnico lavando un tinaco en una azotea (imagen ilustrativa)",
    tasks: [
      "Limpiar un tinaco",
      "Limpiar una cisterna",
      "Instalar o cambiar un tinaco",
    ],
  },
  {
    id: "mantenimiento",
    name: "Mantenimiento general",
    description: "Repisas, muebles, cortineros y esas reparaciones que se van acumulando.",
    image: mantenimientoImg,
    imageAlt: "Técnico instalando una repisa con taladro (imagen ilustrativa)",
    tasks: [
      "Instalar repisas, cortineros o muebles",
      "Reparaciones pequeñas en casa",
      "Mantenimiento preventivo",
    ],
  },
  {
    id: "otros",
    name: "Otros servicios",
    description: "¿No ves lo que necesitas? Cuéntanos y te decimos si podemos ayudarte.",
    image: otrosImg,
    imageAlt: "Técnico instalando una lámpara colgante (imagen ilustrativa)",
    tasks: ["Instalación", "Reparación", "Mantenimiento"],
  },
];

/** Opción que se agrega al final de la pregunta 2. */
export const otherTask = "Otra cosa / no estoy seguro";

export const places = ["Casa", "Negocio", "Rancho", "Otro lugar"] as const;

export const timings = [
  "Lo antes posible",
  "Esta semana",
  "No tengo prisa",
  "Solo quiero una cotización",
] as const;

/**
 * Comunidades que se muestran como botones en la pregunta 5.
 * Revisar y ajustar a la zona real de cobertura.
 */
export const communities = [
  "Santiago Ixcuintla",
  "Villa Hidalgo",
  "Sentispac",
  "Yago",
  "Mexcaltitán",
];

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  ...(site.showWorks ? [{ href: "#trabajos", label: "Nuestros trabajos" }] : []),
  { href: "#nosotros", label: "Nosotros" },
];
