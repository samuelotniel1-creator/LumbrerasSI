import Image from "next/image";
import { HandHeart, MessageSquareText, Sparkles } from "lucide-react";
import type { ResolvedImage } from "@/config/landing-images";
import { site } from "@/config/site";

const values = [
  { icon: HandHeart, text: "Te atendemos con respeto y paciencia." },
  { icon: MessageSquareText, text: "Te explicamos todo con palabras sencillas." },
  { icon: Sparkles, text: "Cuidamos tu casa y dejamos limpio al terminar." },
];

export default function About({ image }: { image: ResolvedImage }) {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="overflow-hidden bg-niebla py-20 sm:py-24 lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative" data-reveal>
          <div aria-hidden="true" className="absolute -right-4 -bottom-4 h-[70%] w-[70%] rounded-[32px] bg-petroleo sm:-right-6 sm:-bottom-6" />
          <span
            aria-hidden="true"
            className="absolute -top-4 -left-4 h-28 w-36 rounded-tl-[38px] border-t-[7px] border-l-[7px] border-turquesa sm:-top-6 sm:-left-6"
          />
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[28px] shadow-alta">
            <Image
              src={image.src}
              alt={image.custom ? "Equipo de Lumbreras Servicios Integrales" : "Técnico instalando una llave en la cocina de una casa (imagen ilustrativa)"}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              {...(image.blurDataURL ? { placeholder: "blur" as const, blurDataURL: image.blurDataURL } : {})}
            />
          </div>
        </div>

        <div data-reveal>
          <h2 id="nosotros-titulo" className="text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl">
            <span className="block">Somos de aquí.</span>
            <span className="block">Estamos para ayudarte.</span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-xl leading-relaxed text-tinta">
            Lumbreras es un negocio de {site.city}. Conocemos las casas, el calor y las comunidades de
            la región, y sabemos lo que significa quedarse sin agua, sin luz o sin aire en pleno verano.
          </p>
          <ul className="mt-9 space-y-4">
            {values.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-turquesa-600 shadow-suave">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-bold text-petroleo">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
