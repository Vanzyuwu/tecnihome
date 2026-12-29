#!/usr/bin/env bash
# Levanta la página de pruebas y arma la guía del dueño. Ver scripts/guia-completa.mjs.
set -euo pipefail
export NEXT_PUBLIC_SUPABASE_URL=http://localhost:54399 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=clave-publica-de-prueba SUPABASE_SECRET_KEY= CLICS_SECRETO=
node tests/supabase-simulado.mjs > /dev/null 2>&1 & simulado=$!
node node_modules/next/dist/bin/next start -p 3200 > /dev/null 2>&1 & pagina=$!
trap 'kill $simulado $pagina 2>/dev/null || true' EXIT
sleep 3
node scripts/guia-completa.mjs "$@"
