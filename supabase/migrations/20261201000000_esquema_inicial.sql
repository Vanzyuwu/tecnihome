-- ════════════════════════════════════════════════════════════════════
-- Tecnihome ayudando con sentido: esquema inicial
-- docs/02_diseno_y_arquitectura.md §5 y §6, docs/05_panel_admin.md
--
-- Reglas que no se negocian:
--  * RLS activado en TODAS las tablas.
--  * Escribir requiere estar en la tabla `admins` (no basta con tener sesión).
--  * Lectura pública solo de lo que se muestra en la página.
-- Se ejecuta una sola vez en el editor SQL de Supabase.
-- ════════════════════════════════════════════════════════════════════

-- ── Admins y función de verificación ────────────────────────────────
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now()
);
alter table public.admins enable row level security;

-- Cada usuario puede ver solo su propia fila (así la app sabe si es admin).
-- Nadie puede insertar, editar ni borrar desde la app: se carga a mano.
create policy "cada uno ve su fila" on public.admins
  for select using (user_id = (select auth.uid()));

-- es_admin(): usada por todas las reglas de escritura. Es SECURITY DEFINER
-- para no depender de las reglas de `admins` (y evitar que se llamen a sí
-- mismas). search_path vacío para que nadie pueda suplantar tablas.
create function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.es_admin() from public;
grant execute on function public.es_admin() to anon, authenticated;

-- ── Categorías ──────────────────────────────────────────────────────
create table public.categorias (
  id bigint generated always as identity primary key,
  nombre text not null check (char_length(nombre) between 1 and 60),
  orden int not null default 0
);
alter table public.categorias enable row level security;
create policy "lectura publica" on public.categorias for select using (true);
create policy "solo admin escribe" on public.categorias for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Productos ───────────────────────────────────────────────────────
create table public.productos (
  id bigint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  nombre text not null check (char_length(nombre) between 1 and 80),
  descripcion text not null default '' check (char_length(descripcion) <= 300),
  material text check (char_length(material) <= 80),
  medidas text check (char_length(medidas) <= 80),
  categoria_id bigint references public.categorias (id) on delete set null,
  zonas text[] not null default '{}' check (zonas <@ array['WC', 'Ducha', 'Tina']),
  manual_pdf text,
  agotado boolean not null default false,
  destacado boolean not null default false,
  activo boolean not null default true,
  creado_en timestamptz not null default now()
);
alter table public.productos enable row level security;
create policy "lectura publica de activos" on public.productos for select
  using (activo or public.es_admin());
create policy "solo admin escribe" on public.productos for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Variantes (los precios viven solo aquí) ─────────────────────────
create table public.variantes (
  id bigint generated always as identity primary key,
  producto_id bigint not null references public.productos (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 40),
  descripcion text check (char_length(descripcion) <= 200),
  precio_solo int not null check (precio_solo > 0),
  precio_instalado int not null check (precio_instalado >= precio_solo),
  carga_maxima_kg int check (carga_maxima_kg is null or carga_maxima_kg > 0),
  orden int not null default 0,
  activo boolean not null default true
);
create index on public.variantes (producto_id);
alter table public.variantes enable row level security;
create policy "lectura publica de activas" on public.variantes for select
  using (
    (activo and exists (select 1 from public.productos p where p.id = producto_id and p.activo))
    or public.es_admin()
  );
create policy "solo admin escribe" on public.variantes for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Fotos de producto (descripción obligatoria, una principal) ─────
create table public.fotos_producto (
  id bigint generated always as identity primary key,
  producto_id bigint not null references public.productos (id) on delete cascade,
  ruta text not null,
  descripcion text not null check (char_length(descripcion) between 3 and 150),
  es_principal boolean not null default false,
  orden int not null default 0,
  creado_en timestamptz not null default now()
);
create index on public.fotos_producto (producto_id);
-- Solo una foto principal por producto.
create unique index una_principal_por_producto on public.fotos_producto (producto_id) where es_principal;
alter table public.fotos_producto enable row level security;
create policy "lectura publica de productos activos" on public.fotos_producto for select
  using (exists (select 1 from public.productos p where p.id = producto_id and p.activo) or public.es_admin());
create policy "solo admin escribe" on public.fotos_producto for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Clics de WhatsApp ───────────────────────────────────────────────
-- Sin reglas de inserción: solo se escriben con la función registrar_clic
-- (se agrega con el registro de clics). Solo el admin los lee.
create table public.clics (
  id bigint generated always as identity primary key,
  producto_id bigint references public.productos (id) on delete set null,
  variante_id bigint references public.variantes (id) on delete set null,
  tipo text not null check (tipo in ('producto', 'asesoria', 'general')),
  opcion text check (opcion in ('solo', 'instalado')),
  creado_en timestamptz not null default now()
);
alter table public.clics enable row level security;
create policy "solo admin lee" on public.clics for select using (public.es_admin());

