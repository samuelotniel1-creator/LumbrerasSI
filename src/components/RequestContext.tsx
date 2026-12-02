"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { LandingImages } from "@/config/landing-images";
import type { ServiceId } from "@/config/site";
import Questionnaire from "./Questionnaire";

type RequestContextValue = {
  openRequest: (serviceId?: ServiceId) => void;
};

const RequestContext = createContext<RequestContextValue | null>(null);

export function RequestProvider({ children, images }: { children: React.ReactNode; images: LandingImages }) {
  const [open, setOpen] = useState(false);
  const [initialService, setInitialService] = useState<ServiceId | undefined>();
  const [session, setSession] = useState(0);

  const openRequest = useCallback((serviceId?: ServiceId) => {
    setInitialService(serviceId);
    setSession((s) => s + 1);
    setOpen(true);
  }, []);

  return (
    <RequestContext.Provider value={{ openRequest }}>
      {children}
      <Questionnaire
        key={session}
        open={open}
        images={images}
        initialService={initialService}
        onClose={() => setOpen(false)}
      />
    </RequestContext.Provider>
  );
}

export function useRequest() {
  const ctx = useContext(RequestContext);
  if (!ctx) throw new Error("useRequest debe usarse dentro de RequestProvider");
  return ctx;
}

type RequestButtonProps = {
  serviceId?: ServiceId;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

/** Botón que abre el cuestionario, opcionalmente con un servicio ya elegido. */
export function RequestButton({ serviceId, className, children, ...rest }: RequestButtonProps) {
  const { openRequest } = useRequest();
  return (
    <button
      type="button"
      className={className}
      onClick={() => openRequest(serviceId)}
      aria-haspopup="dialog"
      {...rest}
    >
      {children}
    </button>
  );
}
