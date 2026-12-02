import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { services, site } from "@/config/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${site.name} | Aire acondicionado, plomería y electricidad en ${site.city}, ${site.state}`;
const description = `Instalamos, reparamos y damos mantenimiento a tu hogar o negocio en ${site.city}, ${site.state} y comunidades cercanas. Aire acondicionado, plomería, electricidad, limpieza de tinacos y mantenimiento general. Pide tu servicio por WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    `aire acondicionado ${site.city}`,
    `plomero ${site.city}`,
    `electricista ${site.city}`,
    `limpieza de tinacos ${site.state}`,
    `mantenimiento del hogar ${site.state}`,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    title,
    description,
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#003654",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  slogan: site.slogan,
  url: site.url,
  areaServed: [`${site.city}, ${site.state}`, "Comunidades cercanas"],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.state,
    addressCountry: "MX",
  },
  ...(site.whatsappNumber ? { telephone: `+${site.whatsappNumber.replace(/\D/g, "")}` } : {}),
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, description: s.description },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${montserrat.variable} ${inter.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
