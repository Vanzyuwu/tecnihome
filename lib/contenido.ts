import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cacheTag } from "next/cache";
import { duracionBase } from "./cache";
import { FOTO_CATALOGO, FOTO_CONTACTO, FOTO_ENVIOS, FOTO_PORTADA } from "./datos-ejemplo";
import { HORARIO_POR_DEFECTO, type Horario } from "./horario";
import { urlPublica } from "./storage";
import { esTema, TEMA_POR_DEFECTO, type Tema } from "./temas";
import { supabaseEnv } from "./supabase/env";
import { TEXTOS_POR_DEFECTO, type Pregunta, type Textos } from "./textos";

/**
 * Textos, preguntas frecuentes y horario que el dueño edita en el panel.
 * Se leen como un visitante cualquiera (RLS) y quedan en caché hasta que el
 * panel guarde un cambio (updateTag con la etiqueta correspondiente).
 * Si la base falla, se lanza el error a propósito: Next sigue mostrando la
 * última copia buena (ver lib/cache.ts). Los valores por defecto son solo
 * para lo que el dueño no ha cambiado.
 */

export const TAG_TEXTOS = "textos";
export const TAG_PREGUNTAS = "preguntas";
export const TAG_CONFIGURACION = "configuracion";
export const TAG_RESENAS = "resenas";

function cliente() {
  const { url, publishableKey } = supabaseEnv();
  return createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function obtenerTextos(): Promise<Textos> {
  "use cache";
  cacheTag(TAG_TEXTOS);
  duracionBase();
  const { data, error } = await cliente().from("textos").select("clave, valor");
  if (error) throw new Error(`No se pudo leer la base: ${error.message}`);
  const cambiados = Object.fromEntries((data ?? []).filter((t) => t.clave in TEXTOS_POR_DEFECTO).map((t) => [t.clave, t.valor]));
  return { ...TEXTOS_POR_DEFECTO, ...cambiados };
}

export async function obtenerPreguntas(): Promise<Pregunta[]> {
  "use cache";
  cacheTag(TAG_PREGUNTAS);
  duracionBase();
  const { data, error } = await cliente()
    .from("preguntas_frecuentes")
    .select("id, pregunta, respuesta, orden, visible, enlace")
    .eq("visible", true)
    .order("orden")
    .order("id");
  if (error) throw new Error(`No se pudo leer la base: ${error.message}`);
  return (data ?? []) as Pregunta[];
}

export async function obtenerHorario(): Promise<Horario> {
  "use cache";
  cacheTag(TAG_CONFIGURACION);
  duracionBase();
  const { data, error } = await cliente().from("configuracion").select("dias_atencion, hora_inicio, hora_termino").eq("id", 1).maybeSingle();
  if (error) throw new Error(`No se pudo leer la base: ${error.message}`);
  if (!data) return HORARIO_POR_DEFECTO;
  return { dias: data.dias_atencion, inicio: data.hora_inicio.slice(0, 5), termino: data.hora_termino.slice(0, 5) };
}

export type Resena = { id: number; nombre: string; comuna: string; texto: string };

/** Reseñas visibles, las más nuevas primero (RF-30). */
export async function obtenerResenas(): Promise<Resena[]> {
  "use cache";
  cacheTag(TAG_RESENAS);
  duracionBase();
  const { data, error } = await cliente()
    .from("resenas")
    .select("id, nombre, comuna, texto")
    .eq("visible", true)
    .order("creado_en", { ascending: false });
  if (error) throw new Error(`No se pudo leer la base: ${error.message}`);
  return data ?? [];
}

/** Fotos grandes de la página que el dueño puede cambiar (docs/05 §2.9). */
export const ESPACIOS_FOTO = ["portada", "productos", "envios", "contacto"] as const;
export type EspacioFoto = (typeof ESPACIOS_FOTO)[number];
export type FotoPagina = { src: string; alt: string; propia: boolean };

const PROVISORIAS: Record<EspacioFoto, { src: string; alt: string }> = {
  portada: FOTO_PORTADA,
  productos: FOTO_CATALOGO,
  envios: FOTO_ENVIOS,
  contacto: FOTO_CONTACTO,
};

/**
 * Tema de colores y fotos de la página. Si el dueño no subió una foto,
 * se usa la provisoria (Unsplash). Mismo caché que el horario.
 */
export async function obtenerApariencia(): Promise<{ tema: Tema; fotos: Record<EspacioFoto, FotoPagina> }> {
  "use cache";
  cacheTag(TAG_CONFIGURACION);
  duracionBase();
  const { data, error } = await cliente()
    .from("configuracion")
    .select(
      "tema, foto_portada, foto_portada_descripcion, foto_productos, foto_productos_descripcion, foto_envios, foto_envios_descripcion, foto_contacto, foto_contacto_descripcion",
    )
    .eq("id", 1)
    .maybeSingle();
  if (error) throw new Error(`No se pudo leer la base: ${error.message}`);

  const fila = (data ?? {}) as Record<string, string | null>;
  const fotos = Object.fromEntries(
    ESPACIOS_FOTO.map((e) => {
      const ruta = fila[`foto_${e}`];
      return [
        e,
        ruta
          ? { src: urlPublica("fotos", ruta), alt: fila[`foto_${e}_descripcion`] ?? "", propia: true }
          : { ...PROVISORIAS[e], propia: false },
      ];
    }),
  ) as Record<EspacioFoto, FotoPagina>;
  return { tema: esTema(fila.tema) ? fila.tema : TEMA_POR_DEFECTO, fotos };
}