-- Límite de clics por visitante (hash temporal; nadie lo lee desde la app).
create table public.limite_clics (
  hash text primary key,
  cantidad int not null default 1,
  creado_en timestamptz not null default now()
);
alter table public.limite_clics enable row level security;

-- ── Configuración (una sola fila): tema, horario y fotos de la página ─
create table public.configuracion (
  id int primary key default 1 check (id = 1),
  tema text not null default 'calido' check (tema in ('calido', 'calma', 'fresco', 'energia')),
  dias_atencion int[] not null default '{1,2,3,4,5}', -- 1 = lunes … 7 = domingo
  hora_inicio time not null default '09:00',
  hora_termino time not null default '19:00' check (hora_termino > hora_inicio),
  foto_portada text,
  foto_portada_descripcion text check (char_length(foto_portada_descripcion) <= 150),
  foto_productos text,
  foto_productos_descripcion text check (char_length(foto_productos_descripcion) <= 150),
  foto_envios text,
  foto_envios_descripcion text check (char_length(foto_envios_descripcion) <= 150),
  foto_contacto text,
  foto_contacto_descripcion text check (char_length(foto_contacto_descripcion) <= 150),
  actualizado_en timestamptz not null default now()
);
insert into public.configuracion (id) values (1);
alter table public.configuracion enable row level security;
create policy "lectura publica" on public.configuracion for select using (true);
create policy "solo admin actualiza" on public.configuracion for update
  using (public.es_admin()) with check (public.es_admin());

-- ── Textos editables (clave → texto plano) ─────────────────────────
-- Las claves válidas y sus límites viven en lib/textos.ts (se validan con Zod).
create table public.textos (
  clave text primary key check (clave ~ '^[a-z0-9_.]+$'),
  valor text not null check (char_length(valor) <= 600),
  actualizado_en timestamptz not null default now()
);
alter table public.textos enable row level security;
create policy "lectura publica" on public.textos for select using (true);
create policy "solo admin escribe" on public.textos for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Preguntas frecuentes ────────────────────────────────────────────
create table public.preguntas_frecuentes (
  id bigint generated always as identity primary key,
  pregunta text not null check (char_length(pregunta) between 5 and 120),
  respuesta text not null check (char_length(respuesta) between 5 and 600),
  orden int not null default 0,
  visible boolean not null default true
);
alter table public.preguntas_frecuentes enable row level security;
create policy "lectura publica de visibles" on public.preguntas_frecuentes for select
  using (visible or public.es_admin());
create policy "solo admin escribe" on public.preguntas_frecuentes for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Reseñas ─────────────────────────────────────────────────────────
create table public.resenas (
  id bigint generated always as identity primary key,
  nombre text not null check (char_length(nombre) between 1 and 40),
  comuna text not null check (char_length(comuna) between 1 and 40),
  texto text not null check (char_length(texto) between 5 and 400),
  visible boolean not null default true,
  creado_en timestamptz not null default now()
);
alter table public.resenas enable row level security;
create policy "lectura publica de visibles" on public.resenas for select
  using (visible or public.es_admin());
create policy "solo admin escribe" on public.resenas for all
  using (public.es_admin()) with check (public.es_admin());

-- ── Storage: buckets con tipo y peso limitados ─────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('fotos', 'fotos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('manuales', 'manuales', true, 10485760, array['application/pdf']);

-- Lectura pública (los buckets son públicos); escritura solo admin.
create policy "admin sube archivos" on storage.objects for insert to authenticated
  with check (bucket_id in ('fotos', 'manuales') and public.es_admin());
create policy "admin actualiza archivos" on storage.objects for update to authenticated
  using (bucket_id in ('fotos', 'manuales') and public.es_admin());
create policy "admin borra archivos" on storage.objects for delete to authenticated
  using (bucket_id in ('fotos', 'manuales') and public.es_admin());

-- ── Permisos de tabla (mínimos necesarios) ─────────────────────────
-- El proyecto se crea SIN "dar acceso automático a tablas nuevas": cada
-- permiso se da aquí a mano. Los permisos dicen QUÉ operación se puede
-- intentar; las reglas RLS de arriba deciden QUÉ FILAS y QUIÉN.
--  * anon (visitantes): solo leer lo que se muestra en la página.
--  * authenticated (sesión iniciada): leer y escribir, pero RLS exige
--    estar en `admins` para escribir.
--  * clics y limite_clics: nadie escribe directo; se hará con una función.
grant select on
  public.categorias, public.productos, public.variantes, public.fotos_producto,
  public.configuracion, public.textos, public.preguntas_frecuentes, public.resenas
  to anon, authenticated;

grant insert, update, delete on
  public.categorias, public.productos, public.variantes, public.fotos_producto,
  public.textos, public.preguntas_frecuentes, public.resenas
  to authenticated;

grant update on public.configuracion to authenticated;
grant select on public.admins, public.clics to authenticated;

-- service_role solo se usa desde el panel de Supabase, nunca en la app.
grant all on all tables in schema public to service_role;
