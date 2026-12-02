"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { site } from "@/config/site";

/**
 * Galería de trabajos reales con antes y después.
 * Para activarla:
 *   1. Guarda las fotos en src/assets/trabajos/ e impórtalas aquí.
 *   2. Agrega cada trabajo a la lista `works`.
 *   3. Cambia `showWorks` a true en src/config/site.ts.
 */
type Work = {
  category: string;
  title: string;
  before: StaticImageData;
  after: StaticImageData;
};

const works: Work[] = [
  // { category: "Plomería", title: "Cambio de tubería en cocina", before: antes1, after: despues1 },
];

export default function Works() {
  const categories = ["Todos", ...Array.from(new Set(works.map((w) => w.category)))];
  const [active, setActive] = useState("Todos");

  if (!site.showWorks || works.length === 0) return null;

  const visible = active === "Todos" ? works : works.filter((w) => w.category === active);

  return (
    <section id="trabajos" aria-labelledby="trabajos-titulo" className="py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <h2 id="trabajos-titulo" className="text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl">
          Nuestros trabajos
        </h2>
        <p className="mt-5 max-w-2xl text-xl text-tinta-suave">
          Fotos reales de antes y después. Desliza para comparar.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`min-h-12 rounded-full px-5 font-display text-base font-bold transition-colors ${
                active === c ? "bg-petroleo text-white" : "bg-niebla text-petroleo hover:bg-linea"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((w) => (
            <li key={w.title}>
              <BeforeAfter work={w} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BeforeAfter({ work }: { work: Work }) {
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-suave">
        <Image src={work.after} alt={`${work.title}, después`} fill className="object-cover" sizes="(min-width: 768px) 600px, 100vw" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={work.before} alt={`${work.title}, antes`} fill className="object-cover" sizes="(min-width: 768px) 600px, 100vw" />
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-display text-sm font-bold text-petroleo">Antes</span>
        <span className="absolute top-4 right-4 rounded-full bg-petroleo/90 px-3 py-1 font-display text-sm font-bold text-white">Después</span>
        <span aria-hidden="true" className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }} />
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar antes y después: ${work.title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4">
        <span className="font-display text-sm font-bold text-turquesa-600">{work.category}</span>
        <span className="block font-display text-xl font-bold text-petroleo">{work.title}</span>
      </figcaption>
    </figure>
  );
}
