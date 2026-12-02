"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { verificarAdminEnAccion } from "@/lib/auth";
import { TAG_RESENAS } from "@/lib/contenido";

/**
 * Acciones de Reseñas (RF-31, docs/05 §2.7). Solo texto plano.
 * Cada una verifica admin, valida con Zod y renueva el inicio.
 */

export type Resultado = { ok: true; mensaje: string } | { ok: false; error?: string; errores?: Record<string, string> };

const ERROR_GUARDAR = "No pudimos guardar. Revise su conexión e intente de nuevo.";
const id = z.number().int().positive();

const limpiar = (t: string) =>
  t
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const esquemaResena = z.object({
  nombre: z
    .string()
    .transform(limpiar)
    .pipe(
      z
        .string()
        .min(1, { error: "Escriba el nombre o las iniciales del cliente, por ejemplo «María G.»." })
        .max(40, { error: "Use 40 letras o menos." }),
    ),
  comuna: z
    .string()
    .transform(limpiar)
    .pipe(z.string().min(1, { error: "Escriba la comuna, por ejemplo «Ñuñoa»." }).max(40, { error: "Use 40 letras o menos." })),
  texto: z
    .string()
    .transform(limpiar)
    .pipe(
      z
        .string()
        .min(5, { error: "Escriba lo que dijo el cliente." })
        .max(400, { error: "La reseña debe tener 400 letras o menos." }),
    ),
});

function erroresDe(e: z.ZodError) {
  const errores: Record<string, string> = {};
  for (const p of e.issues) errores[String(p.path[0] ?? "general")] ??= p.message;
  return errores;
}

export async function guardarResena(resenaId: number | null, entrada: z.input<typeof esquemaResena>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (resenaId !== null && !id.safeParse(resenaId).success) return { ok: false, error: ERROR_GUARDAR };
  const leido = esquemaResena.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresDe(leido.error), error: "Revise los campos marcados." };

  const { error } =
    resenaId === null
      ? await admin.supabase.from("resenas").insert(leido.data)
      : await admin.supabase.from("resenas").update(leido.data).eq("id", resenaId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_RESENAS);
  return { ok: true, mensaje: resenaId === null ? "Reseña agregada. Ya se ve en el inicio." : "Reseña guardada." };
}

export async function cambiarVisibleResena(resenaId: number, visible: boolean): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(resenaId).success || typeof visible !== "boolean") return { ok: false, error: ERROR_GUARDAR };
  const { error } = await admin.supabase.from("resenas").update({ visible }).eq("id", resenaId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_RESENAS);
  return { ok: true, mensaje: visible ? "La reseña ya se ve en el inicio." : "Reseña oculta. Ya no se ve en el inicio." };
}

export async function borrarResena(resenaId: number): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(resenaId).success) return { ok: false, error: ERROR_GUARDAR };
  const { error } = await admin.supabase.from("resenas").delete().eq("id", resenaId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  updateTag(TAG_RESENAS);
  return { ok: true, mensaje: "Reseña borrada." };
}
