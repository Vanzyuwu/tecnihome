// Respaldo de las fotos y manuales (Supabase Storage) para la tarea 2.1.
// Lo corre GitHub Actions (.github/workflows/mantencion-supabase.yml), no la página.
// Lista cada archivo de los buckets "fotos" y "manuales" con la secret key
// (solo existe como secreto de GitHub) y lo descarga a la carpeta indicada.
// Uso: node scripts/respaldo-storage.mjs <carpeta-destino>

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const url = process.env.SUPABASE_URL;
const secreta = process.env.SUPABASE_SECRET_KEY;
const destino = process.argv[2];
if (!url || !secreta || !destino) {
  console.error("Faltan SUPABASE_URL, SUPABASE_SECRET_KEY o la carpeta de destino.");
  process.exit(1);
}

const cabeceras = { apikey: secreta, authorization: `Bearer ${secreta}` };

/** Lista todos los archivos de un bucket, entrando en las carpetas. */
async function listar(bucket, prefijo = "") {
  const archivos = [];
  for (let desde = 0; ; desde += 1000) {
    const r = await fetch(`${url}/storage/v1/object/list/${bucket}`, {
      method: "POST",
      headers: { ...cabeceras, "content-type": "application/json" },
      body: JSON.stringify({ prefix: prefijo, limit: 1000, offset: desde, sortBy: { column: "name", order: "asc" } }),
    });
    if (!r.ok) throw new Error(`No se pudo listar ${bucket}/${prefijo}: ${r.status}`);
    const lote = await r.json();
    for (const item of lote) {
      const ruta = prefijo ? `${prefijo}/${item.name}` : item.name;
      // Las carpetas vienen sin id: se recorren por dentro.
      if (item.id === null) archivos.push(...(await listar(bucket, ruta)));
      else archivos.push(ruta);
    }
    if (lote.length < 1000) break;
  }
  return archivos;
}

let total = 0;
for (const bucket of ["fotos", "manuales"]) {
  // La carpeta existe aunque el bucket esté vacío: así el respaldo siempre tiene la misma forma.
  await mkdir(join(destino, bucket), { recursive: true });
  const rutas = await listar(bucket);
  for (const ruta of rutas) {
    const r = await fetch(`${url}/storage/v1/object/${bucket}/${ruta.split("/").map(encodeURIComponent).join("/")}`, { headers: cabeceras });
    if (!r.ok) throw new Error(`No se pudo descargar ${bucket}/${ruta}: ${r.status}`);
    const archivo = join(destino, bucket, ruta);
    await mkdir(dirname(archivo), { recursive: true });
    await writeFile(archivo, Buffer.from(await r.arrayBuffer()));
    total++;
  }
  console.log(`${bucket}: ${rutas.length} archivos`);
}
console.log(`Total respaldado: ${total} archivos`);
