"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { verificarAdminEnAccion } from "@/lib/auth";
import { ESPACIOS_FOTO, TAG_CONFIGURACION } from "@/lib/contenido";
import { esquemaDescripcionFoto } from "@/lib/esquemas/producto";
import { TEMAS } from "@/lib/temas";

/**
 * Acciones de Apariencia (RF-25, docs/05 §2.9): tema de colores y las 4
 * fotos grandes de la página. Verifican admin, validan con Zod y renuevan
 * toda la página pública.
 */

export type Resultado = { ok: true; mensaje: string } | { ok: false; error?: string; errores?: Record<string, string> };

const ERROR_GUARDAR = "No pudimos guardar. Revise su conexión e intente de nuevo.";

export async function guardarTema(tema: string): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = z.enum(Object.keys(TEMAS) as [keyof typeof TEMAS]).safeParse(tema);
  if (!leido.success) return { ok: false, error: ERROR_GUARDAR };
  const { error } = await admin.supabase
    .from("configuracion")
    .update({ tema: leido.data, actualizado_en: new Date().toISOString() })
    .eq("id", 1);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_CONFIGURACION);
  return { ok: true, mensaje: `Listo. Su página ya usa el tema ${TEMAS[leido.data]}.` };
}

const esquemaFoto = z.object({
  espacio: z.enum(ESPACIOS_FOTO),
  // El nombre lo arma el panel: paginas/<uuid>.webp. null = volver a la foto provisoria.
  ruta: z
    .string()
    .regex(/^paginas\/[0-9a-f-]{36}\.webp$/)
    .nullable(),
  descripcion: esquemaDescripcionFoto.nullable(),
});

export async function guardarFotoPagina(entrada: z.input<typeof esquemaFoto>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaFoto.safeParse(entrada);
  if (!leido.success || (leido.data.ruta !== null && leido.data.descripcion === null)) {
    return { ok: false, error: "Revise la descripción de la foto." };
  }
  const { espacio, ruta, descripcion } = leido.data;
  const { supabase } = admin;
  const columna = `foto_${espacio}`;

  const { data: actual } = await supabase.from("configuracion").select(columna).eq("id", 1).single();
  const anterior = (actual as Record<string, string | null> | null)?.[columna] ?? null;

  const { error } = await supabase
    .from("configuracion")
    .update({ [columna]: ruta, [`${columna}_descripcion`]: ruta ? descripcion : null, actualizado_en: new Date().toISOString() })
    .eq("id", 1);
  if (error) {
    if (ruta) await supabase.storage.from("fotos").remove([ruta]);
    return { ok: false, error: ERROR_GUARDAR };
  }
  if (anterior && anterior !== ruta) await supabase.storage.from("fotos").remove([anterior]);
  updateTag(TAG_CONFIGURACION);
  return { ok: true, mensaje: ruta ? "Foto guardada. Ya se ve en la página." : "Listo. Volvió la foto provisoria." };
}

const esquemaDescripcion = z.object({ espacio: z.enum(ESPACIOS_FOTO), descripcion: esquemaDescripcionFoto });

export async function cambiarDescripcionFotoPagina(entrada: z.input<typeof esquemaDescripcion>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaDescripcion.safeParse(entrada);
  if (!leido.success) return { ok: false, error: leido.error.issues[0]?.message ?? ERROR_GUARDAR };
  const { error } = await admin.supabase
    .from("configuracion")
    .update({ [`foto_${leido.data.espacio}_descripcion`]: leido.data.descripcion })
    .eq("id", 1);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_CONFIGURACION);
  return { ok: true, mensaje: "Descripción guardada." };
}
