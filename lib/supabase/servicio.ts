import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

/**
 * Cliente con la SECRET KEY de Supabase: salta las reglas RLS.
 * Solo en el servidor ("server-only" rompe el build si alguien lo importa
 * desde el navegador) y solo para registrar clics con registrar_clic, que
 * es la única función que este rol puede ejecutar para escribir clics.
 * La variable NUNCA lleva el prefijo NEXT_PUBLIC_.
 */
export function crearClienteServicio() {
  const secreta = process.env.SUPABASE_SECRET_KEY;
  if (!secreta) return null;
  const { url } = supabaseEnv();
  return createClient(url, secreta, { auth: { persistSession: false, autoRefreshToken: false } });
}
