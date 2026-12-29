#!/usr/bin/env bash
# Compara un Supabase recién restaurado con el respaldo (ensayo de la tarea 2.1).
# No muestra datos, solo cantidades: los registros de GitHub son públicos.
# Uso: DB_URL=... SUPABASE_URL=... CLAVE_PUBLICA=... bash scripts/comprobar-restauracion.sh <carpeta "respaldo">
set -euo pipefail
carpeta=${1:?}
mal=0
ver() { if [ "$2" = "$3" ]; then echo "bien: $1 ($2)"; else echo "::error::$1: se esperaba $2 y hay $3"; mal=1; fi; }
sql() { psql "$DB_URL" -v VERBOSITY=terse -tAc "$1"; }
pedir() { curl -s -o /dev/null -w "%{http_code}" -H "apikey: $CLAVE_PUBLICA" "$@"; }

# 1) Cada tabla tiene las mismas filas que el respaldo.
tablas=0
while read -r tabla filas; do
  ver "filas de $tabla" "$filas" "$(sql "select count(*) from $tabla")"; tablas=$((tablas + 1))
done < <(awk '/^COPY /{t=$2; n=0; dentro=1; next} dentro && /^\\\.$/{print t, n; dentro=0; next} dentro{n++}' "$carpeta/base/datos.sql")
[ "$tablas" -ge 9 ] || { echo "::error::El respaldo trae solo $tablas tablas"; mal=1; }

# 2) La cuenta del dueño existe, tiene contraseña y sigue siendo admin.
ver "admins con cuenta y contraseña" "$(sql "select count(*) from public.admins")" \
  "$(sql "select count(*) from public.admins a join auth.users u on u.id = a.user_id where length(u.encrypted_password) > 20")"
[ "$(sql "select count(*) from public.admins")" -ge 1 ] || { echo "::error::No quedó ningún admin"; mal=1; }

# 3) Un visitante ve los productos visibles y nada más; no puede cambiar ni subir nada.
visibles=$(curl -s -H "apikey: $CLAVE_PUBLICA" "$SUPABASE_URL/rest/v1/productos?select=id" | node -pe 'JSON.parse(require("fs").readFileSync(0)).length')
ver "productos que ve un visitante" "$(sql "select count(*) from public.productos where activo")" "$visibles"
ver "visitante cambia un producto" 401 "$(pedir -X PATCH -H 'content-type: application/json' -d '{"agotado":true}' "$SUPABASE_URL/rest/v1/productos?id=eq.-1")"
ver "visitante lee los admins" 401 "$(pedir "$SUPABASE_URL/rest/v1/admins?select=*")"
ver "visitante sube una foto" 400 "$(pedir -X POST -H 'content-type: image/webp' -d x "$SUPABASE_URL/storage/v1/object/fotos/prueba.webp")"

# 4) Cada foto y manual que usa la página se puede abrir.
total=0; abren=0
while IFS='|' read -r bucket ruta; do
  [ -n "$ruta" ] || continue
  total=$((total + 1))
  if [ "$(pedir "$SUPABASE_URL/storage/v1/object/public/$bucket/$ruta")" = 200 ]; then abren=$((abren + 1)); fi
done < <(sql "select 'fotos', ruta from public.fotos_producto union all select 'manuales', manual_pdf from public.productos where manual_pdf is not null
  union all select 'fotos', f from public.configuracion, unnest(array[foto_portada, foto_productos, foto_envios, foto_contacto]) f where f is not null")
ver "fotos y manuales que abren" "$total" "$abren"
exit $mal
