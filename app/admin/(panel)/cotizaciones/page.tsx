import { MessageCircleIcon } from "lucide-react";
import { Mensaje } from "@/components/admin/Campo";
import { EncabezadoPagina, Panel } from "@/components/admin/Estructura";
import { requireAdmin } from "@/lib/auth";
import { SelectorMes } from "./SelectorMes";

/**
 * Cotizaciones por WhatsApp (RF-24, docs/05 §2.8): cuántos clics de
 * cotización tuvo cada producto en el mes elegido.
 */
export const instant = false;

type Clic = { tipo: "producto" | "asesoria" | "general"; opcion: "solo" | "instalado" | null; producto_id: number | null; productos: { nombre: string } | null };

const ZONA = "America/Santiago";

/** "2026-12" del mes actual en Chile. */
function mesActual() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONA, year: "numeric", month: "2-digit" }).format(new Date()).slice(0, 7);
}

/** Instante UTC en que empieza el día 1 de ese mes en Chile (considera horario de verano). */
function inicioMes(anio: number, mes: number) {
  const aproximado = new Date(Date.UTC(anio, mes - 1, 1, 12));
  const horaChile = Number(new Intl.DateTimeFormat("en-US", { timeZone: ZONA, hour: "numeric", hourCycle: "h23" }).format(aproximado));
  const desfase = 12 - horaChile; // horas que Chile está detrás de UTC (3 o 4)
  return new Date(Date.UTC(anio, mes - 1, 1, desfase));
}

/** Los últimos 12 meses, para el selector. */
function ultimosMeses() {
  const [a, m] = mesActual().split("-").map(Number);
  return Array.from({ length: 12 }, (_, i) => {
    const fecha = new Date(Date.UTC(a, m - 1 - i, 1));
    const valor = `${fecha.getUTCFullYear()}-${String(fecha.getUTCMonth() + 1).padStart(2, "0")}`;
    const nombre = new Intl.DateTimeFormat("es-CL", { month: "long", year: "numeric", timeZone: "UTC" }).format(fecha);
    return { valor, nombre: nombre.charAt(0).toUpperCase() + nombre.slice(1) };
  });
}

export default async function CotizacionesPanel({ searchParams }: PageProps<"/admin/cotizaciones">) {
  const { supabase } = await requireAdmin();
  const { mes: pedido } = await searchParams;
  const meses = ultimosMeses();
  const mes = typeof pedido === "string" && meses.some((m) => m.valor === pedido) ? pedido : meses[0].valor;
  const [anio, numero] = mes.split("-").map(Number);
  const desde = inicioMes(anio, numero);
  const hasta = numero === 12 ? inicioMes(anio + 1, 1) : inicioMes(anio, numero + 1);

  const { data, error } = await supabase
    .from("clics")
    .select("tipo, opcion, producto_id, productos (nombre)")
    .gte("creado_en", desde.toISOString())
    .lt("creado_en", hasta.toISOString())
    .returns<Clic[]>();

  const clics = data ?? [];
  const porProducto = new Map<string, { nombre: string; total: number; instalado: number; solo: number }>();
  let asesoria = 0;
  let general = 0;
  for (const c of clics) {
    if (c.tipo === "asesoria") asesoria++;
    else if (c.tipo === "general") general++;
    else {
      const clave = String(c.producto_id ?? "borrado");
      const fila = porProducto.get(clave) ?? { nombre: c.productos?.nombre ?? "Producto borrado", total: 0, instalado: 0, solo: 0 };
      fila.total++;
      if (c.opcion === "instalado") fila.instalado++;
      if (c.opcion === "solo") fila.solo++;
      porProducto.set(clave, fila);
    }
  }
  const filas = [...porProducto.values()].sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre, "es"));
  const maximo = Math.max(1, ...filas.map((f) => f.total));
  const nombreMes = meses.find((m) => m.valor === mes)!.nombre;
  const veces = (n: number) => `${n.toLocaleString("es-CL")} ${n === 1 ? "cotización" : "cotizaciones"}`;

  return (
    <>
      <EncabezadoPagina
        titulo="Cotizaciones"
        descripcion="Cuántas veces tocaron un botón de WhatsApp en su página. Cuenta los toques, no las conversaciones."
        acciones={<SelectorMes meses={meses} actual={mes} />}
      />

      {error ? (
        <Mensaje tipo="error">No pudimos cargar las cotizaciones. Revise su conexión y recargue la página.</Mensaje>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Panel titulo={`Por producto · ${nombreMes}`}>
            {filas.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-8 text-center">
                <MessageCircleIcon aria-hidden="true" className="size-12 text-primary" />
                <p className="text-xl font-bold">Sin cotizaciones de productos este mes</p>
                <p className="max-w-[45ch] text-muted-foreground">
                  Cuando alguien toque «Cotizar» en un producto, aparecerá aquí.
                </p>
              </div>
            ) : (
              <ol className="flex flex-col divide-y divide-border">
                {filas.map((f) => (
                  <li key={f.nombre} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-bold">{f.nombre}</span>
                      <span className="precio text-xl">{veces(f.total)}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-panel" aria-hidden="true">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(f.total / maximo) * 100}%` }} />
                    </div>
                    <p className="text-muted-foreground">
                      {f.instalado} instalado · {f.solo} solo el producto
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </Panel>

          <Panel titulo="Otras consultas">
            <dl className="flex flex-col divide-y divide-border">
              <div className="flex flex-col gap-1 pb-4">
                <dt>«No sé cuál necesito»</dt>
                <dd className="precio text-h2">{asesoria.toLocaleString("es-CL")}</dd>
              </div>
              <div className="flex flex-col gap-1 pt-4">
                <dt>Consultas generales</dt>
                <dd className="precio text-h2">{general.toLocaleString("es-CL")}</dd>
              </div>
            </dl>
            <p className="mt-4 text-muted-foreground">
              Total del mes: <span className="font-bold text-texto">{veces(clics.length)}</span>.
            </p>
          </Panel>
        </div>
      )}
    </>
  );
}
