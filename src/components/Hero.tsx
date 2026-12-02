import Image from "next/image";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import type { ResolvedImage } from "@/config/landing-images";
import { site } from "@/config/site";
import { RequestButton } from "./RequestContext";

export default function Hero({ image }: { image: ResolvedImage }) {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="relative lg:pb-10">
      {/* Foto protagonista */}
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:top-0 lg:right-0 lg:bottom-10 lg:aspect-auto lg:w-[63%] lg:rounded-bl-[56px]">
        <Image
          src={image.src}
          alt={image.custom ? "Técnico de Lumbreras Servicios Integrales trabajando en una casa" : "Técnico sonriente dando mantenimiento a un aire acondicionado en una casa (imagen ilustrativa)"}
          priority
          fill
          sizes="(min-width: 1024px) 63vw, 100vw"
          className="hero-foto object-cover object-[38%_center] lg:object-[30%_center]"
          {...(image.blurDataURL ? { placeholder: "blur" as const, blurDataURL: image.blurDataURL } : {})}
        />
      </div>

      <div className="container-site relative lg:flex lg:min-h-[min(780px,calc(100dvh-6rem))] lg:items-center lg:py-16">
        {/* Bloque petróleo: el cuadrado del logo */}
        <div className="hero-bloque relative -mt-12 sm:-mt-24 lg:mt-0 lg:w-[min(660px,56%)]">
          <span
            aria-hidden="true"
            className="hero-escuadra pointer-events-none absolute -bottom-3.5 -left-3.5 h-28 w-40 rounded-bl-[38px] border-b-[7px] border-l-[7px] border-turquesa lg:-bottom-5 lg:-left-5 lg:h-40 lg:w-56 lg:rounded-bl-[50px] lg:border-b-[9px] lg:border-l-[9px]"
          />
          <div className="relative rounded-[28px] bg-petroleo px-6 pt-8 pb-7 text-white shadow-alta sm:px-10 sm:pt-11 sm:pb-10 lg:rounded-[36px] lg:px-14 lg:pt-14 lg:pb-12">
            <h1
              id="hero-titulo"
              className="text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]"
            >
              Tu hogar en <span className="text-turquesa">buenas manos.</span>
            </h1>
            <p className="mt-4 max-w-[30ch] text-[1.1875rem] leading-relaxed text-white/85 sm:text-[1.375rem] lg:mt-6">
              Instalamos, reparamos y damos mantenimiento a tu hogar o negocio.
            </p>
            <p className="mt-4 flex items-center gap-2 font-display text-lg font-semibold text-white">
              <MapPin className="size-5 shrink-0 text-turquesa" strokeWidth={2} aria-hidden="true" />
              {site.city}, {site.state}.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10">
              <RequestButton className="btn btn-primary group min-h-16 text-xl sm:pr-3 lg:text-lg">
                Solicitar un servicio
                <span className="hidden size-10 place-items-center sm:grid rounded-full bg-petroleo/10 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="size-6" strokeWidth={2} aria-hidden="true" />
                </span>
              </RequestButton>
              <a href="#servicios" className="btn btn-ghost-light min-h-16">
                Conoce nuestros servicios
                <ArrowDown className="size-5" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
