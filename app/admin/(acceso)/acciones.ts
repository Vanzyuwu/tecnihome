"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { celularesRegistrados, comprobarCodigo } from "@/lib/auth";
import { esquemaCodigo } from "@/lib/esquemas/codigo";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { SITE_URL } from "@/lib/whatsapp";

/**
 * Acciones de acceso al panel (login, restablecer contraseña).
 * Todo se valida con Zod. Los errores se dicen en palabras simples.
 */

export type EstadoFormulario = {
  error?: string;
  errores?: Record<string, string>;
  ok?: string;
};

/** Solo se vuelve a rutas internas del panel (evita redirecciones a otros sitios). */
function destinoSeguro(volver: unknown) {
  return typeof volver === "string" && volver.startsWith("/admin") && !volver.startsWith("/admin/login") ? volver : "/admin";
}

const esquemaLogin = z.object({
  correo: z.email({ error: "Escriba un correo válido, por ejemplo nombre@correo.cl." }),
  contrasena: z.string().min(1, { error: "Escriba su contraseña." }).max(200),
});

export async function iniciarSesion(_previo: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  const leido = esquemaLogin.safeParse({ correo: datos.get("correo"), contrasena: datos.get("contrasena") });
  if (!leido.success) {
    const errores: Record<string, string> = {};
    for (const p of leido.error.issues) errores[String(p.path[0])] = p.message;
    return { errores };
  }

  const supabase = await crearClienteServidor();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: leido.data.correo,
    password: leido.data.contrasena,
  });
  if (error || !data.user) {
    return { error: "El correo o la contraseña no coinciden. Revise e intente de nuevo." };
  }

  // Tener cuenta no basta: debe estar en la tabla `admins`.
  const { data: fila } = await supabase.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!fila) {
    await supabase.auth.signOut();
    return { error: "Esta cuenta no tiene acceso al panel." };
  }

  const destino = destinoSeguro(datos.get("volver"));
  if (celularesRegistrados(data.user).length > 0) redirect(`/admin/verificar?volver=${encodeURIComponent(destino)}`);
  redirect(destino);
}

const CODIGO_MALO = "Ese código no es correcto o ya cambió. Escriba el que se ve ahora en la app.";

/** Segundo paso para entrar (tarea 2.3). */
export async function verificarCodigo(_previo: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  const leido = esquemaCodigo.safeParse(datos.get("codigo") ?? "");
  if (!leido.success) return { errores: { codigo: leido.error.issues[0].message } };
  const supabase = await crearClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Su sesión terminó. Vuelva a escribir su correo y contraseña." };
  if (!(await comprobarCodigo(supabase, user, leido.data))) return { errores: { codigo: CODIGO_MALO } };
  redirect(destinoSeguro(datos.get("volver")));
}

const esquemaCorreo = z.object({
  correo: z.email({ error: "Escriba un correo válido, por ejemplo nombre@correo.cl." }),
});

export async function enviarLinkRestablecer(_previo: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  const leido = esquemaCorreo.safeParse({ correo: datos.get("correo") });
  if (!leido.success) return { errores: { correo: leido.error.issues[0].message } };

  const supabase = await crearClienteServidor();
  const siguiente = encodeURIComponent("/admin/restablecer-contrasena?paso=nueva");
  await supabase.auth.resetPasswordForEmail(leido.data.correo, {
    redirectTo: `${SITE_URL}/auth/confirmar?next=${siguiente}`,
  });

  // Mismo mensaje exista o no la cuenta: así no se revela qué correos existen.
  return { ok: "Listo. Si el correo es el del panel, le llegará un link en unos minutos. Revise también la carpeta de spam." };
}

const esquemaContrasena = z
  .object({
    contrasena: z
      .string()
      .min(12, { error: "La contraseña debe tener 12 letras o números como mínimo." })
      .max(72, { error: "La contraseña puede tener 72 caracteres como máximo." }),
    repetir: z.string(),
  })
  .refine((d) => d.contrasena === d.repetir, { error: "Las dos contraseñas no son iguales.", path: ["repetir"] });

export async function guardarContrasenaNueva(_previo: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  const leido = esquemaContrasena.safeParse({ contrasena: datos.get("contrasena"), repetir: datos.get("repetir") });
  if (!leido.success) {
    const errores: Record<string, string> = {};
    for (const p of leido.error.issues) errores[String(p.path[0])] = p.message;
    return { errores };
  }

  const supabase = await crearClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "El link expiró o ya se usó. Pida uno nuevo." };

  // Con celular registrado, Supabase exige el código también para cambiar la
  // contraseña: quien entre al correo del dueño no puede tomarse el panel.
  if (celularesRegistrados(user).length > 0) {
    const codigo = esquemaCodigo.safeParse(datos.get("codigo") ?? "");
    if (!codigo.success) return { errores: { codigo: codigo.error.issues[0].message } };
    if (!(await comprobarCodigo(supabase, user, codigo.data))) return { errores: { codigo: CODIGO_MALO } };
  }

  const { error } = await supabase.auth.updateUser({ password: leido.data.contrasena });
  if (error) return { error: "No pudimos guardar la contraseña. Pruebe con otra distinta e intente de nuevo." };

  redirect("/admin?aviso=contrasena");
}
