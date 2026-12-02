"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verificarAdminEnAccion } from "@/lib/auth";
import { esquemaDescripcionFoto, esquemaProducto, erroresPorCampo, rutaValida } from "@/lib/esquemas/producto";
import { TAG_PRODUCTOS } from "@/lib/productos";

/**
 * Acciones de Productos (docs/05 §2.4, §2.5 y §3).
 * Cada una: 1) verifica admin (getUser + tabla admins), 2) valida con Zod,
 * 3) escribe (RLS lo vuelve a exigir), 4) renueva la página pública.
 * Los errores se dicen en palabras, nunca con códigos.
 */

export type Resultado =
  | { ok: true; mensaje: string; id?: number }
  | { ok: false; error?: string; errores?: Record<string, string> };

const ERROR_GUARDAR = "No pudimos guardar. Revise su conexión e intente de nuevo.";
const id = z.number().int().positive();

function renovarPagina() {
  updateTag(TAG_PRODUCTOS);
}

/** "Barra de baño" → "barra-de-bano" (sin tildes ni símbolos). */
function crearSlug(nombre: string) {
  const base = nombre
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return base || "producto";
}

type Supabase = Extract<Awaited<ReturnType<typeof verificarAdminEnAccion>>, { ok: true }>["supabase"];

async function tieneFotoPrincipal(supabase: Supabase, productoId: number) {
  const { count } = await supabase
    .from("fotos_producto")
    .select("id", { count: "exact", head: true })
    .eq("producto_id", productoId)
    .eq("es_principal", true);
  return (count ?? 0) > 0;
}

const AVISO_SIN_FOTO = "Para mostrarlo en la página, primero agregue una foto principal (o elija un dibujo provisorio).";

// ── Crear o guardar un producto con sus tamaños ────────────────────────

export async function guardarProducto(productoId: number | null, entrada: unknown): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const { supabase } = admin;

  if (productoId !== null && !id.safeParse(productoId).success) return { ok: false, error: ERROR_GUARDAR };
  const leido = esquemaProducto.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresPorCampo(leido.error), error: "Revise los campos marcados." };
  const { variantes, ...datos } = leido.data;

  if (datos.activo && !datos.ilustracion && (productoId === null || !(await tieneFotoPrincipal(supabase, productoId)))) {
    return { ok: false, errores: { activo: AVISO_SIN_FOTO }, error: "Revise los campos marcados." };
  }

  let idFinal = productoId;
  if (idFinal === null) {
    // Nombre de la dirección (/productos/<slug>): se fija al crear y no cambia.
    const base = crearSlug(datos.nombre);
    const { data: usados } = await supabase.from("productos").select("slug").like("slug", `${base}%`);
    const ocupados = new Set((usados ?? []).map((u) => u.slug));
    let slug = base;
    for (let n = 2; ocupados.has(slug); n++) slug = `${base}-${n}`;

    const { data: nuevo, error } = await supabase.from("productos").insert({ ...datos, slug }).select("id").single();
    if (error || !nuevo) return { ok: false, error: ERROR_GUARDAR };
    idFinal = nuevo.id;
  } else {
    const { error } = await supabase
      .from("productos")
      .update({ ...datos, actualizado_en: new Date().toISOString() })
      .eq("id", idFinal);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }

  // Tamaños: se borran los que se quitaron, se actualizan los que siguen y se agregan los nuevos.
  const { data: actuales } = await supabase.from("variantes").select("id").eq("producto_id", idFinal);
  const quedan = new Set(variantes.filter((v) => v.id).map((v) => v.id));
  const quitar = (actuales ?? []).map((v) => v.id).filter((v) => !quedan.has(v));
  if (quitar.length > 0) {
    const { error } = await supabase.from("variantes").delete().eq("producto_id", idFinal).in("id", quitar);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }
  for (const [orden, { id: idVariante, ...v }] of variantes.entries()) {
    const fila = { ...v, orden, producto_id: idFinal };
    const { error } = idVariante
      ? await supabase.from("variantes").update(fila).eq("id", idVariante).eq("producto_id", idFinal)
      : await supabase.from("variantes").insert(fila);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }

  renovarPagina();
  // Al crear, el navegador sube después las fotos elegidas y lleva a la edición.
  if (productoId === null) return { ok: true, mensaje: "Producto creado.", id: idFinal ?? undefined };
  return { ok: true, mensaje: datos.activo ? "Producto guardado. Ya se ve en la página." : "Producto guardado." };
}

// ── Interruptores de la lista ──────────────────────────────────────────

const esquemaInterruptor = z.object({
  productoId: id,
  campo: z.enum(["activo", "destacado", "agotado"]),
  valor: z.boolean(),
});

