#!/usr/bin/env bash
# Restaura un respaldo (tarea 2.1) en un Supabase que ya tiene aplicadas las
# migraciones de supabase/migrations: ellas crean las tablas, los permisos, las
# reglas y los buckets; el respaldo pone los datos, la cuenta del dueño y las fotos.
#
# El proyecto de destino se crea con "Grant API access to new tables
# automatically" DESACTIVADO (docs/02 §6); si no, los visitantes quedan con
# permisos de más. scripts/comprobar-restauracion.sh lo detecta.
#
# OJO: BORRA los datos que haya en el destino y deja los del respaldo.
#
# Uso: DB_URL=... SUPABASE_URL=... SUPABASE_SECRET_KEY=... \
#        bash scripts/restaurar.sh <carpeta "respaldo" ya descifrada>
# Fuera del computador local pide además CONFIRMAR=borrar-y-restaurar.
set -euo pipefail
carpeta=${1:?Falta la carpeta del respaldo}
: "${DB_URL:?}" "${SUPABASE_URL:?}" "${SUPABASE_SECRET_KEY:?}"
aqui=$(cd "$(dirname "$0")" && pwd)

case "$DB_URL" in
  *@127.0.0.1:* | *@localhost:*) ;;
  *) if [ "${CONFIRMAR:-}" != "borrar-y-restaurar" ]; then
       echo "El destino no es local. Esto borra sus datos: repita con CONFIRMAR=borrar-y-restaurar" >&2; exit 1
     fi ;;
esac
for f in base/auth.sql base/datos.sql; do test -s "$carpeta/$f" || { echo "Falta $f en el respaldo" >&2; exit 1; }; done

# Todo o nada. "replica" apaga las llaves foráneas mientras se cargan las tablas.
# VERBOSITY=terse: si falla, el mensaje no muestra los datos de la fila.
psql "$DB_URL" -q -v ON_ERROR_STOP=1 -v VERBOSITY=terse --single-transaction > /dev/null \
  -c "set session_replication_role = replica" \
  -c "do \$\$ declare t text; begin for t in select format('%I.%I', schemaname, tablename) from pg_tables where schemaname = 'public' loop execute 'truncate table ' || t || ' cascade'; end loop; end \$\$" \
  -c "delete from auth.identities" \
  -c "delete from auth.users" \
  -f "$carpeta/base/auth.sql" \
  -f "$carpeta/base/datos.sql"
echo "Datos y cuenta del dueño: restaurados"

SUPABASE_URL=$SUPABASE_URL SUPABASE_SECRET_KEY=$SUPABASE_SECRET_KEY node "$aqui/restaurar-storage.mjs" "$carpeta/storage"
