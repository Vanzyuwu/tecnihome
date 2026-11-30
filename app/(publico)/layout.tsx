import { BotonFlotante } from "@/components/BotonFlotante";
import { Encabezado } from "@/components/Encabezado";
import { PiePagina } from "@/components/PiePagina";

/** Marco común de las páginas públicas: encabezado, pie y WhatsApp flotante. */
export default function LayoutPublico({ children }: LayoutProps<"/">) {
  return (
    <>
      <Encabezado />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <PiePagina />
      <BotonFlotante />
    </>
  );
}
