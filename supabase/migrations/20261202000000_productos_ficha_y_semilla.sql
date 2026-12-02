-- ════════════════════════════════════════════════════════════════════
-- Parte 2 del panel: campos que la página ya usa y productos de ejemplo.
-- docs/05_panel_admin.md §2.5 y §6 (paso 2).
-- Se ejecuta una sola vez en el editor SQL de Supabase, DESPUÉS de
-- 20261201000000_esquema_inicial.sql.
-- ════════════════════════════════════════════════════════════════════

-- "Ideal para" de la ficha (ej. {"ducha","WC"}) y dibujo provisorio que se
-- muestra mientras el producto no tenga foto principal.
alter table public.productos
  add column ideal_para text[] not null default '{}'
    check (cardinality(ideal_para) <= 6),
  add column ilustracion text
    check (ilustracion is null or ilustracion in ('barra', 'plegable', 'rebaje')),
  add column actualizado_en timestamptz not null default now();

-- ── Semilla: los 3 productos del lanzamiento (docs/03) ──────────────
-- Mismos datos que tenía lib/datos-ejemplo.ts. Nada inventado: lo que no
-- se sabe (medidas, carga máxima) queda vacío.
with p as (
  insert into public.productos
    (slug, nombre, descripcion, material, zonas, ideal_para, ilustracion, destacado)
  values
    ('barra-de-bano', 'Barra de seguridad para baño',
     'Un punto firme para afirmarse al entrar a la ducha, al sentarse o al pararse del WC.',
     null, '{WC,Ducha}', '{ducha,WC}', 'barra', true),
    ('barra-plegable-para-tina', 'Barra plegable para tina',
     'Se baja para afirmarse y se levanta cuando no se usa, para dejar libre el paso.',
     'Acero inoxidable', '{Tina}', '{"junto a la tina","baños pequeños"}', 'plegable', true),
    ('rebaje-de-tina', 'Rebaje de tina antideslizante',
     'Rebajamos el borde de la tina y lo cubrimos con fibra de vidrio antideslizante. Así entrar ya no es un salto.',
     'Fibra de vidrio antideslizante', '{Tina}', '{"tinas altas","rodillas o caderas delicadas"}', 'rebaje', true)
  returning id, slug
)
insert into public.variantes (producto_id, nombre, precio_solo, precio_instalado)
select p.id, 'Estándar', v.solo, v.instalado
from p join (values
  ('barra-de-bano', 35000, 75000),
  ('barra-plegable-para-tina', 45000, 85000),
  ('rebaje-de-tina', 180000, 320000)
) as v (slug, solo, instalado) on v.slug = p.slug;
