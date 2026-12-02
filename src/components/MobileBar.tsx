import { ClipboardList } from "lucide-react";
import { directMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { RequestButton } from "./RequestContext";

/** Barra fija inferior en celulares: las dos acciones siempre a la mano. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-linea bg-white/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-20px_rgb(0_36_56/0.4)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-[1fr_auto] gap-2.5">
        <RequestButton className="btn btn-dark min-h-14 px-4 text-[1.0625rem]">
          <ClipboardList className="hidden size-6 shrink-0 min-[400px]:block" strokeWidth={1.75} aria-hidden="true" />
          Solicitar servicio
        </RequestButton>
        <a
          href={whatsappUrl(directMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa min-h-14 px-5 text-[1.0625rem]"
        >
          <WhatsAppIcon className="size-6 shrink-0" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
