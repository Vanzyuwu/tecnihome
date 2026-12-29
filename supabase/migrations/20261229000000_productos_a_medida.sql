-- ════════════════════════════════════════════════════════════════════
-- Productos "a medida" (presentación del dueño, 29/12) y tarea 2.4
-- (guardados "todo o nada"). docs/05 §2.5 y docs/03 §6.
-- Se ejecuta una sola vez, después de las migraciones anteriores.
-- ════════════════════════════════════════════════════════════════════

-- ── 1. Productos que se cotizan con visita a terreno ────────────────
-- a_medida: no tiene "solo el producto" ni "instalado"; muestra un valor
-- referencial (o "A cotizar" si no hay) y la unidad, ej. "metro lineal".
alter table public.productos
  add column a_medida boolean not null default false,
  add column unidad_precio text
    check (unidad_precio is null or char_length(unidad_precio) between 2 and 30);

alter table public.variantes
  alter column precio_solo drop not null,
  alter column precio_instalado drop not null,
  add column precio_referencia int check (precio_referencia is null or precio_referencia > 0),
  -- Los dos precios de siempre, o ninguno (producto a medida).
  add constraint precios_coherentes check (
    (precio_solo is not null and precio_instalado is not null and precio_referencia is null)
    or (precio_solo is null and precio_instalado is null)
  );

-- ── 2. Guardados "todo o nada" ──────────────────────────────────────
-- Cada función corre en una sola transacción: si algo falla, no queda
-- nada a medias. Son SECURITY INVOKER (lo normal): las reglas RLS siguen
-- exigiendo estar en `admins`. Además lo revisan al empezar.

create function public.guardar_producto(p_id bigint, p_slug text, p_datos jsonb, p_variantes jsonb)
returns bigint
language plpgsql
set search_path = ''
as $$
declare
  v_id bigint := p_id;
  v_medida boolean := coalesce((p_datos->>'a_medida')::boolean, false);
  v jsonb;
  v_orden int := 0;
  v_quedan bigint[] := '{}';
  v_variante bigint;
begin
  if not public.es_admin() then raise exception 'sin permiso' using errcode = '42501'; end if;
  if jsonb_typeof(p_variantes) is distinct from 'array' or jsonb_array_length(p_variantes) = 0 then
    raise exception 'sin tamaños' using errcode = '22023';
  end if;

  if v_id is null then
    insert into public.productos (slug, nombre) values (p_slug, p_datos->>'nombre') returning id into v_id;
  end if;

  update public.productos set
    nombre = p_datos->>'nombre',
    descripcion = coalesce(p_datos->>'descripcion', ''),
    material = p_datos->>'material',
    medidas = p_datos->>'medidas',
    ideal_para = array(select jsonb_array_elements_text(p_datos->'ideal_para')),
    zonas = array(select jsonb_array_elements_text(p_datos->'zonas')),
    zona_otra = p_datos->>'zona_otra',
    ilustracion = p_datos->>'ilustracion',
    agotado = (p_datos->>'agotado')::boolean,
    destacado = (p_datos->>'destacado')::boolean,
    activo = (p_datos->>'activo')::boolean,
    a_medida = v_medida,
    unidad_precio = case when v_medida then p_datos->>'unidad_precio' end,
    actualizado_en = now()
  where id = v_id;
  if not found then raise exception 'el producto no existe' using errcode = 'P0002'; end if;

  for v in select value from jsonb_array_elements(p_variantes) loop
    if not v_medida and (v->>'precio_solo' is null or v->>'precio_instalado' is null) then
      raise exception 'faltan precios' using errcode = '22023';
    end if;
    if v->>'id' is null then
      insert into public.variantes (producto_id, nombre, precio_solo, precio_instalado, precio_referencia, carga_maxima_kg, orden)
      values (v_id, v->>'nombre',
        case when not v_medida then (v->>'precio_solo')::int end,
        case when not v_medida then (v->>'precio_instalado')::int end,
        case when v_medida then (v->>'precio_referencia')::int end,
        (v->>'carga_maxima_kg')::int, v_orden)
      returning id into v_variante;
    else
      update public.variantes set
        nombre = v->>'nombre',
        precio_solo = case when not v_medida then (v->>'precio_solo')::int end,
        precio_instalado = case when not v_medida then (v->>'precio_instalado')::int end,
        precio_referencia = case when v_medida then (v->>'precio_referencia')::int end,
        carga_maxima_kg = (v->>'carga_maxima_kg')::int,
        orden = v_orden
      where id = (v->>'id')::bigint and producto_id = v_id
      returning id into v_variante;
      if not found then raise exception 'el tamaño no es de este producto' using errcode = 'P0002'; end if;
    end if;
    v_quedan := v_quedan || v_variante;
    v_orden := v_orden + 1;
  end loop;

  delete from public.variantes where producto_id = v_id and id <> all (v_quedan);
  return v_id;
