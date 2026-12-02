import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { HORARIO_POR_DEFECTO, type Horario } from "./horario";
import { supabaseEnv } from "./supabase/env";
import { TEXTOS_POR_DEFECTO, type Pregunta, type Textos } from "./textos";

/**
 * Textos, preguntas frecuentes y horario que el dueño edita en el panel.
 * Se leen como un visitante cualquiera (RLS) y quedan en caché hasta que el
 * panel guarde un cambio (updateTag con la etiqueta correspondiente).
 * Si la base falla, la página se arma con los textos por defecto: nunca
 * queda en blanco por un texto.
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
  const { data, error } = await cliente().from("textos").select("clave, valor");
  // Si la base falló, el respaldo dura poco: se vuelve a intentar en minutos.
  if (error) cacheLife("minutes");
  else cacheLife("days");
  const cambiados = Object.fromEntries((data ?? []).filter((t) => t.clave in TEXTOS_POR_DEFECTO).map((t) => [t.clave, t.valor]));
  return { ...TEXTOS_POR_DEFECTO, ...cambiados };
}

export async function obtenerPreguntas(): Promise<Pregunta[]> {
  "use cache";
  cacheTag(TAG_PREGUNTAS);
  const { data, error } = await cliente()
    .from("preguntas_frecuentes")
    .select("id, pregunta, respuesta, orden, visible, enlace")
    .eq("visible", true)
    .order("orden")
    .order("id");
  if (error) cacheLife("minutes");
  else cacheLife("days");
  return (data ?? []) as Pregunta[];
}

export async function obtenerHorario(): Promise<Horario> {
  "use cache";
  cacheTag(TAG_CONFIGURACION);
  const { data, error } = await cliente().from("configuracion").select("dias_atencion, hora_inicio, hora_termino").eq("id", 1).maybeSingle();
  if (error) cacheLife("minutes");
  else cacheLife("days");
  if (!data) return HORARIO_POR_DEFECTO;
  return { dias: data.dias_atencion, inicio: data.hora_inicio.slice(0, 5), termino: data.hora_termino.slice(0, 5) };
}

export type Resena = { id: number; nombre: string; comuna: string; texto: string };

/** Reseñas visibles, las más nuevas primero (RF-30). */
export async function obtenerResenas(): Promise<Resena[]> {
  "use cache";
  cacheTag(TAG_RESENAS);
  const { data, error } = await cliente()
    .from("resenas")
    .select("id, nombre, comuna, texto")
    .eq("visible", true)
    .order("creado_en", { ascending: false });
  if (error) cacheLife("minutes");
  else cacheLife("days");
  return data ?? [];
}
