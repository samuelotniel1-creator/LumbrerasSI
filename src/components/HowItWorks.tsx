import { ArrowRight, CheckCheck } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { RequestButton } from "./RequestContext";

const steps = [
  {
    title: "Elige tu servicio",
    text: "Toca el servicio que necesitas: aire acondicionado, plomería, electricidad y más.",
  },
  {
    title: "Cuéntanos qué necesitas",
    text: "Contesta unas preguntas sencillas tocando una opción. No tienes que escribir nada.",
  },
  {
    title: "Confirma disponibilidad por WhatsApp",
    text: "Te dejamos el mensaje listo. Lo envías y te respondemos para confirmar el día y el precio.",
  },
];

const example = [
  ["Servicio", "Aire acondicionado"],
  ["Necesito", "Limpieza o mantenimiento"],
  ["Lugar", "Casa"],
  ["Cuándo", "Esta semana"],
  ["Comunidad", "Santiago Ixcuintla"],
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="py-20 sm:py-24 lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <h2 id="como-titulo" className="text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl" data-reveal>
            Pedir un servicio es muy fácil
          </h2>

          <ol className="relative mt-10 space-y-9 lg:mt-12">
            <span aria-hidden="true" className="absolute top-8 bottom-8 left-[27px] w-[3px] rounded-full bg-turquesa-100" />
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="relative flex gap-5 sm:gap-6"
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              >
                <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-petroleo font-display text-2xl font-extrabold text-white shadow-suave">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="text-[1.5rem] leading-tight font-extrabold">{s.title}</h3>
                  <p className="mt-2 max-w-[44ch] text-lg leading-relaxed text-tinta-suave">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <RequestButton className="btn btn-dark group mt-12 min-h-16 w-full pr-3 text-xl sm:w-auto">
            Solicitar un servicio
            <span className="grid size-10 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="size-6" strokeWidth={2} aria-hidden="true" />
            </span>
          </RequestButton>
        </div>

        {/* El mensaje que se prepara solo */}
        <figure className="relative" data-reveal>
          <div className="rounded-[32px] bg-niebla p-4 sm:p-8">
            <div className="flex items-center gap-3 px-2 pb-5">
              <span className="grid size-12 place-items-center rounded-full bg-wa text-white">
                <WhatsAppIcon className="size-7" />
              </span>
              <div>
                <p className="font-display text-lg leading-tight font-bold text-petroleo">Así llega tu mensaje</p>
                <p className="text-base text-tinta-suave">Ejemplo de solicitud</p>
              </div>
            </div>

            <div className="ml-auto max-w-[460px] rounded-[24px] rounded-tr-md bg-wa-burbuja p-5 shadow-suave sm:p-6">
              <p className="text-[1.0625rem] leading-relaxed text-tinta">
                Hola, Lumbreras Servicios Integrales. Quiero consultar disponibilidad y cotización:
              </p>
              <dl className="mt-3 space-y-1.5 text-[1.0625rem]">
                {example.map(([k, v]) => (
                  <div key={k} className="flex flex-wrap gap-x-2">
                    <dt className="font-bold text-tinta">{k}:</dt>
                    <dd className="text-tinta">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[1.0625rem] text-tinta">Gracias.</p>
              <p className="mt-2 flex items-center justify-end gap-1 text-sm text-tinta-suave">
                10:24
                <CheckCheck className="size-4 text-turquesa-600" strokeWidth={2} aria-hidden="true" />
              </p>
            </div>
          </div>
          <figcaption className="sr-only">
            Ejemplo del mensaje de WhatsApp que se prepara automáticamente al terminar el cuestionario.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