end;
$$;

-- Cambia la foto principal. La anterior queda como primera adicional.
create function public.usar_foto_principal(p_foto_id bigint)
returns void
language plpgsql
set search_path = ''
as $$
declare
  v_producto bigint;
begin
  if not public.es_admin() then raise exception 'sin permiso' using errcode = '42501'; end if;
  select producto_id into v_producto from public.fotos_producto where id = p_foto_id;
  if v_producto is null then raise exception 'la foto no existe' using errcode = 'P0002'; end if;
  update public.fotos_producto
    set es_principal = false,
        orden = (select min(f.orden) - 1 from public.fotos_producto f where f.producto_id = v_producto)
    where producto_id = v_producto and es_principal and id <> p_foto_id;
  update public.fotos_producto set es_principal = true where id = p_foto_id;
end;
$$;

-- Deja las fotos de un producto en el orden de la lista recibida.
create function public.ordenar_fotos(p_producto_id bigint, p_ids bigint[])
returns void
language plpgsql
set search_path = ''
as $$
begin
  if not public.es_admin() then raise exception 'sin permiso' using errcode = '42501'; end if;
  update public.fotos_producto f set orden = l.pos::int
    from unnest(p_ids) with ordinality as l (id, pos)
    where f.id = l.id and f.producto_id = p_producto_id;
end;
$$;

revoke all on function public.guardar_producto(bigint, text, jsonb, jsonb) from public, anon;
revoke all on function public.usar_foto_principal(bigint) from public, anon;
revoke all on function public.ordenar_fotos(bigint, bigint[]) from public, anon;
grant execute on function public.guardar_producto(bigint, text, jsonb, jsonb) to authenticated;
grant execute on function public.usar_foto_principal(bigint) to authenticated;
grant execute on function public.ordenar_fotos(bigint, bigint[]) to authenticated;

-- ── 3. Productos de la presentación, OCULTOS ────────────────────────
-- Quedan con activo = false: no se ven en la página hasta que el dueño
-- confirme los datos (docs/03 §1) y se suban fotos propias. Los precios
-- son los de las láminas. El rebaje de tina NO se toca: la lámina dice
-- $245.000 y la página $180.000 / $320.000; falta que el dueño decida.
with p as (
  insert into public.productos
    (slug, nombre, descripcion, material, zonas, zona_otra, a_medida, unidad_precio, activo)
  values
    ('pasamanos-de-madera', 'Pasamanos de madera',
     'Pasamanos de madera barnizada con soportes de acero inoxidable, para afirmarse al subir, bajar o caminar.',
     'Madera barnizada y acero inoxidable', '{}', 'Escaleras y pasillos', true, 'metro lineal', false),
    ('rampa-de-acceso', 'Rampa de acceso',
     'Rampa hecha a la medida de su entrada, en hormigón o madera, para entrar y salir sin escalones.',
     'Hormigón o madera', '{}', 'Entrada de la casa', true, null, false),
    ('baranda-para-rampa', 'Baranda de acero para rampa',
     'Baranda de acero inoxidable para afirmarse al subir o bajar la rampa.',
     'Acero inoxidable', '{}', 'Rampas', true, null, false),
    ('barra-para-wc-con-apoyo-al-piso', 'Barra para WC con apoyo al piso',
     'Barra de acero inoxidable fija al muro y al piso, para sentarse y pararse del WC.',
     'Acero inoxidable', '{WC}', null, true, null, false),
    ('barra-abatible-para-wc', 'Barra abatible para WC',
     'Barra que se baja para afirmarse y se levanta contra el muro cuando no se usa.',
     null, '{WC}', null, true, null, false),
    ('asiento-de-ducha-plegable', 'Asiento de ducha plegable',
     'Asiento fijo al muro para ducharse sentado. Se pliega cuando no se usa.',
     null, '{Ducha}', null, true, null, false)
  returning id, slug
)
insert into public.variantes (producto_id, nombre, precio_referencia, orden)
select p.id, v.nombre, v.valor, v.orden
from p join (values
  ('pasamanos-de-madera', 'Estándar', 160000, 0),
  ('rampa-de-acceso', 'Hormigón', null::int, 0),
  ('rampa-de-acceso', 'Madera', null, 1),
  ('baranda-para-rampa', 'Estándar', null, 0),
  ('barra-para-wc-con-apoyo-al-piso', 'Un lado', 90000, 0),
  ('barra-para-wc-con-apoyo-al-piso', 'Ambos lados', 220000, 1),
  ('barra-abatible-para-wc', 'Un lado', 160000, 0),
  ('barra-abatible-para-wc', 'Con apoyo en ambos lados', 230000, 1),
  ('asiento-de-ducha-plegable', 'Estándar', 445000, 0)
) as v (slug, nombre, valor, orden) on v.slug = p.slug;
