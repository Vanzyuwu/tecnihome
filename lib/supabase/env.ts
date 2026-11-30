/**
 * Variables públicas de Supabase (las mismas en navegador y servidor).
 *
 * Ojo: Next.js solo copia al navegador las variables NEXT_PUBLIC_* cuando se
 * escriben completas (process.env.NEXT_PUBLIC_...); por eso no se leen con
 * un nombre armado dinámicamente.
 *
 * La secret key NO va aquí: nunca debe poder importarse desde el navegador.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export function supabaseEnv() {
  if (!url || !publishableKey) {
    throw new Error(
      "Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. " +
        "Copia .env.example a .env.local y completa los valores.",
    );
  }
  return { url, publishableKey };
}
