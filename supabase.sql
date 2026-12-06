-- =====================================================================
--  BURBUJA · Base de datos para Supabase
--  Cómo usarlo: Supabase → SQL Editor → New query → pega todo esto → Run
--  Se puede ejecutar varias veces sin romper nada.
-- =====================================================================


-- ---------- Tablas ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique not null check (username ~ '^[a-z0-9_.]{3,20}$'),
  name        text not null default '',
  bio         text default '',
  status      text default '',
  h           int  default 200,
  frame       text default '',
  banner      text default 'colinas',
  banner_img  text,
  av_mode     text default 'personaje',
  photo       text,
  ch          jsonb default '{}'::jsonb,
  note        text,
  note_at     timestamptz,
  updated_at  timestamptz default now(),
  created_at  timestamptz default now()
);

create table if not exists public.follows (
  follower   uuid references public.profiles(id) on delete cascade,
  followee   uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (follower, followee),
  check (follower <> followee)
);

create table if not exists public.chats (
  id         uuid primary key default gen_random_uuid(),
  is_group   boolean default false,
  name       text,
  h          int default 200,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

create table if not exists public.chat_members (
  chat_id   uuid references public.chats(id) on delete cascade,
  user_id   uuid references public.profiles(id) on delete cascade,
  last_read timestamptz,
  joined_at timestamptz default now(),
  primary key (chat_id, user_id)
);

create table if not exists public.messages (
  id         text primary key,
  chat_id    uuid not null references public.chats(id) on delete cascade,
  sender     uuid not null references public.profiles(id) on delete cascade,
  body       jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);
create index if not exists messages_chat_time on public.messages (chat_id, created_at desc);

create table if not exists public.posts (
  id         text primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  body       jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);
create index if not exists posts_time on public.posts (created_at desc);

create table if not exists public.likes (
  post_id    text references public.posts(id) on delete cascade,
  user_id    uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);

create table if not exists public.comments (
  id         text primary key,
  post_id    text not null references public.posts(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  text       text not null check (length(text) <= 1000),
  created_at timestamptz default now()
);

create table if not exists public.poll_votes (
  post_id    text references public.posts(id) on delete cascade,
  user_id    uuid references public.profiles(id) on delete cascade,
  opt        int not null,
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);

create table if not exists public.stories (
  id         text primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  body       jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  from_user  uuid references public.profiles(id) on delete cascade,
  kind       text not null,
  post_id    text,
  text       text,
  read       boolean default false,
  created_at timestamptz default now()
);
create index if not exists notifications_user on public.notifications (user_id, created_at desc);

create table if not exists public.stickers (
  id         text primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  type       text not null,
  name       text,
  code       text,
  url        text not null,
  shared     boolean default true,
  created_at timestamptz default now()
);

-- ---------- Funciones de ayuda (evitan bucles en las reglas) ----------
create or replace function public.is_member(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.chat_members where chat_id = c and user_id = auth.uid())
$$;

create or replace function public.is_chat_creator(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.chats where id = c and created_by = auth.uid())
$$;

-- ---------- Seguridad: cada uno solo puede tocar lo suyo ----------
alter table public.profiles      enable row level security;
alter table public.follows       enable row level security;
alter table public.chats         enable row level security;
alter table public.chat_members  enable row level security;
alter table public.messages      enable row level security;
alter table public.posts         enable row level security;
alter table public.likes         enable row level security;
alter table public.comments      enable row level security;
alter table public.poll_votes    enable row level security;
alter table public.stories       enable row level security;
alter table public.notifications enable row level security;
alter table public.stickers      enable row level security;

do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public'
    and tablename in ('profiles','follows','chats','chat_members','messages','posts','likes','comments','poll_votes','stories','notifications','stickers')
  loop execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename); end loop;
end $$;

-- perfiles
create policy "ver perfiles"       on public.profiles for select to authenticated using (true);
create policy "crear mi perfil"    on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "editar mi perfil"   on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- seguidores
create policy "ver seguidores"     on public.follows for select to authenticated using (true);
create policy "seguir"             on public.follows for insert to authenticated with check (follower = auth.uid());
create policy "dejar de seguir"    on public.follows for delete to authenticated using (follower = auth.uid());
-- chats
create policy "ver mis chats"      on public.chats for select to authenticated using (public.is_member(id) or created_by = auth.uid());
create policy "crear chats"        on public.chats for insert to authenticated with check (created_by = auth.uid());
create policy "editar mis chats"   on public.chats for update to authenticated using (public.is_member(id));
create policy "ver miembros"       on public.chat_members for select to authenticated using (public.is_member(chat_id) or user_id = auth.uid());
create policy "añadir miembros"    on public.chat_members for insert to authenticated with check (public.is_chat_creator(chat_id));
create policy "marcar leído"       on public.chat_members for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "salir del chat"     on public.chat_members for delete to authenticated using (user_id = auth.uid());
-- mensajes (los miembros pueden actualizar: reacciones, juegos y borrados)
create policy "leer mensajes"      on public.messages for select to authenticated using (public.is_member(chat_id));
create policy "enviar mensajes"    on public.messages for insert to authenticated with check (sender = auth.uid() and public.is_member(chat_id));
create policy "actualizar mensajes" on public.messages for update to authenticated using (public.is_member(chat_id)) with check (public.is_member(chat_id));
-- publicaciones
create policy "ver publicaciones"  on public.posts for select to authenticated using (true);
create policy "publicar"           on public.posts for insert to authenticated with check (user_id = auth.uid());
create policy "editar publicación" on public.posts for update to authenticated using (user_id = auth.uid());
create policy "borrar publicación" on public.posts for delete to authenticated using (user_id = auth.uid());
create policy "ver me gusta"       on public.likes for select to authenticated using (true);
create policy "dar me gusta"       on public.likes for insert to authenticated with check (user_id = auth.uid());
create policy "quitar me gusta"    on public.likes for delete to authenticated using (user_id = auth.uid());
create policy "ver comentarios"    on public.comments for select to authenticated using (true);
create policy "comentar"           on public.comments for insert to authenticated with check (user_id = auth.uid());
create policy "borrar comentario"  on public.comments for delete to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.posts p where p.id = post_id and p.user_id = auth.uid()));
create policy "ver votos"          on public.poll_votes for select to authenticated using (true);
create policy "votar"              on public.poll_votes for insert to authenticated with check (user_id = auth.uid());
create policy "cambiar voto"       on public.poll_votes for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- historias (duran 24 horas)
-- Las historias se guardan para siempre en el perfil de cada uno (la app solo enseña arriba las de las últimas 24 h)
create policy "ver historias"      on public.stories for select to authenticated using (true);
create policy "subir historia"     on public.stories for insert to authenticated with check (user_id = auth.uid());
create policy "borrar historia"    on public.stories for delete to authenticated using (user_id = auth.uid());
-- notificaciones
create policy "ver mis avisos"     on public.notifications for select to authenticated using (user_id = auth.uid());
create policy "enviar avisos"      on public.notifications for insert to authenticated with check (from_user = auth.uid());
create policy "leer mis avisos"    on public.notifications for update to authenticated using (user_id = auth.uid());
-- stickers y emojis de la comunidad
create policy "ver stickers"       on public.stickers for select to authenticated using (shared or user_id = auth.uid());
create policy "crear stickers"     on public.stickers for insert to authenticated with check (user_id = auth.uid());
create policy "editar stickers"    on public.stickers for update to authenticated using (user_id = auth.uid());
create policy "borrar stickers"    on public.stickers for delete to authenticated using (user_id = auth.uid());

