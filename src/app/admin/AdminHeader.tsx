import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Images, LogOut, Megaphone } from "lucide-react";
import logo from "@/assets/images/logo-horizontal.webp";
import { logout } from "./actions";

const tabs = [
  { href: "/admin", label: "Publicidad", icon: Megaphone, id: "publicidad" },
  { href: "/admin/imagenes", label: "Imágenes del sitio", icon: Images, id: "imagenes" },
] as const;

export default function AdminHeader({ active }: { active: (typeof tabs)[number]["id"] }) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 shadow-[0_10px_30px_-24px_rgb(0_36_56/0.4)] backdrop-blur-md">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Image src={logo} alt="Lumbreras Servicios Integrales" className="h-10 w-auto sm:h-11" priority />
        <div className="flex items-center gap-1">
          <a
            href="/"
            target="_blank"
            className="hidden min-h-12 items-center gap-2 rounded-full px-4 font-display text-base font-semibold text-petroleo transition-colors hover:bg-niebla sm:inline-flex"
          >
            Ver sitio
            <ExternalLink className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-niebla px-4 font-display text-base font-bold text-petroleo transition-colors hover:bg-linea"
            >
              <LogOut className="size-5" strokeWidth={1.75} aria-hidden="true" />
              Salir
            </button>
          </form>
        </div>
      </div>
      <nav aria-label="Secciones del panel" className="container-site">
        <ul className="-mb-px flex gap-1 overflow-x-auto">
          {tabs.map(({ href, label, icon: Icon, id }) => {
            const current = id === active;
            return (
              <li key={id}>
                <Link
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex min-h-13 items-center gap-2 border-b-[3px] px-4 font-display text-base font-bold whitespace-nowrap transition-colors ${
                    current
                      ? "border-turquesa text-petroleo"
                      : "border-transparent text-tinta-suave hover:text-petroleo"
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
