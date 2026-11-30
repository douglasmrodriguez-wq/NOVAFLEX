-- Migración: panel de administración (Tarea #7 del plan aprobado)
-- Agrega: profiles.role, función privada es_admin(), políticas RLS "solo admin"
-- adicionales (sin tocar las de autoservicio ya existentes), tabla error_log,
-- y el rate limiter de 09-SEGURIDAD.md para el endpoint de invitar usuarios.

-- 1) Columna de rol en profiles (default 'user' = nadie queda admin por accidente)
alter table public.profiles
  add column if not exists role text not null default 'user';

alter table public.profiles
  add constraint profiles_role_check check (role in ('user', 'admin'));

-- 2) Esquema privado + función de verificación de admin (security definer,
--    evita repetir el join en cada política — patrón de 09-SEGURIDAD.md).
create schema if not exists private;

-- El esquema "private" no es de uso público (a diferencia de "public"), así
-- que un rol nuevo no puede ni siquiera referenciar lo que hay adentro sin
-- este permiso de uso — sin él, la política de abajo fallaría con "permiso
-- denegado para el esquema private" al intentar llamar a es_admin().
grant usage on schema private to authenticated, service_role;

create or replace function private.es_admin()
returns boolean
language sql security definer stable set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke execute on function private.es_admin() from anon, authenticated;
grant execute on function private.es_admin() to service_role;
-- La función corre con privilegios del dueño (security definer), así que las
-- políticas RLS de abajo SÍ pueden ejecutarla aunque el rol público no tenga
-- permiso directo de EXECUTE (Postgres permite invocarla desde la política).
grant execute on function private.es_admin() to authenticated;

-- 3) Políticas RLS "solo admin" — ADITIVAS, nunca reemplazan el autoservicio.
--    Postgres combina políticas del mismo comando con OR: un usuario normal
--    sigue viendo solo lo suyo (su política propia), y un admin ve todo
--    además de lo suyo (su política propia + esta).
create policy admin_lee_todo on public.profiles
  for select using (private.es_admin());

create policy admin_lee_todo on public.sesiones_ejercicio
  for select using (private.es_admin());

create policy admin_lee_todo on public.eventos
  for select using (private.es_admin());

create policy admin_lee_todo on public.hitos
  for select using (private.es_admin());

create policy admin_lee_todo on public.subscriptions
  for select using (private.es_admin());

create policy admin_lee_todo on public.ejercicios
  for select using (private.es_admin());

-- 4) Tabla de errores de cliente (error_log) — para la sección "Errores" del panel.
create table if not exists public.error_log (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  mensaje text not null,
  contexto text,
  pantalla text,
  creado_en timestamptz not null default now()
);

create index if not exists error_log_creado_en_idx on public.error_log (creado_en desc);
create index if not exists error_log_user_id_idx on public.error_log (user_id);

alter table public.error_log enable row level security;

-- Cualquier usuario autenticado (o anónimo, por si el error ocurre antes del
-- login) puede insertar SU PROPIO error; nunca el de otro.
create policy error_log_insert_propio on public.error_log
  for insert with check (
    user_id is null or user_id = (select auth.uid())
  );

-- Solo el admin puede leer el log de errores.
create policy error_log_select_admin on public.error_log
  for select using (private.es_admin());

-- 5) Rate limiting (patrón canónico de 09-SEGURIDAD.md), para el endpoint
--    admin-invite: si el token de sesión del admin se filtra, no permite
--    inundar la API de invitaciones.
create table if not exists private.rate_limit_hits (
  key text not null,
  at  timestamptz not null default now()
);

create index if not exists rate_limit_hits_key_at_idx
  on private.rate_limit_hits (key, at desc);

create or replace function public.check_rate_limit(
  p_key text, p_max int, p_window_seconds int
) returns boolean
language plpgsql security definer set search_path = '' as $$
declare v_count int;
begin
  delete from private.rate_limit_hits
    where key = p_key and at < now() - make_interval(secs => p_window_seconds * 4);

  insert into private.rate_limit_hits (key) values (p_key);

  select count(*) into v_count from private.rate_limit_hits
    where key = p_key and at > now() - make_interval(secs => p_window_seconds);

  return v_count <= p_max;
end $$;

revoke execute on function public.check_rate_limit(text, int, int) from public, anon, authenticated;