-- ---------- Tiempo real ----------
alter table public.likes      replica identity full;
alter table public.follows    replica identity full;
alter table public.poll_votes replica identity full;
alter table public.posts      replica identity full;
alter table public.stories    replica identity full;
alter table public.stickers   replica identity full;

do $$
declare t text;
begin
  foreach t in array array['messages','chat_members','chats','posts','likes','comments','poll_votes','stories','follows','notifications','profiles','stickers'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;

-- ---------- Almacenamiento de fotos, vídeos y audios ----------
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "media ver"     on storage.objects;
drop policy if exists "media subir"   on storage.objects;
drop policy if exists "media cambiar" on storage.objects;
drop policy if exists "media borrar"  on storage.objects;
create policy "media ver"     on storage.objects for select using (bucket_id = 'media');
create policy "media subir"   on storage.objects for insert to authenticated with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "media cambiar" on storage.objects for update to authenticated using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "media borrar"  on storage.objects for delete to authenticated using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);

-- Burbuja: iniciar sesión con el nombre de usuario.
-- Devuelve el correo SOLO si la contraseña es correcta (así nadie puede averiguar correos ajenos).
create or replace function public.login_email(u text, pw text)
returns text
language sql
security definer
set search_path = public, extensions, auth
as $$
  select au.email::text
  from auth.users au
  join public.profiles p on p.id = au.id
  where p.username = lower(u)
    and coalesce(au.encrypted_password, '') <> ''
    and au.encrypted_password = extensions.crypt(pw, au.encrypted_password)
  limit 1;
