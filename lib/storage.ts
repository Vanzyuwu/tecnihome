import { supabaseEnv } from "./supabase/env";

/** Dirección pública de un archivo de los buckets públicos (fotos y manuales). */
export function urlPublica(bucket: "fotos" | "manuales", ruta: string) {
  const { url } = supabaseEnv();
  return `${url}/storage/v1/object/public/${bucket}/${ruta.split("/").map(encodeURIComponent).join("/")}`;
}
