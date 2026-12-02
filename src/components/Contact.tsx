import { ClipboardList, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { RequestButton } from "./RequestContext";

const availabilityMessage = `Hola, ${site.name}. Quiero consultar disponibilidad y si dan servicio en mi comunidad.`;

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="py-16 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[32px] bg-petroleo px-6 py-14 text-white sm:px-12 sm:py-16 lg:rounded-[44px] lg:px-20 lg:py-24" data-reveal>
          {/* Escuadra del logo, a gran escala */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 size-72 rounded-br-[90px] border-r-[18px] border-b-[18px] border-turquesa/90 sm:size-96 lg:-right-10 lg:-bottom-10 lg:size-[26rem]"
          />
          <div className="relative max-w-3xl">
            <h2 id="contacto-titulo" className="text-[2.25rem] leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-[3.5rem]">
              ¿Necesitas ayuda en tu casa? Escríbenos.
            </h2>
            <p className="mt-6 max-w-[46ch] text-xl leading-relaxed text-white/85">
              Pregúntanos por WhatsApp si tenemos disponibilidad. También vamos a comunidades cercanas a{" "}
              {site.city}: pregúntanos por la tuya.
            </p>
            <p className="mt-5 flex items-center gap-2 font-display text-lg font-semibold">
              <MapPin className="size-5 text-turquesa" strokeWidth={2} aria-hidden="true" />
              {site.city}, {site.state} y alrededores
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl(availabilityMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa min-h-[4.5rem] px-6 text-lg sm:px-9 sm:text-xl"
              >
                <WhatsAppIcon className="size-7" />
                Escribir por WhatsApp
              </a>
              <RequestButton className="btn btn-ghost-light min-h-[4.5rem] px-8 text-lg">
                <ClipboardList className="size-6" strokeWidth={1.75} aria-hidden="true" />
                Llenar el cuestionario
              </RequestButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
