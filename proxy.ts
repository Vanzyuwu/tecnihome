import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Proxy (en Next.js 16 reemplaza a `middleware`). PRIMERA barrera del panel:
 * - Renueva la sesión de Supabase en las cookies.
 * - Si no hay sesión, manda al login (salvo en login y restablecer contraseña).
 *
 * NO basta por sí solo (ver CVE-2025-29927): cada página y cada server action
 * del panel vuelve a verificar con requireAdmin() (lib/auth.ts), que además
 * revisa la tabla `admins`.
 */
const RUTAS_LIBRES = ["/admin/login", "/admin/restablecer-contrasena"];

export async function proxy(request: NextRequest) {
  let respuesta = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const clave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !clave) {
    // Sin configuración no se puede verificar a nadie: nadie entra al panel.
    return NextResponse.redirect(new URL("/admin/login?error=configuracion", request.url));
  }

  const supabase = createServerClient(url, clave, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesParaGuardar, cabeceras) {
        cookiesParaGuardar.forEach(({ name, value }) => request.cookies.set(name, value));
        respuesta = NextResponse.next({ request });
        cookiesParaGuardar.forEach(({ name, value, options }) => respuesta.cookies.set(name, value, options));
        Object.entries(cabeceras).forEach(([k, v]) => respuesta.headers.set(k, v));
      },
    },
  });

  // getUser() valida el token con Supabase (getSession() no es confiable).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ruta = request.nextUrl.pathname;
  const esLibre = RUTAS_LIBRES.some((r) => ruta === r || ruta.startsWith(`${r}/`));

  if (!user && !esLibre) {
    const login = new URL("/admin/login", request.url);
    login.searchParams.set("volver", ruta);
    return NextResponse.redirect(login);
  }

  return respuesta;
}

export const config = {
  matcher: ["/admin/:path*"],
};
