import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MENSAJE_ASESORIA } from "@/lib/whatsapp";
import { BotonWhatsApp } from "./BotonWhatsApp";

/** Página "no encontrada", en español y con salidas claras. */
export function NoEncontrada() {
  return (
    <div className="contenedor flex flex-col items-start gap-6 py-16 lg:py-24">
      <h1 className="titulo-hero">No encontramos esa página</h1>
      <p className="max-w-[36rem] text-xl text-muted-foreground">
        Puede que el producto ya no esté a la venta o que el link esté mal escrito.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button asChild size="lg">
          <Link href="/productos">Ver productos</Link>
        </Button>
        <BotonWhatsApp texto="Pedir ayuda" mensaje={MENSAJE_ASESORIA} />
      </div>
    </div>
  );
}
