import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { LandingImages, ResolvedImage } from "@/config/landing-images";
import { services, type Service } from "@/config/site";
import { RequestButton } from "./RequestContext";

export default function Services({ images }: { images: LandingImages }) {
  const [featured, ...rest] = services;
  const others = rest.filter((s) => s.id !== "otros");
  const otros = services.find((s) => s.id === "otros")!;

  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-niebla py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <div className="max-w-2xl" data-reveal>
          <h2 id="servicios-titulo" className="text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.5rem]">
            ¿En qué podemos ayudarte?
          </h2>
          <p className="mt-5 text-xl leading-relaxed text-tinta-suave">
            Elige un servicio. Te hacemos unas preguntas sencillas y preparamos tu mensaje de WhatsApp.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          <li className="sm:col-span-2" data-reveal>
            <ServiceCard service={featured} image={images[featured.id]} wide />
          </li>
          {others.map((s, i) => (
            <li key={s.id} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <ServiceCard service={s} image={images[s.id]} />
            </li>
          ))}
          <li className="sm:col-span-2 lg:col-span-3" data-reveal>
            <OtherServicesCard service={otros} image={images.otros} />
          </li>
        </ul>
      </div>
    </section>
  );
}

function ServiceCard({ service, image, wide = false }: { service: Service; image: ResolvedImage; wide?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[26px] bg-white shadow-suave ${
        wide ? "lg:flex-row" : ""
      }`}
    >
      <div className={`relative aspect-[4/3] overflow-hidden ${wide ? "sm:aspect-[16/9] lg:aspect-auto lg:w-[58%]" : ""}`}>
        <Image
          src={image.src}
          alt={image.custom ? `Servicio de ${service.name.toLowerCase()}` : service.imageAlt}
          fill
          sizes={wide ? "(min-width: 1024px) 480px, (min-width: 640px) 90vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 45vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          {...blur(image)}
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <h3 className={`font-extrabold leading-tight ${wide ? "text-[1.75rem] lg:text-[2.25rem]" : "text-[1.625rem]"}`}>
          {service.name}
        </h3>
        <p className={`mt-3 text-lg leading-relaxed text-tinta-suave ${wide ? "flex-1 lg:flex-none lg:max-w-[34ch]" : "flex-1"}`}>
          {service.description}
        </p>
        <RequestButton
          serviceId={service.id}
          className="btn btn-outline mt-6 w-full justify-between pr-3 sm:w-auto sm:self-start"
          aria-label={`Solicitar servicio de ${service.name.toLowerCase()}`}
        >
          Solicitar
          <span className="grid size-9 place-items-center rounded-full bg-petroleo text-white transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="size-5" strokeWidth={2} aria-hidden="true" />
          </span>
        </RequestButton>
      </div>
    </article>
  );
}

function OtherServicesCard({ service, image }: { service: Service; image: ResolvedImage }) {
  return (
    <article className="group grid overflow-hidden rounded-[26px] bg-petroleo text-white shadow-suave lg:grid-cols-[1fr_0.9fr]">
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
        <h3 className="text-[1.75rem] leading-tight font-extrabold text-white lg:text-[2.25rem]">
          {service.name}
        </h3>
        <p className="mt-3 max-w-[40ch] text-xl leading-relaxed text-white/85">{service.description}</p>
        <RequestButton
          serviceId={service.id}
          className="btn btn-primary mt-7 w-full sm:w-auto sm:justify-between sm:self-start sm:pr-3"
          aria-label="Contarnos qué otro servicio necesitas"
        >
          Cuéntanos qué necesitas
          <span className="hidden size-9 sm:grid place-items-center rounded-full bg-petroleo/10">
            <ArrowRight className="size-5" strokeWidth={2} aria-hidden="true" />
          </span>
        </RequestButton>
      </div>
      <div className="relative order-first aspect-[16/9] overflow-hidden lg:order-none lg:aspect-auto lg:min-h-[340px]">
        <Image
          src={image.src}
          alt={image.custom ? `Servicio de ${service.name.toLowerCase()}` : service.imageAlt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-[center_30%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          {...blur(image)}
        />
      </div>
    </article>
  );
}

function blur(image: ResolvedImage) {
  return image.blurDataURL ? { placeholder: "blur" as const, blurDataURL: image.blurDataURL } : {};
}
