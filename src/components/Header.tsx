"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/images/logo-horizontal.webp";
import { navLinks, site } from "@/config/site";
import { directMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || menuOpen ? "shadow-[0_10px_30px_-20px_rgb(0_36_56/0.35)]" : ""
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-24">
        <a href="#inicio" className="shrink-0 rounded-lg" onClick={() => setMenuOpen(false)}>
          <Image
            src={logo}
            alt={site.name}
            priority
            className="h-10 w-auto sm:h-12 lg:h-14"
            sizes="(min-width: 1024px) 260px, 200px"
          />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-3 font-display text-[1.0625rem] font-semibold text-petroleo transition-colors hover:bg-niebla"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl(directMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa hidden min-h-13 px-6 text-base sm:inline-flex"
          >
            <WhatsAppIcon className="size-6" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-niebla px-4 font-display text-base font-bold text-petroleo lg:hidden"
          >
            {menuOpen ? (
              <X className="size-6" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="size-6" strokeWidth={2} aria-hidden="true" />
            )}
            Menú
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="menu-movil" aria-label="Menú" className="paso-entra border-t border-linea bg-white lg:hidden">
          <ul className="container-site flex flex-col py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center border-b border-linea font-display text-xl font-bold text-petroleo last:border-0"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-4 pb-2">
              <a
                href={whatsappUrl(directMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa w-full"
              >
                <WhatsAppIcon className="size-6" />
                Escribir por WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
