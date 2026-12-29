-- ════════════════════════════════════════════════════════════════════
-- Tarea 2.3: verificación en dos pasos, exigida también en la base.
-- es_admin() la usan todas las reglas de escritura (tablas y Storage) y las
-- funciones del panel. Desde ahora:
--   * sin celular registrado: todo sigue igual que antes;
--   * con al menos un celular registrado: hay que haber entrado con el
--     código (sesión "aal2"). La contraseña sola no permite cambiar nada.
-- Si se pierden todos los celulares: docs/03 §6, tarea 2.3.
-- ════════════════════════════════════════════════════════════════════

-- Si no se pudiera leer esta tabla, es_admin() fallaría siempre y nadie
-- podría guardar. Mejor que falle aquí: así no se aplica nada.
do $$ begin perform 1 from auth.mfa_factors limit 1; end $$;

create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
    and (
      coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2'
      or not exists (
        select 1 from auth.mfa_factors f
        where f.user_id = auth.uid() and f.status::text = 'verified'
      )
    );
$$;
