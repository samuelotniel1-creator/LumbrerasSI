import { redirect } from "next/navigation";
import { anuncios } from "@/config/publicidad";
import { isAdmin } from "@/lib/admin-auth";
import AdCard from "./AdCard";
import AdminHeader from "./AdminHeader";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <>
      <AdminHeader active="publicidad" />
      <main className="container-site py-10 sm:py-14">
        <h1 className="text-[2.25rem] leading-tight font-extrabold sm:text-5xl">Publicidad</h1>
        <p className="mt-3 max-w-[60ch] text-lg text-tinta-suave">
          Descarga cada imagen y copia su texto para publicarlo en Facebook, Instagram o WhatsApp.
          En el celular, «Compartir» abre directamente tus apps.
        </p>

        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {anuncios.map((a) => (
            <li key={a.id}>
              <AdCard anuncio={a} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
