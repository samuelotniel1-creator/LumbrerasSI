import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administración | Lumbreras Servicios Integrales",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-niebla">{children}</div>;
}