export async function cambiarInterruptor(entrada: z.input<typeof esquemaInterruptor>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaInterruptor.safeParse(entrada);
  if (!leido.success) return { ok: false, error: ERROR_GUARDAR };
  const { productoId, campo, valor } = leido.data;
  const { supabase } = admin;

  if (campo === "activo" && valor) {
    const { data: p } = await supabase.from("productos").select("ilustracion").eq("id", productoId).single();
    if (!p?.ilustracion && !(await tieneFotoPrincipal(supabase, productoId))) return { ok: false, error: AVISO_SIN_FOTO };
  }

  const { error } = await supabase
    .from("productos")
    .update({ [campo]: valor, actualizado_en: new Date().toISOString() })
    .eq("id", productoId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  renovarPagina();
  return { ok: true, mensaje: "Guardado." };
}

// ── Fotos ──────────────────────────────────────────────────────────────

const esquemaFotoNueva = z.object({ productoId: id, ruta: z.string(), descripcion: esquemaDescripcionFoto });

/** Registra una foto que el navegador ya subió (ya achicada a WebP). La primera queda como principal. */
export async function registrarFoto(entrada: z.input<typeof esquemaFotoNueva>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaFotoNueva.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresPorCampo(leido.error) };
  const { productoId, ruta, descripcion } = leido.data;
  if (!rutaValida(productoId, ruta, "webp")) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;

  const { data: fotos } = await supabase.from("fotos_producto").select("orden, es_principal").eq("producto_id", productoId);
  if ((fotos?.length ?? 0) >= 9) {
    await supabase.storage.from("fotos").remove([ruta]);
    return { ok: false, error: "Ya tiene 9 fotos (1 principal y 8 adicionales). Borre una para agregar otra." };
  }
  const esPrincipal = !(fotos ?? []).some((f) => f.es_principal);
  const orden = Math.max(0, ...(fotos ?? []).map((f) => f.orden)) + 1;

  const { error } = await supabase
    .from("fotos_producto")
    .insert({ producto_id: productoId, ruta, descripcion, es_principal: esPrincipal, orden });
  if (error) {
    await supabase.storage.from("fotos").remove([ruta]);
    return { ok: false, error: ERROR_GUARDAR };
  }
  renovarPagina();
  return { ok: true, mensaje: esPrincipal ? "Foto principal guardada. Ya se ve en la página." : "Foto agregada. Ya se ve en la página." };
}

async function leerFoto(supabase: Supabase, fotoId: number) {
  const { data } = await supabase
    .from("fotos_producto")
    .select("id, producto_id, ruta, es_principal, orden")
    .eq("id", fotoId)
    .single();
  return data;
}

const esquemaReemplazo = z.object({ fotoId: id, ruta: z.string(), descripcion: esquemaDescripcionFoto });

/** Pone la foto nueva en el mismo lugar (misma posición y marca de principal) y borra la anterior. */
export async function reemplazarFoto(entrada: z.input<typeof esquemaReemplazo>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaReemplazo.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresPorCampo(leido.error) };
  const { supabase } = admin;
  const foto = await leerFoto(supabase, leido.data.fotoId);
  if (!foto || !rutaValida(foto.producto_id, leido.data.ruta, "webp")) return { ok: false, error: ERROR_GUARDAR };

  const { error } = await supabase
    .from("fotos_producto")
    .update({ ruta: leido.data.ruta, descripcion: leido.data.descripcion })
    .eq("id", foto.id);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  await supabase.storage.from("fotos").remove([foto.ruta]);
  renovarPagina();
  return { ok: true, mensaje: "Foto reemplazada. Ya se ve en la página." };
}

const esquemaDescripcion = z.object({ fotoId: id, descripcion: esquemaDescripcionFoto });

export async function cambiarDescripcionFoto(entrada: z.input<typeof esquemaDescripcion>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaDescripcion.safeParse(entrada);
  if (!leido.success) return { ok: false, errores: erroresPorCampo(leido.error) };
  const { error } = await admin.supabase
    .from("fotos_producto")
    .update({ descripcion: leido.data.descripcion })
    .eq("id", leido.data.fotoId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  renovarPagina();
  return { ok: true, mensaje: "Descripción guardada." };
}

/** Borra la foto (y su archivo). Si era la principal, la primera adicional pasa a principal. */
export async function borrarFoto(fotoId: number): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(fotoId).success) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;
  const foto = await leerFoto(supabase, fotoId);
  if (!foto) return { ok: false, error: ERROR_GUARDAR };

  const { data: otras } = await supabase
    .from("fotos_producto")
    .select("id")
    .eq("producto_id", foto.producto_id)
    .neq("id", foto.id)
    .order("orden");
  if (foto.es_principal && (otras ?? []).length === 0) {
    const { data: p } = await supabase.from("productos").select("activo, ilustracion").eq("id", foto.producto_id).single();
    if (p?.activo && !p.ilustracion) {
      return {
        ok: false,
        error: "Es la única foto y el producto se ve en la página. Agregue otra foto primero, o apague «Visible en la página».",
      };
    }
  }

  const { error } = await supabase.from("fotos_producto").delete().eq("id", foto.id);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  await supabase.storage.from("fotos").remove([foto.ruta]);
  if (foto.es_principal && otras?.[0]) {
    await supabase.from("fotos_producto").update({ es_principal: true }).eq("id", otras[0].id);
  }
  renovarPagina();
  return { ok: true, mensaje: "Foto borrada." };
}

