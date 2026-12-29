"use server";

import { z } from "zod";
import { celularesRegistrados, verificarAdminEnAccion } from "@/lib/auth";
import { esquemaCodigo } from "@/lib/esquemas/codigo";

/** Acciones de Seguridad (tarea 2.3): registrar y quitar los celulares del segundo paso. */

type Error = { ok: false; error: string };
const MAX_CELULARES = 3;
const REINTENTAR = "No pudimos hacerlo. Revise su conexión e intente de nuevo.";

const esquemaNombre = z
  .string()
  .trim()
  .min(2, { error: "Escriba un nombre para reconocerlo, por ejemplo «Celular de Felipe»." })
  .max(40, { error: "Use 40 letras o menos." });

/** Crea el registro y entrega el código QR. No vale hasta confirmar con un código. */
export async function empezarRegistro(nombre: string): Promise<{ ok: true; id: string; qr: string; clave: string } | Error> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return admin;
  const leido = esquemaNombre.safeParse(nombre);
  if (!leido.success) return { ok: false, error: leido.error.issues[0].message };
  const { supabase, user } = admin;

  const celulares = celularesRegistrados(user);
  if (celulares.length >= MAX_CELULARES) return { ok: false, error: `Puede tener hasta ${MAX_CELULARES} celulares. Quite uno para agregar otro.` };
  if (celulares.some((c) => c.friendly_name === leido.data)) return { ok: false, error: "Ya hay un celular con ese nombre. Use otro." };

  // Registros que quedaron a medio hacer: se borran para poder empezar de nuevo.
  for (const f of user.factors ?? []) if (f.status !== "verified") await supabase.auth.mfa.unenroll({ factorId: f.id });

  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: leido.data, issuer: "Tecnihome" });
  if (error || !data) return { ok: false, error: REINTENTAR };
  return { ok: true, id: data.id, qr: data.totp.qr_code, clave: data.totp.secret };
}

export async function confirmarRegistro(id: string, codigo: string): Promise<{ ok: true } | Error> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return admin;
  const leido = esquemaCodigo.safeParse(codigo);
  if (!leido.success) return { ok: false, error: leido.error.issues[0].message };
  if (!z.uuid().safeParse(id).success) return { ok: false, error: REINTENTAR };
  const { error } = await admin.supabase.auth.mfa.challengeAndVerify({ factorId: id, code: leido.data });
  if (error) return { ok: false, error: "Ese código no es correcto o ya cambió. Escriba el que se ve ahora en la app." };
  return { ok: true };
}

export async function quitarCelular(id: string): Promise<{ ok: true } | Error> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return admin;
  if (!celularesRegistrados(admin.user).some((c) => c.id === id)) return { ok: false, error: REINTENTAR };
  const { error } = await admin.supabase.auth.mfa.unenroll({ factorId: id });
  return error ? { ok: false, error: REINTENTAR } : { ok: true };
}
