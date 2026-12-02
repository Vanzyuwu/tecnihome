"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { verificarAdminEnAccion } from "@/lib/auth";
import { TAG_CONFIGURACION, TAG_PREGUNTAS, TAG_TEXTOS } from "@/lib/contenido";
import { ENLACES_PREGUNTA, SECCIONES_TEXTOS } from "@/lib/textos";

/**
 * Acciones de Textos (docs/05 §2.6 y §4): textos editables, preguntas
 * frecuentes y horario. Cada una verifica admin, valida con Zod y renueva
 * la página pública. Solo texto plano: nunca se interpreta como HTML.
 */

export type Resultado = { ok: true; mensaje: string } | { ok: false; error?: string; errores?: Record<string, string> };

const ERROR_GUARDAR = "No pudimos guardar. Revise su conexión e intente de nuevo.";

/** Normaliza saltos de línea y quita espacios sobrantes de cada línea. */
const limpiar = (t: string) =>
  t
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

// ── Textos ─────────────────────────────────────────────────────────────

export async function guardarTextos(seccionId: string, valores: Record<string, string>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const seccion = SECCIONES_TEXTOS.find((s) => s.id === seccionId);
  if (!seccion || typeof valores !== "object" || valores === null) return { ok: false, error: ERROR_GUARDAR };

  // Solo las claves de esta sección, con su límite (la lista fija manda).
  const errores: Record<string, string> = {};
  const limpios: Record<string, string> = {};
  for (const def of seccion.textos) {
    const leido = z
      .string()
      .transform(limpiar)
      .pipe(
        z
          .string()
          .min(1, { error: "Escriba un texto. Si quiere el original, use «Volver al texto original»." })
          .max(def.limite, { error: `Use ${def.limite} letras o menos.` }),
      )
      .safeParse(valores[def.clave] ?? "");
    if (leido.success) limpios[def.clave] = leido.data;
    else errores[def.clave] = leido.error.issues[0].message;
  }
  if (Object.keys(errores).length > 0) return { ok: false, errores, error: "Revise los textos marcados en rojo." };

  const { supabase } = admin;
  // Igual al original: se borra la fila (así un cambio futuro del original llega solo).
  const originales = seccion.textos.filter((d) => limpios[d.clave] === d.porDefecto).map((d) => d.clave);
  const cambiados = seccion.textos
    .filter((d) => limpios[d.clave] !== d.porDefecto)
    .map((d) => ({ clave: d.clave, valor: limpios[d.clave], actualizado_en: new Date().toISOString() }));

  if (originales.length > 0) {
    const { error } = await supabase.from("textos").delete().in("clave", originales);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }
  if (cambiados.length > 0) {
    const { error } = await supabase.from("textos").upsert(cambiados, { onConflict: "clave" });
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }
  updateTag(TAG_TEXTOS);
  return { ok: true, mensaje: "Textos guardados. Ya se ven en la página." };
}

// ── Preguntas frecuentes ───────────────────────────────────────────────

const id = z.number().int().positive();

const esquemaPregunta = z.object({
  pregunta: z
    .string()
    .transform(limpiar)
    .pipe(
      z
        .string()
        .min(5, { error: "Escriba la pregunta, por ejemplo «¿Instalan en mi comuna?»." })
        .max(120, { error: "La pregunta debe tener 120 letras o menos." }),
    ),
  respuesta: z
    .string()
    .transform(limpiar)
    .pipe(
      z
        .string()
        .min(5, { error: "Escriba la respuesta." })
        .max(600, { error: "La respuesta debe tener 600 letras o menos." }),
    ),
  enlace: z.enum(Object.keys(ENLACES_PREGUNTA) as [keyof typeof ENLACES_PREGUNTA]).nullable(),
});

function erroresDe(e: z.ZodError) {
  const errores: Record<string, string> = {};
  for (const p of e.issues) errores[String(p.path[0] ?? "general")] ??= p.message;
  return errores;
}

