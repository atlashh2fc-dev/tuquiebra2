-- Tu Quiebra 2.0 — almacenamiento de consultas del formulario de contacto.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  nombre        text not null check (char_length(trim(nombre)) between 2 and 120),
  email         text not null check (position('@' in email) > 1 and char_length(email) <= 180),
  telefono      text not null check (char_length(trim(telefono)) between 6 and 30),
  empresa       text check (char_length(empresa) <= 160),
  servicio      text not null,
  mensaje       text not null check (char_length(trim(mensaje)) between 10 and 4000),
  origen        text not null default 'web',
  -- Página desde la que se envió la consulta, útil para atribución.
  pagina        text,
  estado        text not null default 'nuevo'
                check (estado in ('nuevo', 'contactado', 'en_proceso', 'cerrado'))
);

comment on table public.leads is 'Consultas enviadas desde el formulario de contacto de tuquiebra.cl';

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_estado_idx on public.leads (estado);

-- RLS activo y sin políticas públicas: la escritura se hace exclusivamente
-- desde el servidor (Server Action) con la service role key, nunca desde el navegador.
alter table public.leads enable row level security;

revoke all on public.leads from anon, authenticated;
