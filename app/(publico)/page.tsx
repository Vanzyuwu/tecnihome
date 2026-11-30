import type { ReactNode } from "react";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";
import { MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Página de inicio (RF-01): quién es, qué vende, cómo funciona en 3 pasos,
 * productos destacados, reseñas (ocultas mientras no haya) y WhatsApp.
 * Por ahora usa datos de ejemplo; el martes los productos vienen de Supabase.
 */

const CONFIANZA = [
  "10 años de experiencia",
  "Garantía de 6 meses",
  "Instalación en toda la Región Metropolitana",
];

const PASOS = [
  {
    titulo: "Elige tu producto",
    texto: "Mira los productos y sus precios. Si no sabes cuál necesitas, pregúntanos.",
  },
  {
    titulo: "Escríbenos por WhatsApp",
    texto: "Con un toque se abre WhatsApp con tu consulta ya escrita. Te respondemos y acordamos el pago.",
  },
  {
    titulo: "Lo instalamos o te lo enviamos",
    texto: "En la Región Metropolitana lo instalamos en tu casa. A regiones lo enviamos con su manual.",
  },
];

// RF-30: la sección de reseñas solo aparece cuando haya reseñas cargadas.
const RESENAS: { nombre: string; comuna: string; texto: string }[] = [];

export default function Inicio() {
  const destacados = PRODUCTOS_EJEMPLO.filter((p) => p.destacado);

  return (
    <>
      {/* Quién es y qué vende */}
      <section className="bg-seccion">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:py-20">
          <h1 className="max-w-3xl text-h1 font-bold leading-tight text-titulo">
            Barras de seguridad para que el baño deje de ser un riesgo
          </h1>
          <p className="max-w-2xl text-lg">
            Vendemos e instalamos accesorios para personas mayores o con
            movilidad reducida: barras para el baño, barras para la tina y
            rebaje de tina. Así es más fácil entrar, sentarse y afirmarse.
          </p>

          <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
            {CONFIANZA.map((item) => (
              <li
                key={item}
                className="flex w-fit items-center gap-2 rounded-lg bg-etiqueta px-3 py-1 font-bold"
              >
                <IconoCheck />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#productos"
              className="inline-flex min-h-14 items-center justify-center rounded-xl bg-titulo px-6 text-lg font-bold text-white hover:opacity-90"
            >
              Ver productos y precios
            </a>
            <BotonWhatsApp
              texto="No sé cuál necesito"
              mensaje={MENSAJE_ASESORIA}
              estilo="secundario"
            />
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="scroll-mt-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14">
          <h2 className="text-h2 font-bold leading-tight text-titulo">Cómo funciona</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {PASOS.map((paso, i) => (
              <li key={paso.titulo} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-14 shrink-0 items-center justify-center rounded-full bg-etiqueta text-2xl font-bold"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {paso.titulo}
                  </h3>
                  <p>{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Productos destacados */}
      <section id="productos" className="scroll-mt-4 bg-seccion">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14">
          <div className="flex flex-col gap-2">
            <h2 className="text-h2 font-bold leading-tight text-titulo">Nuestros productos</h2>
            <p>Todos los precios incluyen IVA.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destacados.map((producto) => (
              <TarjetaProducto key={producto.slug} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* Envíos, instalación y pagos (resumen; la página completa es RF-10) */}
      <section id="envios" className="scroll-mt-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14">
          <h2 className="text-h2 font-bold leading-tight text-titulo">
            Envíos, instalación y pagos
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <InfoCaja titulo="Región Metropolitana">
              Vamos a tu casa y lo instalamos. Plazo de hasta 10 días hábiles.
            </InfoCaja>
            <InfoCaja titulo="Regiones">
              Lo enviamos a tu domicilio por Starken (unas 48 horas), con un
              manual de instalación. El envío lo cobra Starken.
            </InfoCaja>
            <InfoCaja titulo="Pagos">
              Transferencia, efectivo o link de pago con tarjeta. Se paga antes
              del envío o la instalación. Entregamos boleta o factura.
            </InfoCaja>
          </div>
        </div>
      </section>

      {/* Reseñas (RF-30): oculta mientras no haya */}
      {RESENAS.length > 0 && (
        <section className="bg-seccion">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14">
            <h2 className="text-h2 font-bold leading-tight text-titulo">
              Lo que dicen nuestros clientes
            </h2>
            <ul className="grid gap-6 md:grid-cols-3">
              {RESENAS.map((r) => (
                <li key={r.nombre + r.comuna} className="rounded-2xl bg-fondo p-6">
                  <p>“{r.texto}”</p>
                  <p className="mt-3 font-bold">
                    {r.nombre}, {r.comuna}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Cierre con WhatsApp */}
      <section className="border-t-2 border-texto/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-14">
          <h2 className="text-h2 font-bold leading-tight text-titulo">
            ¿Tienes dudas? Conversemos
          </h2>
          <p className="max-w-2xl">
            Te responde directamente el técnico, de lunes a viernes de 9:00 a
            19:00. Cuéntanos qué necesitas y te ayudamos a elegir.
          </p>
          <BotonWhatsApp />
        </div>
      </section>
    </>
  );
}

function InfoCaja({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border-2 border-texto/10 p-6">
      <h3 className="text-xl font-bold text-titulo">{titulo}</h3>
      <p>{children}</p>
    </div>
  );
}

function IconoCheck() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      className="shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
