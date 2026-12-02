import { site } from "@/config/site";

export type RequestAnswers = {
  service?: string;
  task?: string;
  place?: string;
  timing?: string;
  community?: string;
  comment?: string;
};

export function whatsappUrl(text: string): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const directMessage = `Hola, ${site.name}. Quiero información sobre sus servicios.`;

export const coverageMessage = `Hola, ${site.name}. Quiero saber si dan servicio en mi comunidad.`;

export function buildRequestMessage(a: RequestAnswers): string {
  const lines = [
    `Hola, ${site.name}. Quiero consultar disponibilidad y cotización:`,
    "",
    `*Servicio:* ${a.service ?? "-"}`,
    `*Necesito:* ${a.task ?? "-"}`,
    `*Lugar:* ${a.place ?? "-"}`,
    `*Cuándo:* ${a.timing ?? "-"}`,
    `*Comunidad:* ${a.community ?? "-"}`,
  ];
  const comment = a.comment?.trim();
  if (comment) lines.push(`*Comentario:* ${comment}`);
  lines.push("", "Gracias.");
  return lines.join("\n");
}
