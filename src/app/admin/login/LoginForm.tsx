"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { login, type LoginState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="mt-7">
      <label htmlFor="password" className="block font-display text-lg font-bold text-petroleo">
        Contraseña
      </label>
      <div className="relative mt-2">
        <input
          id="password"
          name="password"
          type={show ? "text" : "password"}
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "login-error" : undefined}
          className={`min-h-16 w-full rounded-2xl border-2 bg-white pr-16 pl-5 text-xl text-tinta outline-none transition-colors focus:border-turquesa ${
            state.error ? "border-red-600" : "border-linea"
          }`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
          className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-xl text-tinta-suave transition-colors hover:bg-niebla"
        >
          {show ? <EyeOff className="size-6" strokeWidth={1.75} /> : <Eye className="size-6" strokeWidth={1.75} />}
        </button>
      </div>
      {state.error && (
        <p id="login-error" role="alert" className="mt-3 text-base font-semibold text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-dark mt-6 w-full disabled:opacity-70">
        <LogIn className="size-6" strokeWidth={1.75} aria-hidden="true" />
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
