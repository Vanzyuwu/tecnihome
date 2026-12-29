import { BarraContacto } from "@/components/BarraContacto";
import { Encabezado } from "@/components/Encabezado";
import { PiePagina } from "@/components/PiePagina";
import { Proveedores } from "@/components/Proveedores";
import { RegistroClics } from "@/components/RegistroClics";
import { obtenerApariencia, obtenerHorario, obtenerTextos } from "@/lib/contenido";
import { textoHorario } from "@/lib/horario";

/** Marco común de las páginas públicas: encabezado, pie y barra de contacto fija. */
export default async function LayoutPublico({ children }: LayoutProps<"/">) {
  // Textos y horario que edita el dueño (en caché hasta que guarde un cambio).
  const [textos, horario, { tema }] = await Promise.all([obtenerTextos(), obtenerHorario(), obtenerApariencia()]);
  const horarioTexto = textoHorario(horario);
  const respuesta = textos["atencion.respuesta"];

  return (
    <Proveedores>
      {/* pb-24: espacio para que la barra fija no tape el final (en computador grande no hay barra) */}
      <div data-tema={tema} className="flex min-h-dvh flex-col bg-background pb-[calc(6rem+var(--insignia))] xl:pb-0">
        <Encabezado />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <PiePagina respuesta={respuesta} horario={horarioTexto} garantia={textos["garantia.duracion"]} />
        <BarraContacto respuesta={respuesta} horario={horarioTexto} />
        <RegistroClics />
      </div>
    </Proveedores>
  );
}
