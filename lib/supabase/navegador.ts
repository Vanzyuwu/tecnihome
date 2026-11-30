import { createBrowserClient } from "@supabase/ssr";
import { supabaseEnv } from "./env";

/**
 * Cliente de Supabase para componentes que corren en el navegador
 * ("use client"). Usa solo la publishable key: todo lo que puede hacer
 * queda limitado por las reglas RLS de la base de datos.
 */
export function crearClienteNavegador() {
  const { url, publishableKey } = supabaseEnv();
  return createBrowserClient(url, publishableKey);
}
