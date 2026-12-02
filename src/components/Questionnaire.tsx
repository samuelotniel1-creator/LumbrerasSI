"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Pencil,
  ReceiptText,
  Store,
  Tractor,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  communities,
  otherTask,
  places,
  services,
  timings,
  type ServiceId,
} from "@/config/site";
import type { LandingImages } from "@/config/landing-images";
import {
  buildRequestMessage,
  directMessage,
  whatsappUrl,
  type RequestAnswers,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type Props = {
  open: boolean;
  images: LandingImages;
  initialService?: ServiceId;
  onClose: () => void;
};

const TOTAL_QUESTIONS = 5;
const STEP_COMMENT = 5;
const STEP_SUMMARY = 6;

const placeIcons: Record<string, LucideIcon> = {
  Casa: Home,
  Negocio: Store,
  Rancho: Tractor,
  "Otro lugar": MapPin,
};

const timingIcons: Record<string, LucideIcon> = {
  "Lo antes posible": Zap,
  "Esta semana": CalendarDays,
  "No tengo prisa": Clock,
  "Solo quiero una cotización": ReceiptText,
};

export default function Questionnaire({ open, images, initialService, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savedRef = useRef<string | null>(null);

  const preselected = services.find((s) => s.id === initialService);
  const [serviceId, setServiceId] = useState<ServiceId | undefined>(preselected?.id);
  const [answers, setAnswers] = useState<RequestAnswers>(
    preselected ? { service: preselected.name } : {},
  );
  const [step, setStep] = useState(preselected ? 1 : 0);
  const [otherCommunity, setOtherCommunity] = useState(false);
  const [communityText, setCommunityText] = useState("");
  const [returnToSummary, setReturnToSummary] = useState(false);

  const service = services.find((s) => s.id === serviceId);

  // Abrir y cerrar el <dialog> nativo.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Llevar el foco al título de cada pregunta para lectores de pantalla.
  useEffect(() => {
    if (open) headingRef.current?.focus({ preventScroll: true });
  }, [step, open]);

  useEffect(() => () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
  }, []);

  function goTo(next: number) {
    setStep(next);
  }

  function nextAfterAnswer() {
    if (returnToSummary) {
      setReturnToSummary(false);
      return STEP_SUMMARY;
    }
    return step + 1;
  }

  function choose(patch: RequestAnswers, extra?: () => void) {
    setAnswers((a) => ({ ...a, ...patch }));
    extra?.();
    const next = nextAfterAnswer();
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => goTo(next), 260);
  }

  function chooseService(id: ServiceId) {
    const s = services.find((x) => x.id === id)!;
    const changed = id !== serviceId;
    setServiceId(id);
    // Si cambia el servicio, la respuesta de la pregunta 2 ya no aplica.
    if (changed) {
      setAnswers((a) => ({ ...a, service: s.name, task: undefined }));
      setReturnToSummary(false);
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      advanceTimer.current = setTimeout(() => goTo(1), 260);
    } else {
      choose({ service: s.name });
    }
  }

  function edit(target: number) {
    setReturnToSummary(true);
    goTo(target);
  }

  function back() {
    setReturnToSummary(false);
    goTo(Math.max(0, step - 1));
  }

  const isQuestion = step < STEP_COMMENT;
  const progressLabel = isQuestion
    ? `Pregunta ${step + 1} de ${TOTAL_QUESTIONS}`
    : step === STEP_COMMENT
      ? "Último paso (opcional)"
      : "Revisa tu solicitud";
  const filledSegments = Math.min(step, TOTAL_QUESTIONS) + (isQuestion ? 1 : 0);

  const message = buildRequestMessage(answers);
  const tasks = service ? [...service.tasks, otherTask] : [otherTask];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cuestionario-titulo"
      className="cuestionario fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-tinta sm:m-auto sm:h-auto sm:max-h-[min(880px,92dvh)] sm:w-[min(660px,92vw)] sm:rounded-[28px] sm:shadow-alta"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        {/* Encabezado */}
        <div className="border-b border-linea px-5 pt-4 pb-4 sm:px-8 sm:pt-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-base font-bold text-tinta-suave" aria-live="polite">
              {progressLabel}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="-mr-2 inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-display text-base font-bold text-petroleo transition-colors hover:bg-niebla"
            >
              Cerrar
              <X className="size-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-colors duration-500 ${
                  i < filledSegments ? "bg-turquesa" : "bg-linea"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8">
          <div key={step} className="paso-entra">
            {step === 0 && (
              <Question title="¿Qué servicio necesitas?" headingRef={headingRef}>
                <div className="grid gap-3">
                  {services.map((s) => (
                    <OptionButton
                      key={s.id}
                      selected={serviceId === s.id}
                      onClick={() => chooseService(s.id)}
                      leading={
                        <Image
                          src={images[s.id].src}
                          alt=""
                          width={112}
                          height={112}
                          className="size-14 shrink-0 rounded-xl object-cover"
                        />
                      }
                    >
                      {s.name}
                    </OptionButton>
                  ))}
                </div>
              </Question>
            )}

            {step === 1 && (
              <Question
                title="¿Qué necesitas hacer?"
                hint={service ? `Servicio: ${service.name}` : undefined}
                headingRef={headingRef}
              >
                <div className="grid gap-3">
                  {tasks.map((t) => (
                    <OptionButton
                      key={t}
                      selected={answers.task === t}
                      onClick={() => choose({ task: t })}
                    >
                      {t}
                    </OptionButton>
                  ))}
                </div>
              </Question>
            )}

            {step === 2 && (
              <Question title="¿Dónde necesitas el servicio?" headingRef={headingRef}>
                <div className="grid grid-cols-2 gap-3">
                  {places.map((p) => {
                    const Icon = placeIcons[p];
                    return (
                      <OptionButton
                        key={p}
                        tile
                        selected={answers.place === p}
                        onClick={() => choose({ place: p })}
                        leading={<IconBadge icon={Icon} />}
                      >
                        {p}
                      </OptionButton>
                    );
                  })}
                </div>
              </Question>
            )}

            {step === 3 && (
              <Question title="¿Cuándo lo necesitas?" headingRef={headingRef}>
                <div className="grid gap-3">
                  {timings.map((t) => (
                    <OptionButton
                      key={t}
                      selected={answers.timing === t}
                      onClick={() => choose({ timing: t })}
                      leading={<IconBadge icon={timingIcons[t]} />}
                    >
                      {t}
                    </OptionButton>
                  ))}
                </div>
              </Question>
            )}

            {step === 4 && (
              <Question title="¿En qué comunidad te encuentras?" headingRef={headingRef}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {communities.map((c) => (
                    <OptionButton
                      key={c}
                      selected={!otherCommunity && answers.community === c}
                      onClick={() => {
                        setOtherCommunity(false);
                        choose({ community: c });
                      }}
                    >
                      {c}
                    </OptionButton>
                  ))}
                  <OptionButton
                    selected={otherCommunity}
                    onClick={() => setOtherCommunity(true)}
                  >
                    Otra comunidad
                  </OptionButton>
                </div>
                {otherCommunity && (
                  <form
                    className="paso-entra mt-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const value = communityText.trim();
                      if (value) choose({ community: value });
                    }}
                  >
                    <label htmlFor="comunidad" className="block font-display text-lg font-bold text-petroleo">
                      Escribe el nombre de tu comunidad
                    </label>
                    <input
                      id="comunidad"
                      autoFocus
                      value={communityText}
                      onChange={(e) => setCommunityText(e.target.value)}
                      autoComplete="address-level3"
                      className="mt-3 min-h-16 w-full rounded-2xl border-2 border-linea bg-white px-5 text-xl text-tinta outline-none transition-colors focus:border-turquesa"
                    />
                    <button
                      type="submit"
                      disabled={!communityText.trim()}
                      className="btn btn-dark mt-4 w-full disabled:cursor-not-allowed disabled:bg-linea disabled:text-tinta-suave disabled:shadow-none"
                    >
                      Continuar
                      <ChevronRight className="size-6" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </Question>
            )}

            {step === STEP_COMMENT && (
              <Question
                title="¿Quieres agregar algo más?"
                hint="Puedes dejarlo en blanco. Por ejemplo: la marca del equipo, desde cuándo falla o una referencia de tu casa."
                headingRef={headingRef}
              >
                <label htmlFor="comentario" className="sr-only">
                  Comentario adicional (opcional)
                </label>
                <textarea
                  id="comentario"
                  rows={5}
                  value={answers.comment ?? ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, comment: e.target.value }))}
                  maxLength={500}
                  className="w-full resize-none rounded-2xl border-2 border-linea bg-white px-5 py-4 text-xl leading-relaxed text-tinta outline-none transition-colors focus:border-turquesa"
                />
                <button
                  type="button"
                  onClick={() => {
                    setReturnToSummary(false);
                    goTo(STEP_SUMMARY);
                  }}
                  className="btn btn-dark mt-4 w-full"
                >
                  {answers.comment?.trim() ? "Ver mi solicitud" : "Continuar sin comentario"}
                  <ChevronRight className="size-6" strokeWidth={2} aria-hidden="true" />
                </button>
              </Question>
            )}

            {step === STEP_SUMMARY && (
              <Question
                title="Tu solicitud está lista"
                hint="Este es el mensaje que vas a enviar. Puedes cambiar cualquier respuesta."
                headingRef={headingRef}
              >
                <div className="relative rounded-[22px] rounded-tl-md bg-wa-burbuja p-5 text-[1.0625rem] sm:p-6">
                  <p className="text-tinta">
                    Hola, Lumbreras Servicios Integrales. Quiero consultar disponibilidad y cotización:
                  </p>
                  <dl className="mt-4 divide-y divide-wa/10">
                    <SummaryRow label="Servicio" value={answers.service} onEdit={() => edit(0)} />
                    <SummaryRow label="Necesito" value={answers.task} onEdit={() => edit(1)} />
                    <SummaryRow label="Lugar" value={answers.place} onEdit={() => edit(2)} />
                    <SummaryRow label="Cuándo" value={answers.timing} onEdit={() => edit(3)} />
                    <SummaryRow label="Comunidad" value={answers.community} onEdit={() => edit(4)} />
                    {answers.comment?.trim() && (
                      <SummaryRow
                        label="Comentario"
                        value={answers.comment.trim()}
                        onEdit={() => edit(STEP_COMMENT)}
                      />
                    )}
                  </dl>
                </div>

                <p className="mt-5 text-base text-tinta-suave">
                  Esto no es una reservación. Te responderemos por WhatsApp para confirmar
                  disponibilidad y precio.
                </p>
              </Question>
            )}
          </div>
        </div>

        {/* Pie */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-linea px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-4">
          {step === STEP_SUMMARY && (
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                // Respaldo en la base de datos; no bloquea la apertura de WhatsApp.
                const snapshot = JSON.stringify(answers);
                if (savedRef.current === snapshot) return;
                savedRef.current = snapshot;
                fetch("/api/solicitudes", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: snapshot,
                  keepalive: true,
                }).catch(() => {});
              }}
              className="btn btn-wa min-h-16 w-full text-xl"
            >
              <WhatsAppIcon className="size-7" />
              Enviar por WhatsApp
            </a>
          )}
          {step > 0 ? (
            <button
              type="button"
              onClick={back}
              className="-ml-3 inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-display text-lg font-bold text-petroleo transition-colors hover:bg-niebla"
            >
              <ArrowLeft className="size-5" strokeWidth={2} aria-hidden="true" />
              Atrás
            </button>
          ) : (
            <span />
          )}
          {step !== STEP_SUMMARY && (
            <a
              href={whatsappUrl(directMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-base font-semibold text-wa underline decoration-wa/30 underline-offset-4 transition-colors hover:decoration-wa"
            >
              <WhatsAppIcon className="size-5" />
              Prefiero escribir directo
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

function Question({
  title,
  hint,
  headingRef,
  children,
}: {
  title: string;
  hint?: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2
        id="cuestionario-titulo"
        ref={headingRef}
        tabIndex={-1}
        className="text-[1.875rem] leading-tight font-extrabold outline-none sm:text-4xl"
      >
        {title}
      </h2>
      {hint && <p className="mt-2 text-lg text-tinta-suave">{hint}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function OptionButton({
  selected,
  onClick,
  leading,
  tile = false,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  leading?: React.ReactNode;
  tile?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group relative flex w-full items-center gap-4 rounded-2xl border-2 bg-white text-left font-display text-lg leading-snug font-bold text-petroleo transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] ${
        tile ? "min-h-32 flex-col justify-center p-4 text-center" : "min-h-[4.5rem] px-4 py-3"
      } ${
        selected
          ? "border-turquesa bg-turquesa-100"
          : "border-linea hover:border-petroleo/30 hover:bg-niebla"
      }`}
    >
      {leading}
      <span className={tile ? "" : "flex-1"}>{children}</span>
      {!tile && (
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors ${
            selected ? "bg-turquesa text-white" : "bg-niebla text-tinta-suave"
          }`}
          aria-hidden="true"
        >
          {selected ? (
            <Check className="size-5" strokeWidth={2.5} />
          ) : (
            <ChevronRight className="size-5" strokeWidth={2} />
          )}
        </span>
      )}
      {tile && selected && (
        <span className="absolute top-3 right-3 grid size-7 place-items-center rounded-full bg-turquesa text-white" aria-hidden="true">
          <Check className="size-4" strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
}

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-niebla text-petroleo">
      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value?: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-3">
      <div className="min-w-0">
        <dt className="text-sm font-semibold tracking-wide text-wa uppercase">{label}</dt>
        <dd className="mt-0.5 font-display text-lg font-bold break-words text-tinta">
          {value || "Sin responder"}
        </dd>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-base font-semibold text-petroleo transition-colors hover:bg-white/70"
        aria-label={`Cambiar ${label.toLowerCase()}`}
      >
        <Pencil className="size-4" strokeWidth={2} aria-hidden="true" />
        Cambiar
      </button>
    </div>
  );
}
