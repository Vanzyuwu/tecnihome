-- ════════════════════════════════════════════════════════════════════
-- Registro de clics de WhatsApp (RF-13, RF-24, RNF-15, RNF-26).
-- Se ejecuta una sola vez, después de las migraciones anteriores.
--
-- Solo el servidor de la página (route handler /api/clics, con la secret
-- key) puede llamar a registrar_clic. Nadie escribe directo en `clics` ni
-- en `limite_clics`. El hash del visitante (IP + navegador + sal del día)
-- lo calcula el servidor: aquí nunca llega una IP.
-- ════════════════════════════════════════════════════════════════════

create function public.registrar_clic(
  p_hash text,
  p_tipo text,
  p_producto_id bigint default null,
  p_variante_id bigint default null,
  p_opcion text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  tope constant int := 30; -- clics por visitante cada 24 horas
  usados int;
  producto bigint := null;
  variante bigint := null;
begin
  if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' then return false; end if;
  if p_tipo not in ('producto', 'asesoria', 'general') then return false; end if;
  if p_opcion is not null and p_opcion not in ('solo', 'instalado') then return false; end if;

  -- Los hashes duran 24 horas como máximo (RNF-15).
  delete from public.limite_clics where creado_en < now() - interval '24 hours';

  insert into public.limite_clics as l (hash) values (p_hash)
    on conflict (hash) do update set cantidad = l.cantidad + 1
    returning cantidad into usados;
  if usados > tope then return false; end if;

  -- Solo se guardan producto y tamaño si existen y calzan entre sí.
  if p_tipo = 'producto' then
    select id into producto from public.productos where id = p_producto_id;
    if producto is null then return false; end if;
    select id into variante from public.variantes where id = p_variante_id and producto_id = producto;
  end if;

  insert into public.clics (producto_id, variante_id, tipo, opcion)
    values (producto, variante, p_tipo, case when p_tipo = 'producto' then p_opcion end);
  return true;
end;
$$;

revoke all on function public.registrar_clic(text, text, bigint, bigint, text) from public, anon, authenticated;
grant execute on function public.registrar_clic(text, text, bigint, bigint, text) to service_role;

-- El panel cuenta por mes: índice por fecha.
create index if not exists clics_creado_en on public.clics (creado_en);