/** Cambia cuál es la principal. La anterior pasa a ser la primera adicional. */
export async function usarComoPrincipal(fotoId: number): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(fotoId).success) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;
  const foto = await leerFoto(supabase, fotoId);
  if (!foto) return { ok: false, error: ERROR_GUARDAR };
  if (foto.es_principal) return { ok: true, mensaje: "Ya es la foto principal." };

  const { data: fotos } = await supabase.from("fotos_producto").select("orden").eq("producto_id", foto.producto_id);
  const primera = Math.min(...(fotos ?? []).map((f) => f.orden)) - 1;
  // Primero se quita la marca a la actual: solo puede haber una principal.
  const quitar = await supabase
    .from("fotos_producto")
    .update({ es_principal: false, orden: primera })
    .eq("producto_id", foto.producto_id)
    .eq("es_principal", true);
  const poner = await supabase.from("fotos_producto").update({ es_principal: true }).eq("id", foto.id);
  if (quitar.error || poner.error) return { ok: false, error: ERROR_GUARDAR };
  renovarPagina();
  return { ok: true, mensaje: "Foto principal cambiada. Ya se ve en la página." };
}

/** Sube o baja una foto adicional en la galería (intercambia con la vecina). */
export async function moverFoto(fotoId: number, direccion: "subir" | "bajar"): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(fotoId).success || !["subir", "bajar"].includes(direccion)) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;
  const foto = await leerFoto(supabase, fotoId);
  if (!foto || foto.es_principal) return { ok: false, error: ERROR_GUARDAR };

  const { data: adicionales } = await supabase
    .from("fotos_producto")
    .select("id, orden")
    .eq("producto_id", foto.producto_id)
    .eq("es_principal", false)
    .order("orden")
    .order("id");
  const lista = adicionales ?? [];
  const i = lista.findIndex((f) => f.id === foto.id);
  const j = direccion === "subir" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= lista.length) return { ok: true, mensaje: "Ya está en ese extremo." };

  // Se renumera toda la lista para que no queden órdenes repetidos.
  [lista[i], lista[j]] = [lista[j], lista[i]];
  for (const [orden, f] of lista.entries()) {
    const { error } = await supabase.from("fotos_producto").update({ orden: orden + 1 }).eq("id", f.id);
    if (error) return { ok: false, error: ERROR_GUARDAR };
  }
  renovarPagina();
  return { ok: true, mensaje: direccion === "subir" ? "Foto movida hacia arriba." : "Foto movida hacia abajo." };
}

// ── Manual de instalación (PDF) ────────────────────────────────────────

const esquemaManual = z.object({ productoId: id, ruta: z.string().nullable() });

/** Guarda (o quita, con ruta null) el manual del producto y borra el archivo anterior. */
export async function guardarManual(entrada: z.input<typeof esquemaManual>): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  const leido = esquemaManual.safeParse(entrada);
  if (!leido.success) return { ok: false, error: ERROR_GUARDAR };
  const { productoId, ruta } = leido.data;
  if (ruta !== null && !rutaValida(productoId, ruta, "pdf")) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;

  const { data: p } = await supabase.from("productos").select("manual_pdf").eq("id", productoId).single();
  const { error } = await supabase
    .from("productos")
    .update({ manual_pdf: ruta, actualizado_en: new Date().toISOString() })
    .eq("id", productoId);
  if (error) return { ok: false, error: ERROR_GUARDAR };
  if (p?.manual_pdf && p.manual_pdf !== ruta) await supabase.storage.from("manuales").remove([p.manual_pdf]);
  renovarPagina();
  return { ok: true, mensaje: ruta ? "Manual guardado. Ya se puede ver en la ficha." : "Manual quitado." };
}

// ── Borrar producto ────────────────────────────────────────────────────

/** Borra el producto, sus tamaños, sus fotos y su manual (también los archivos). */
export async function borrarProducto(productoId: number): Promise<Resultado> {
  const admin = await verificarAdminEnAccion();
  if (!admin.ok) return { ok: false, error: admin.error };
  if (!id.safeParse(productoId).success) return { ok: false, error: ERROR_GUARDAR };
  const { supabase } = admin;

  const [{ data: fotos }, { data: p }] = await Promise.all([
    supabase.from("fotos_producto").select("ruta").eq("producto_id", productoId),
    supabase.from("productos").select("manual_pdf").eq("id", productoId).single(),
  ]);
  const { error } = await supabase.from("productos").delete().eq("id", productoId);
  if (error) return { ok: false, error: "No pudimos borrar el producto. Revise su conexión e intente de nuevo." };

  const rutasFotos = (fotos ?? []).map((f) => f.ruta);
  if (rutasFotos.length > 0) await supabase.storage.from("fotos").remove(rutasFotos);
  if (p?.manual_pdf) await supabase.storage.from("manuales").remove([p.manual_pdf]);
  renovarPagina();
  redirect("/admin/productos?aviso=borrado");
}
