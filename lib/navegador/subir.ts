import { crearClienteNavegador } from "@/lib/supabase/navegador";
import { supabaseEnv } from "@/lib/supabase/env";

/**
 * Subidas al Storage desde el navegador del dueño, con su sesión.
 * La regla de Storage exige es_admin(): una sesión que no es admin no sube.
 * Se usa XMLHttpRequest (y no fetch) para poder mostrar el avance en %.
 */
export async function subirArchivo(
  bucket: "fotos" | "manuales",
  ruta: string,
  archivo: Blob,
  alAvanzar: (porcentaje: number) => void,
) {
  const { url, publishableKey } = supabaseEnv();
  const {
    data: { session },
  } = await crearClienteNavegador().auth.getSession();
  if (!session) throw new Error("sin-sesion");

  await new Promise<void>((resolver, rechazar) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${url}/storage/v1/object/${bucket}/${ruta}`);
    xhr.setRequestHeader("authorization", `Bearer ${session.access_token}`);
    xhr.setRequestHeader("apikey", publishableKey);
    xhr.setRequestHeader("content-type", archivo.type);
    xhr.setRequestHeader("x-upsert", "false");
    // Cada archivo tiene nombre único: puede quedar en caché un año.
    xhr.setRequestHeader("cache-control", "max-age=31536000");
    xhr.upload.onprogress = (e) => e.lengthComputable && alAvanzar(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolver() : rechazar(new Error(String(xhr.status))));
    xhr.onerror = () => rechazar(new Error("red"));
    xhr.send(archivo);
  });
}

/** productos/<id>/<uuid>.<ext>: el nombre lo arma el panel, nunca el archivo del usuario. */
export function rutaNueva(productoId: number, extension: "webp" | "pdf") {
  return `productos/${productoId}/${crypto.randomUUID()}.${extension}`;
}

export const LADO_MAXIMO = 2000;
const PESO_MAXIMO = 5 * 1024 * 1024;

export type FotoPreparada = { archivo: Blob; ancho: number; alto: number; achicada: boolean; vistaPrevia: string };

/**
 * Prepara una foto antes de subirla (docs/05 §3): la achica a 2000 px de
 * lado como máximo y la convierte a WebP, en el navegador. Al redibujarla
 * también se borran los datos ocultos de la cámara (como la ubicación GPS).
 * Lanza "tipo" si no es una foto que se pueda usar.
 */
export async function prepararFoto(original: File): Promise<FotoPreparada> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(original.type)) throw new Error("tipo");
  let imagen: ImageBitmap;
  try {
    imagen = await createImageBitmap(original, { imageOrientation: "from-image" });
  } catch {
    throw new Error("tipo");
  }
  const escala = Math.min(1, LADO_MAXIMO / Math.max(imagen.width, imagen.height));
  const ancho = Math.round(imagen.width * escala);
  const alto = Math.round(imagen.height * escala);
  const lienzo = document.createElement("canvas");
  lienzo.width = ancho;
  lienzo.height = alto;
  lienzo.getContext("2d")!.drawImage(imagen, 0, 0, ancho, alto);
  imagen.close();

  let archivo: Blob | null = null;
  for (const calidad of [0.85, 0.75, 0.6]) {
    archivo = await new Promise<Blob | null>((r) => lienzo.toBlob(r, "image/webp", calidad));
    if (archivo && archivo.size <= PESO_MAXIMO) break;
  }
  if (!archivo || archivo.type !== "image/webp" || archivo.size > PESO_MAXIMO) throw new Error("tipo");

  return {
    archivo,
    ancho,
    alto,
    achicada: escala < 1 || original.size > PESO_MAXIMO,
    vistaPrevia: URL.createObjectURL(archivo),
  };
}
