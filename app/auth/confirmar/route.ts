import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { crearClienteServidor } from "@/lib/supabase/servidor";

/**
 * Llegada desde el correo de "restablecer contraseña".
 * Supabase manda un código (`code`) o un token (`token_hash` + `type`);
 * aquí se canjea por una sesión y se lleva al paso "escribir contraseña nueva".
 * Solo se permite volver a rutas internas del panel (evita redirecciones abiertas).
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const tipo = searchParams.get("type") as EmailOtpType | null;
  const siguiente = searchParams.get("next") ?? "/admin";
  const destino = siguiente.startsWith("/admin") ? siguiente : "/admin";

  const supabase = await crearClienteServidor();
  let ok = false;

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  } else if (tokenHash && tipo) {
    const { error } = await supabase.auth.verifyOtp({ type: tipo, token_hash: tokenHash });
    ok = !error;
  }

  if (!ok) {
    return NextResponse.redirect(new URL("/admin/restablecer-contrasena?error=link", origin));
  }
  return NextResponse.redirect(new URL(destino, origin));
}
