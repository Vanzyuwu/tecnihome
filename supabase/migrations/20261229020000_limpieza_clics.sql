-- ════════════════════════════════════════════════════════════════════
-- Borra cada hora los códigos de visitante con más de 24 horas (RNF-15).
-- Antes solo se borraban al llegar un clic nuevo: si pasaban días sin
-- clics, podían quedar guardados más de lo prometido.
-- ════════════════════════════════════════════════════════════════════
create extension if not exists pg_cron with schema pg_catalog;

select cron.schedule(
  'limpiar-limite-clics',
  '7 * * * *',
  $$delete from public.limite_clics where creado_en < now() - interval '24 hours'$$
);
