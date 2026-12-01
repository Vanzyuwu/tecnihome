import { BarraContacto } from "@/components/BarraContacto";
import { Encabezado } from "@/components/Encabezado";
import { PiePagina } from "@/components/PiePagina";
import { Proveedores } from "@/components/Proveedores";

/** Marco común de las páginas públicas: encabezado, pie y barra de contacto fija. */
export default function LayoutPublico({ children }: LayoutProps<"/">) {
  return (
    <Proveedores>
      {/* pb-24: espacio para que la barra fija no tape el final (en computador grande no hay barra) */}
      <div className="flex min-h-dvh flex-col pb-24 xl:pb-0">
        <Encabezado />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <PiePagina />
        <BarraContacto />
      </div>
    </Proveedores>
  );
}
