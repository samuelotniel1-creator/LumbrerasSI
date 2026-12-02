-- Solicitudes enviadas desde el cuestionario del sitio.
-- Ejecutar una vez en Supabase: SQL Editor → New query → pegar y Run.

create table if not exists public.solicitudes (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  servicio    text not null,
  necesidad   text not null,
  lugar       text not null,
  cuando      text not null,
  comunidad   text not null,
  comentario  text,
  estado      text not null default 'nueva'
              check (estado in ('nueva', 'contactada', 'agendada', 'cerrada'))
);

create index if not exists solicitudes_created_at_idx on public.solicitudes (created_at desc);

-- RLS activado y sin políticas: nadie con la clave pública puede leer ni escribir.
-- El sitio inserta desde el servidor con la clave secreta.
alter table public.solicitudes enable row level security;

-- Los proyectos nuevos de Supabase no dan permisos automáticos: solo el servidor (service_role) accede.
grant select, insert, update, delete on table public.solicitudes to service_role;
