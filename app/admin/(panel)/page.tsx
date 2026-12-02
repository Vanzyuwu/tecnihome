import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { Mensaje } from "@/components/admin/Campo";
import { EncabezadoPagina, Panel } from "@/components/admin/Estructura";
import { SECCIONES_PANEL } from "@/components/admin/secciones";
import { requireAdmin } from "@/lib/auth";

/** Inicio del panel (docs/05 §2.3): un resumen corto y el acceso a cada sección. */
export const instant = false;

export default async function InicioPanel({ searchParams }: PageProps<"/admin">) {
  const { supabase } = await requireAdmin();
  const { aviso } = await searchParams;

  const inicioMes = new Date();
  inicioMes.setDate(1);
  inicioMes.setHours(0, 0, 0, 0);

  const [productos, cotizaciones] = await Promise.all([
    supabase.from("productos").select("id", { count: "exact", head: true }).eq("activo", true),
    supabase.from("clics").select("id", { count: "exact", head: true }).gte("creado_en", inicioMes.toISOString()),
  ]);
  const cifra = (n: number | null) => (typeof n === "number" ? n.toLocaleString("es-CL") : "—");

  return (
    <>
      <EncabezadoPagina titulo="Hola, bienvenido a su panel" descripcion="Desde aquí cambia lo que se ve en su página." />
      {aviso === "contrasena" && (
        <div className="mb-6">
          <Mensaje tipo="exito">Contraseña guardada. Desde ahora use la nueva para entrar.</Mensaje>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Panel titulo="¿Qué quiere hacer hoy?">
          <ul className="-mx-2 flex flex-col divide-y divide-border">
            {SECCIONES_PANEL.map(({ href, texto, detalle, Icono }) => (
              <li key={href}>
                <Link href={href} className="group flex min-h-16 items-center gap-4 rounded-boton px-2 py-3 hover:bg-panel">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-boton bg-primary/10 text-primary">
                    <Icono aria-hidden="true" className="size-6" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-bold">{texto}</span>
                    <span className="text-muted-foreground">{detalle}</span>
                  </span>
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="size-6 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel titulo="Su página hoy">
          <dl className="flex flex-col divide-y divide-border">
            <div className="flex items-baseline justify-between gap-4 pb-4">
              <dt>Productos a la venta</dt>
              <dd className="precio text-h2 text-texto">{cifra(productos.count)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-4">
              <dt>Cotizaciones este mes</dt>
              <dd className="precio text-h2 text-texto">{cifra(cotizaciones.count)}</dd>
            </div>
          </dl>
        </Panel>
      </div>
    </>
  );
}
