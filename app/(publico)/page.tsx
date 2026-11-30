import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Página de inicio PROVISORIA: sirve para probar el diseño (tipografía,
 * colores del tema y botón de WhatsApp) y el deploy en Vercel.
 * La página de inicio real (RF-01) se construye el martes.
 */
export default function Inicio() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-12">
      <header className="flex flex-col gap-4">
        <span className="w-fit rounded-lg bg-etiqueta px-3 py-1 font-bold">
          Página en construcción
        </span>
        <h1 className="text-h1 font-bold leading-tight text-titulo">
          Tecnihome ayudando con sentido
        </h1>
        <p>
          Barras de seguridad y accesorios para personas con movilidad
          reducida. Instalamos en toda la Región Metropolitana y enviamos a
          regiones con manual de instalación.
        </p>
      </header>

      <section className="flex flex-col gap-4 rounded-2xl bg-seccion p-6">
        <h2 className="text-h2 font-bold leading-tight text-titulo">
          ¿Quieres cotizar?
        </h2>
        <p>Escríbenos por WhatsApp de lunes a viernes, de 9:00 a 19:00.</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <BotonWhatsApp />
          <BotonWhatsApp texto="No sé cuál necesito" mensaje={MENSAJE_ASESORIA} />
        </div>
      </section>
    </main>
  );
}
