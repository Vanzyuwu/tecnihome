import { createHash, createHmac } from "node:crypto";
import { z } from "zod";
import { crearClienteServicio } from "@/lib/supabase/servicio";

/**
 * Recibe los clics de WhatsApp (RF-13) que el navegador manda en segundo
 * plano con sendBeacon: no atrasa la apertura de WhatsApp (RNF-26).
 * - Nunca guarda la IP: calcula sha256(IP + navegador + sal del día) y
 *   solo ese hash va a `limite_clics`, que se borra a las 24 horas (RNF-15).
 * - Descarta bots conocidos y pedidos desde otros sitios.
 * - Siempre responde 204, pase lo que pase: no le da pistas a un bot.
 */

const esquema = z.object({
  tipo: z.enum(["producto", "asesoria", "general"]),
  productoId: z.number().int().positive().nullable().optional(),
  varianteId: z.number().int().positive().nullable().optional(),
  opcion: z.enum(["solo", "instalado"]).nullable().optional(),
});

const BOTS = /bot|crawl|spider|slurp|headless|preview|facebookexternalhit|whatsapp|python|curl|wget|httpclient/i;
const nada = () => new Response(null, { status: 204 });

/**
 * IP para el límite de clics. Cualquiera puede inventar el comienzo de
 * x-forwarded-for; el último valor lo agrega el servidor. Si el hosting
 * entrega la IP en una cabecera propia, su nombre va en CABECERA_IP
 * (Netlify: x-nf-client-connection-ip).
 */
function ipVisitante(cabeceras: Headers) {
  const propia = process.env.CABECERA_IP;
  const valor = propia ? cabeceras.get(propia) : cabeceras.get("x-forwarded-for")?.split(",").at(-1);
  return valor?.trim() || "sin-ip";
}

export async function POST(pedido: Request) {
  const navegador = pedido.headers.get("user-agent") ?? "";
  if (!navegador || BOTS.test(navegador)) return nada();

  // Solo clics que vienen de esta misma página.
  const origen = pedido.headers.get("origin");
  const host = pedido.headers.get("host");
  if (!origen || !host || !URL.canParse(origen) || new URL(origen).host !== host) return nada();

  const cuerpo = await pedido.text();
  if (cuerpo.length > 500) return nada();
  let datos: z.infer<typeof esquema>;
  try {
    const leido = esquema.safeParse(JSON.parse(cuerpo));
    if (!leido.success) return nada();
    datos = leido.data;
  } catch {
    return nada();
  }

  const secreto = process.env.CLICS_SECRETO;
  const supabase = crearClienteServicio();
  if (!secreto || !supabase) return nada();

  // Sal del día (hora de Chile): cambia cada día y no permite volver a la IP.
  const dia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago" }).format(new Date());
  const sal = createHmac("sha256", secreto).update(dia).digest("hex");
  const ip = ipVisitante(pedido.headers);
  const hash = createHash("sha256").update(`${ip}|${navegador}|${sal}`).digest("hex");

  await supabase.rpc("registrar_clic", {
    p_hash: hash,
    p_tipo: datos.tipo,
    p_producto_id: datos.tipo === "producto" ? (datos.productoId ?? null) : null,
    p_variante_id: datos.tipo === "producto" ? (datos.varianteId ?? null) : null,
    p_opcion: datos.tipo === "producto" ? (datos.opcion ?? null) : null,
  });
  return nada();
}
