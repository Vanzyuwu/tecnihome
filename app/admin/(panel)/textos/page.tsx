import { ChevronRightIcon, ClockIcon, MessageCircleQuestionIcon, TypeIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { EncabezadoPagina, Panel } from "@/components/admin/Estructura";
import { Badge } from "@/components/ui/badge";
import { requireAdmin } from "@/lib/auth";
import { HORARIO_POR_DEFECTO, textoHorario } from "@/lib/horario";
import { SECCIONES_TEXTOS } from "@/lib/textos";

/** Textos de la página (docs/05 §2.6): lista de lo que se puede cambiar, por página. */
export const instant = false;

export default async function TextosPanel() {
  const { supabase } = await requireAdmin();
  const [{ data: cambiados }, { count: preguntas }, { data: config }] = await Promise.all([
    supabase.from("textos").select("clave"),
    supabase.from("preguntas_frecuentes").select("id", { count: "exact", head: true }),
    supabase.from("configuracion").select("dias_atencion, hora_inicio, hora_termino").eq("id", 1).maybeSingle(),
  ]);
  const claves = new Set((cambiados ?? []).map((t) => t.clave));
  const horario = config
    ? textoHorario({ dias: config.dias_atencion, inicio: config.hora_inicio, termino: config.hora_termino })
    : textoHorario(HORARIO_POR_DEFECTO);

  const paginas = [...new Set(SECCIONES_TEXTOS.map((s) => s.pagina))];

  return (
    <>
      <EncabezadoPagina
        titulo="Textos de la página"
        descripcion="Cambie lo que dice su página. El número de WhatsApp no se puede cambiar aquí."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {paginas.map((pagina) => (
          <Panel key={pagina} titulo={pagina}>
            <ul className="-mx-2 flex flex-col divide-y divide-border">
              {SECCIONES_TEXTOS.filter((s) => s.pagina === pagina).map((s) => {
                const n = s.textos.filter((d) => claves.has(d.clave)).length;
                return (
                  <Fila
                    key={s.id}
                    href={`/admin/textos/${s.id}`}
                    icono={<TypeIcon aria-hidden="true" className="size-6" />}
                    titulo={s.titulo}
                    detalle={s.detalle}
                    extra={n > 0 ? `${n} ${n === 1 ? "texto cambiado" : "textos cambiados"}` : undefined}
                  />
                );
              })}
              {pagina === "Inicio" && (
                <Fila
                  href="/admin/textos/preguntas"
                  icono={<MessageCircleQuestionIcon aria-hidden="true" className="size-6" />}
                  titulo={`Preguntas frecuentes (${preguntas ?? 0})`}
                  detalle="Agregar, ordenar, ocultar o borrar preguntas"
                />
              )}
              {pagina === "Todas las páginas" && (
                <Fila
                  href="/admin/textos/horario"
                  icono={<ClockIcon aria-hidden="true" className="size-6" />}
                  titulo="Horario de atención"
                  detalle={horario}
                />
              )}
            </ul>
          </Panel>
        ))}
      </div>
    </>
  );
}

function Fila({ href, icono, titulo, detalle, extra }: { href: string; icono: ReactNode; titulo: string; detalle: string; extra?: string }) {
  return (
    <li>
      <Link href={href} className="group flex min-h-16 items-center gap-4 rounded-boton px-2 py-3 hover:bg-panel">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-boton bg-primary/10 text-primary">{icono}</span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-bold">{titulo}</span>
          <span className="text-muted-foreground">{detalle}</span>
          {extra && (
            <Badge variant="outline" className="h-auto w-fit rounded-full px-3 py-0.5 text-base">
              {extra}
            </Badge>
          )}
        </span>
        <ChevronRightIcon aria-hidden="true" className="size-6 shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-0.5" />
      </Link>
    </li>
  );
}
