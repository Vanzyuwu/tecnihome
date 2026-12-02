import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { Mensaje } from "@/components/admin/Campo";
import { SECCIONES_PANEL } from "@/components/admin/secciones";
import { requireAdmin } from "@/lib/auth";

/** Inicio del panel (docs/05 §2.3): resumen y accesos grandes a cada sección. */
/** Privado y por sesión: se arma en cada visita, sin validar navegación instantánea. */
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

  const cifra = (n: number | null) => (typeof n === "number" ? n : "—");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="titulo-1">Hola, bienvenido a su panel</h1>
      {aviso === "contrasena" && <Mensaje tipo="exito">Contraseña guardada. Desde ahora use la nueva para entrar.</Mensaje>}

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-tarjeta border border-border bg-background p-5">
          <p className="precio text-h2 text-primary">{cifra(productos.count)}</p>
          <p>productos a la venta</p>
        </div>
        <div className="rounded-tarjeta border border-border bg-background p-5">
          <p className="precio text-h2 text-primary">{cifra(cotizaciones.count)}</p>
          <p>cotizaciones este mes</p>
        </div>
      </div>

      <section aria-labelledby="titulo-secciones" className="flex flex-col gap-3">
        <h2 id="titulo-secciones" className="titulo-3">
          ¿Qué quiere hacer hoy?
        </h2>
        <ul className="flex flex-col gap-3">
          {SECCIONES_PANEL.map(({ href, texto, detalle, Icono }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex min-h-20 items-center gap-4 rounded-tarjeta border-2 border-border bg-background px-5 py-4 hover:border-primary active:scale-[0.99]"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-boton bg-primary text-white">
                  <Icono aria-hidden="true" className="size-7" />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-xl font-bold">{texto}</span>
                  <span>{detalle}</span>
                </span>
                <ChevronRightIcon aria-hidden="true" className="size-6 shrink-0 text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
