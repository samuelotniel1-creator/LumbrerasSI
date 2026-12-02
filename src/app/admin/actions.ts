"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, SESSION_DAYS, checkPassword, newSessionValue } from "@/lib/admin-auth";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  const session = newSessionValue();

  if (!session) return { error: "El acceso de administrador no está configurado (falta ADMIN_PASSWORD)." };

  if (!checkPassword(password)) {
    // Pequeña pausa para frenar intentos repetidos.
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Contraseña incorrecta. Inténtalo de nuevo." };
  }

  (await cookies()).set(ADMIN_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}
