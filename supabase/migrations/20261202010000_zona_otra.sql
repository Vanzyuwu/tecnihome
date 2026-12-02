-- ════════════════════════════════════════════════════════════════════
-- "¿Dónde se usa?" con opción "Otro lugar" y texto libre
-- (pedido de Felipe el 02/12: ej. "Pasillo", "Escalera", "Dormitorio").
-- Se ejecuta una sola vez, después de las migraciones anteriores.
-- ════════════════════════════════════════════════════════════════════
alter table public.productos
  add column zona_otra text
    check (zona_otra is null or char_length(zona_otra) between 2 and 40);
