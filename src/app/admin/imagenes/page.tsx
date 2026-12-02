import { redirect } from "next/navigation";
import { imageSlots } from "@/config/landing-images";
import { isAdmin } from "@/lib/admin-auth";
import { getLandingImages } from "@/lib/landing-images";
import AdminHeader from "../AdminHeader";
import ImageSlotCard from "./ImageSlotCard";

export const dynamic = "force-dynamic";

export default async function ImagenesPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const images = await getLandingImages();

  return (
    <>
      <AdminHeader active="imagenes" />
      <main className="container-site py-10 sm:py-14">
        <h1 className="text-[2.25rem] leading-tight font-extrabold sm:text-5xl">Imágenes del sitio</h1>
        <p className="mt-3 max-w-[62ch] text-lg text-tinta-suave">
          Descarga o cambia las fotos de la página principal. El cambio se ve en el sitio en unos
          segundos, y siempre puedes volver a la foto original.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {imageSlots.map((slot) => (
            <li key={slot.id}>
              <ImageSlotCard
                slot={{ id: slot.id, label: slot.label, usage: slot.usage, ratio: slot.ratio }}
                image={images[slot.id]}
              />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
