// Sube las fotos y manuales de un respaldo, con las mismas rutas. Lo usa scripts/restaurar.sh.
// Uso: node scripts/restaurar-storage.mjs <carpeta "storage" del respaldo>
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";

const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: secreta } = process.env;
const origen = process.argv[2];
if (!url || !secreta || !origen) {
  console.error("Faltan SUPABASE_URL, SUPABASE_SECRET_KEY o la carpeta de origen.");
  process.exit(1);
}
const TIPOS = { ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf" };

for (const bucket of ["fotos", "manuales"]) {
  const base = join(origen, bucket);
  const archivos = (await readdir(base, { recursive: true, withFileTypes: true })).filter((a) => a.isFile());
  for (const a of archivos) {
    const completo = join(a.parentPath, a.name);
    const ruta = relative(base, completo).split(sep).map(encodeURIComponent).join("/");
    const r = await fetch(`${url}/storage/v1/object/${bucket}/${ruta}`, {
      method: "POST",
      headers: {
        apikey: secreta,
        authorization: `Bearer ${secreta}`,
        "content-type": TIPOS[extname(a.name).toLowerCase()] ?? "application/octet-stream",
        "cache-control": "max-age=31536000",
        "x-upsert": "true",
      },
      body: await readFile(completo),
    });
    if (!r.ok) throw new Error(`No se pudo subir ${bucket}/${ruta}: ${r.status}`);
  }
  console.log(`${bucket}: ${archivos.length} archivos restaurados`);
}
