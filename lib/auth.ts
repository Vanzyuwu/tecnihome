import "server-only";
import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { crearClienteServidor } from "./supabase/servidor";

type Supabase = Awaited<ReturnType<typeof crearClienteServidor>>;

/** Celulares ya registrados para el segundo paso (tarea 2.3). */
export function celularesRegistrados(user: User) {
  return (user.factors ?? []).filter((f) => f.status === "verified");
}

/**
 * ¿Tiene celular registrado y todavía no escribió el código en esta sesión?
 * Esto decide qué pantalla mostrar; quien de verdad lo exige es la base,
 * en es_admin(). Los celulares vienen de getUser(), no de la cookie.
 */
async function faltaSegundoPaso(supabase: Supabase, user: User) {
  if (celularesRegistrados(user).length === 0) return false;
  const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  return data?.currentLevel !== "aal2";
}

/** Prueba el código de 6 números con cada celular registrado. */
export async function comprobarCodigo(supabase: Supabase, user: User, codigo: string) {
  for (const celular of celularesRegistrados(user)) {
    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: celular.id, code: codigo });
    if (!error) return true;
  }
  return false;
}

/**
 * SEGUNDA barrera del panel (la primera es proxy.ts). Se llama al comienzo de
 * CADA página y de CADA server action del panel.
 * - getUser() valida el token con Supabase.
 * - Además exige estar en la tabla `admins`: tener sesión no basta.
 * - Si hay un celular registrado, exige el código del segundo paso.
 * Si falla, cierra la sesión y manda al login con un mensaje simple.
 */
export async function requireAdmin() {
  const supabase = await crearClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: fila } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();

  if (!fila) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=permiso");
  }
  if (await faltaSegundoPaso(supabase, user)) redirect("/admin/verificar");

  return { supabase, user };
}

/** Para server actions: igual que requireAdmin, pero devuelve un error en palabras en vez de redirigir. */
export async function verificarAdminEnAccion() {
  const supabase = await crearClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Su sesión terminó. Vuelva a entrar al panel." };
  const { data: fila } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!fila) return { ok: false as const, error: "No tiene permiso para hacer esto." };
  if (await faltaSegundoPaso(supabase, user)) {
    return { ok: false as const, error: "Falta el código de su celular. Recargue la página para escribirlo." };
  }
  return { ok: true as const, supabase, user };
}
