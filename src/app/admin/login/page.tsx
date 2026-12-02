import Image from "next/image";
import { redirect } from "next/navigation";
import logo from "@/assets/images/logo-horizontal.webp";
import { isAdmin } from "@/lib/admin-auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-12">
      <div className="w-full max-w-md">
        <Image src={logo} alt="Lumbreras Servicios Integrales" className="mx-auto h-14 w-auto" priority />
        <div className="relative mt-10">
          <span
            aria-hidden="true"
            className="absolute -bottom-3 -left-3 h-24 w-32 rounded-bl-[34px] border-b-[6px] border-l-[6px] border-turquesa"
          />
          <div className="relative rounded-[28px] bg-white p-7 shadow-alta sm:p-9">
            <h1 className="text-[1.875rem] leading-tight font-extrabold">Administración</h1>
            <p className="mt-2 text-lg text-tinta-suave">Escribe la contraseña para entrar.</p>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
