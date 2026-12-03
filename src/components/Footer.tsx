import Image from "next/image";
import { Lock, MapPin } from "lucide-react";
import logo from "@/assets/images/logo-horizontal.webp";
import { navLinks, site } from "@/config/site";
import { directMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-niebla pt-16 pb-32 lg:pt-20 lg:pb-12">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src={logo} alt={site.name} className="h-14 w-auto sm:h-16" sizes="280px" />
            <p className="mt-5 font-display text-2xl font-extrabold text-petroleo">{site.slogan}</p>
            <p className="mt-3 flex items-center gap-2 text-lg text-tinta-suave">
              <MapPin className="size-5 shrink-0 text-turquesa-600" strokeWidth={1.75} aria-hidden="true" />
              {site.city}, {site.state}, México
            </p>
          </div>

          <nav aria-label="Pie de página">
            <p className="font-display text-lg font-bold text-petroleo">Navegación</p>
            <ul className="mt-4 space-y-1">
              {[...navLinks, { href: "#contacto", label: "Contacto" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-11 items-center text-lg text-tinta underline-offset-4 hover:text-petroleo hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-lg font-bold text-petroleo">Contacto</p>
            <a
              href={whatsappUrl(directMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa mt-4 w-full sm:w-auto"
            >
              <WhatsAppIcon className="size-6" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-linea pt-6 text-base text-tinta-suave sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>Las fotografías de este sitio son ilustrativas.</p>
            <a
              href="/admin"
              rel="nofollow"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-tinta-suave ring-1 ring-linea transition-colors ring-inset hover:bg-white hover:text-petroleo"
            >
              <Lock className="size-3.5" strokeWidth={2} aria-hidden="true" />
              Administración
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