export async function guardarPregunta(preguntaId: number | null, entrada: z.input<typeof esquemaPregunta>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (preguntaId !== null && !id.safeParse(preguntaId).success) return { ok: false, error: ERROR_GUARDAR };
  const leido = esquemaPregunta.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresDe(leido.error), error: "Revise los campos marcados." };
  const { supabase } = admin;

  if (preguntaId === null) {
    const { data: ultimas } = await supabase.from("preguntas_frecuentes").select("orden").order("orden", { ascending: false }).limit(1);
    const orden = (ultimas?.[0]?.orden ?? 0) + 1;
    const { error } = await supabase.from("preguntas_frecuentes").insert({ ...leido.data, orden });
    if (error) return { ok: false, error: ERROR_GUARDAR };
  } else {
    const { error } = await supabase.from("preguntas_frecuentes").update(leido.data).eq("id", preguntaId);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }
  updateTag(TAG_PREGUNTAS);
  return { ok: true, mensaje: preguntaId === null ? "Pregunta agregada. Ya se ve en la página." : "Pregunta guardada." };
}

export async function cambiarVisiblePregunta(preguntaId: number, visible: boolean): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(preguntaId).success || typeof visible !== "boolean") return { ok: false, error: ERROR_GUARDAR };
  const { error } = await admin.supabase.from("preguntas_frecuentes").update({ visible }).eq("id", preguntaId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_PREGUNTAS);
  return { ok: true, mensaje: visible ? "La pregunta ya se ve en la página." : "Pregunta oculta. Ya no se ve en la página." };
}

export async function moverPregunta(preguntaId: number, direccion: "subir" | "bajar"): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(preguntaId).success || !["subir", "bajar"].includes(direccion)) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;
  const { data } = await supabase.from("preguntas_frecuentes").select("id").order("orden").order("id");
  const lista = data ?? [];
  const i = lista.findIndex((p) => p.id === preguntaId);
  const j = direccion === "subir" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= lista.length) return { ok: true, mensaje: "Ya está en ese extremo." };
  [lista[i], lista[j]] = [lista[j], lista[i]];
  // Se renumera toda la lista para que no queden órdenes repetidos.
  for (const [orden, p] of lista.entries()) {
    const { error } = await supabase.from("preguntas_frecuentes").update({ orden: orden + 1 }).eq("id", p.id);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }
  updateTag(TAG_PREGUNTAS);
  return { ok: true, mensaje: direccion === "subir" ? "Pregunta movida hacia arriba." : "Pregunta movida hacia abajo." };
}

export async function borrarPregunta(preguntaId: number): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(preguntaId).success) return { ok: false, error: ERROR_GUARDAR };
  const { error } = await admin.supabase.from("preguntas_frecuentes").delete().eq("id", preguntaId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_PREGUNTAS);
  return { ok: true, mensaje: "Pregunta borrada." };
}

// ── Horario ────────────────────────────────────────────────────────────

const horaValida = z.string().regex(/^([01]\d|2[0-3]):(00|30)$/, { error: "Elija una hora de la lista." });
const esquemaHorario = z
  .object({
    dias: z
      .array(z.number().int().min(1).max(7))
      .min(1, { error: "Marque al menos un día de atención." })
      .max(7)
      .transform((d) => [...new Set(d)].sort((a, b) => a - b)),
    inicio: horaValida,
    termino: horaValida,
  })
  .refine((h) => h.termino > h.inicio, { error: "La hora de término debe ser después de la de inicio.", path: ["termino"] });

export async function guardarHorario(entrada: z.input<typeof esquemaHorario>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaHorario.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresDe(leido.error), error: "Revise el horario." };
  const { error } = await admin.supabase
    .from("configuracion")
    .update({
      dias_atencion: leido.data.dias,
      hora_inicio: leido.data.inicio,
      hora_termino: leido.data.termino,
      actualizado_en: new Date().toISOString(),
    })
    .eq("id", 1);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_CONFIGURACION);
  return { ok: true, mensaje: "Horario guardado. Ya se ve en toda la página." };
}
