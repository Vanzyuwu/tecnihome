import { ClockIcon, HouseIcon, ShieldCheckIcon, TruckIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Franja de confianza (DESIGN.md): 4 datos con ícono, justo después de la
 * portada. Solo hechos confirmados por el dueño (docs/01 §1); la garantía y
 * el horario vienen del panel.
 */
export function FranjaConfianza({ garantia, horario }: { garantia: string; horario: string }) {
  const items: { icono: ReactNode; titulo: string; texto: string }[] = [
    { icono: <HouseIcon aria-hidden="true" className="size-7" />, titulo: "Instalación en su casa", texto: "Toda la Región Metropolitana, en hasta 10 días hábiles" },
    { icono: <TruckIcon aria-hidden="true" className="size-7" />, titulo: "Envíos a todo Chile", texto: "Por Starken, con manual de instalación" },
    { icono: <ShieldCheckIcon aria-hidden="true" className="size-7" />, titulo: `Garantía de ${garantia}`, texto: "Para el producto y la instalación" },
    { icono: <ClockIcon aria-hidden="true" className="size-7" />, titulo: "Atención directa", texto: horario },
  ];
  return (
    <section aria-label="Por qué elegirnos" className="border-y border-border bg-secondary">
      <ul className="contenedor grid gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <li key={i.titulo} className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-boton bg-background text-primary sombra-tarjeta">{i.icono}</span>
            <span className="flex flex-col">
              <span className="font-bold">{i.titulo}</span>
              <span className="text-muted-foreground">{i.texto}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