$$;
revoke all on function public.login_email(text, text) from public;
grant execute on function public.login_email(text, text) to anon, authenticated;

-- Burbuja: recuperar la contraseña con una palabra secreta (sin correos).
create table if not exists public.recovery (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  word_hash  text not null,
  updated_at timestamptz default now()
);
alter table public.recovery enable row level security;  -- sin políticas: nadie puede leerla directamente

create or replace function public.set_recovery(word text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if auth.uid() is null then raise exception 'not logged in'; end if;
  if length(trim(coalesce(word, ''))) < 4 then raise exception 'short word'; end if;
  insert into public.recovery(user_id, word_hash, updated_at)
  values (auth.uid(), extensions.crypt(lower(trim(word)), extensions.gen_salt('bf')), now())
  on conflict (user_id) do update set word_hash = excluded.word_hash, updated_at = now();
end $$;

create or replace function public.has_recovery() returns boolean
language sql security definer set search_path = public as $$
  select exists(select 1 from public.recovery where user_id = auth.uid());
$$;

create or replace function public.reset_password(ident text, word text, newpw text) returns boolean
language plpgsql security definer set search_path = public, extensions, auth as $$
declare target uuid;
begin
  if length(coalesce(newpw, '')) < 6 then return false; end if;
  select au.id into target
  from auth.users au left join public.profiles p on p.id = au.id
  where (position('@' in ident) > 0 and lower(au.email) = lower(trim(ident)))
     or p.username = lower(trim(ident))
  limit 1;
  if target is null then return false; end if;
  if not exists (select 1 from public.recovery r
                 where r.user_id = target
                   and r.word_hash = extensions.crypt(lower(trim(word)), r.word_hash)) then
    return false;
  end if;
  update auth.users set encrypted_password = extensions.crypt(newpw, extensions.gen_salt('bf')), updated_at = now()
  where id = target;
  return true;
end $$;

revoke all on function public.set_recovery(text) from public;
grant execute on function public.set_recovery(text) to authenticated;
revoke all on function public.has_recovery() from public;
grant execute on function public.has_recovery() to authenticated;
revoke all on function public.reset_password(text, text, text) from public;
grant execute on function public.reset_password(text, text, text) to anon, authenticated;

-- Burbuja: permisos básicos para la app (la seguridad fila a fila la siguen dando las políticas RLS).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on all tables in schema public to anon;
grant usage, select on all sequences in schema public to anon, authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated;

-- Burbuja: guardar en la cuenta lo de cada usuario (perlas, compras, stickers propios, ajustes...)
create table if not exists public.user_data (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
drop policy if exists "ver mis datos" on public.user_data;
drop policy if exists "crear mis datos" on public.user_data;
drop policy if exists "cambiar mis datos" on public.user_data;
create policy "ver mis datos"     on public.user_data for select to authenticated using (user_id = auth.uid());
create policy "crear mis datos"   on public.user_data for insert to authenticated with check (user_id = auth.uid());
create policy "cambiar mis datos" on public.user_data for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.user_data to authenticated;

-- ---------- Grupos: admins, añadir y echar gente (diciembre 2026) ----------
alter table public.chats add column if not exists admins uuid[] not null default '{}';
alter table public.chats add column if not exists allow_add boolean not null default false;
alter table public.chats add column if not exists photo text;
alter table public.chats add column if not exists descr text;

create or replace function public.is_group_admin(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.chats where id = c and (created_by = auth.uid() or auth.uid() = any(admins)))
$$;
create or replace function public.can_add_members(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_group_admin(c)
      or exists (select 1 from public.chats where id = c and is_group and allow_add and public.is_member(c))
$$;
create or replace function public.chat_creator(c uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select created_by from public.chats where id = c
$$;
grant execute on function public.is_group_admin(uuid), public.can_add_members(uuid), public.chat_creator(uuid) to authenticated;

drop policy if exists "añadir miembros" on public.chat_members;
create policy "añadir miembros" on public.chat_members for insert to authenticated
  with check (public.can_add_members(chat_id));
drop policy if exists "salir del chat" on public.chat_members;
create policy "salir del chat" on public.chat_members for delete to authenticated
  using (user_id = auth.uid() or (public.is_group_admin(chat_id) and user_id is distinct from public.chat_creator(chat_id)));
drop policy if exists "editar mis chats" on public.chats;
create policy "editar mis chats" on public.chats for update to authenticated
  using (public.is_group_admin(id)) with check (public.is_group_admin(id));
alter table public.chat_members replica identity full;
alter table public.chats replica identity full;

-- ---------- Quién ha visto cada publicación (perlas por visitas, diciembre 2026) ----------
create table if not exists public.post_views (
  post_id    text not null references public.posts(id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);
alter table public.post_views enable row level security;
drop policy if exists "ver visitas" on public.post_views;
drop policy if exists "marcar visto" on public.post_views;
create policy "ver visitas" on public.post_views for select to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.posts p where p.id = post_id and p.user_id = auth.uid()));
create policy "marcar visto" on public.post_views for insert to authenticated
  with check (user_id = auth.uid());
grant select, insert on public.post_views to authenticated;

-- ---------- Avisos con la app cerrada (Web Push, diciembre 2026) ----------
-- Solo la función "push" (con la clave de servicio) lee y escribe estas tablas.
create table if not exists public.push_subs (
  endpoint   text primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  p256dh     text not null,
  auth       text not null,
  ua         text,
  created_at timestamptz default now()
);
create index if not exists push_subs_user on public.push_subs (user_id);
alter table public.push_subs enable row level security;
create table if not exists public.push_config (
  id      int primary key default 1,
  pub     text not null,
  priv    text not null,
  subject text not null
);
alter table public.push_config enable row level security;
revoke all on public.push_subs from anon, authenticated;
revoke all on public.push_config from anon, authenticated;
-- la función push (clave de servicio) puede leer y escribir sus tablas
grant select, insert, update, delete on public.push_subs to service_role;
grant select, insert, update, delete on public.push_config to service_role;
grant select on public.profiles, public.messages, public.chats, public.chat_members, public.notifications to service_role;

-- ===== Momento Burbu-JA (aviso diario a todos a una hora sorpresa) =====
alter table public.push_config add column if not exists moment text;
create extension if not exists pg_net;
create extension if not exists pg_cron;
select cron.unschedule('burbuja-momento') where exists (select 1 from cron.job where jobname = 'burbuja-momento');
select cron.schedule('burbuja-momento', '* 9-21 * * *',
  $$select net.http_post(url := 'https://bkwdltvhouqmfautxblk.supabase.co/functions/v1/push', headers := '{"Content-Type":"application/json"}'::jsonb, body := '{"a":"moment"}'::jsonb)$$);
