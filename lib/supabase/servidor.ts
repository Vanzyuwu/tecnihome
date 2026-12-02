import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabaseEnv } from "./env";

/**
 * Cliente de Supabase para el servidor: Server Components, server actions
 * y route handlers. Lee la sesión del dueño desde las cookies.
 *
 * Crear uno nuevo en cada petición (nunca compartirlo entre visitantes).
 * Para saber quién es el usuario usar `supabase.auth.getUser()`, que valida
 * el token con Supabase; `getSession()` no es confiable en el servidor.
 */
export async function crearClienteServidor() {
  // Primero connection() y las cookies: así Next sabe que esto depende de
  // cada visita y no intenta armarlo antes (Supabase usa la hora actual
  // para revisar si la sesión venció).
  await connection();
  const almacenCookies = await cookies();
  const { url, publishableKey } = supabaseEnv();

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return almacenCookies.getAll();
      },
      setAll(cookiesParaGuardar) {
        try {
          cookiesParaGuardar.forEach(({ name, value, options }) =>
            almacenCookies.set(name, value, options),
          );
        } catch {
          // Los Server Components no pueden escribir cookies. No es un
          // problema: proxy.ts (se crea el miércoles) renueva la sesión.
        }
      },
    },
  });
}
