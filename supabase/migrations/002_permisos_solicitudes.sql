-- Permisos para que el servidor del sitio (clave secreta = rol service_role) pueda guardar y leer solicitudes.
-- Las claves públicas (anon / authenticated) siguen sin acceso.
-- Ejecutar una vez en Supabase: SQL Editor → New query → pegar y Run.

grant select, insert, update, delete on table public.solicitudes to service_role;
