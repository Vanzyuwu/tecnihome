import "server-only";
import { redirect } from "next/navigation";
import { crearClienteServidor } from "./supabase/servidor";

/**
 * SEGUNDA barrera del panel (la primera es proxy.ts). Se llama al comienzo de
 * CADA página y de CADA server action del panel.
 * - getUser() valida el token con Supabase.
 * - Además exige estar en la tabla `admins`: tener sesión no basta.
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
  return { ok: true as const, supabase, user };
}
