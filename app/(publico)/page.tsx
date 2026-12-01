import type { ReactNode } from "react";
import { BotonWhatsApp, IconoWhatsApp } from "@/components/BotonWhatsApp";
import { IconoCaja, IconoCasa, IconoCheck, IconoMas } from "@/components/Iconos";
import { IlustracionPortada } from "@/components/Ilustraciones";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";
import { linkConMensaje, MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Inicio (RF-01), según docs/04_propuesta_ux.md.
 * Ocultas hasta tener datos reales (no se publica nada inventado):
 *  - "¿Por qué instalada y no comprarla en la ferretería?"
 *  - "Quién va a su casa" (falta foto y nombre del técnico)
 *  - Reseñas (RF-30)
 */

const CONFIANZA = ["10 años instalando", "Garantía de 6 meses", "Precios con IVA incluido"];

const PASOS = [
  {
    titulo: "Escríbanos o llámenos",
    texto: "Cuéntenos qué necesita. Si puede, mándenos una foto del baño.",
  },
  {
    titulo: "Le confirmamos el precio y el día",
    texto: "Usted paga por transferencia, en efectivo o con link de pago con tarjeta, antes de la instalación o el envío.",
  },
  {
    titulo: "Lo instalamos o se lo enviamos",
    texto: "En la Región Metropolitana vamos a su casa en hasta 10 días hábiles. A regiones se lo enviamos por Starken, con su manual.",
  },
];

const PREGUNTAS = [
  {
    pregunta: "¿Cuánto se demoran en instalar?",
    respuesta: "En la Región Metropolitana lo instalamos en un plazo de hasta 10 días hábiles.",
  },
  {
    // TODO(dueño): confirmar esta respuesta sobre tipos de muro.
    pregunta: "¿En qué muros se pueden instalar?",
    respuesta:
      "Se instalan en muros de hormigón o ladrillo. En tabique se necesita un refuerzo interior; nuestro técnico revisa su muro antes de instalar.",
  },
  {
    // TODO(dueño): confirmar la redacción de la visita técnica.
    pregunta: "¿Qué cubre la garantía?",
    respuesta:
      "La garantía dura 6 meses y cubre el producto y la instalación. Si algo falla después de ese plazo, la visita técnica cuesta $60.000.",
  },
];

export default function Inicio() {
  const productos = PRODUCTOS_EJEMPLO.filter((p) => p.destacado);

  return (
    <>
      {/* Portada: qué es, dónde, y la acción principal */}
      <section>
        <div className="contenedor grid items-center gap-8 pt-8 pb-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div className="flex flex-col items-start gap-6">
            <h1 className="titulo-portada">Barras de seguridad para el baño, instaladas en su casa</h1>
            <p className="max-w-[34rem] text-xl">
              Para bañarse y usar el WC sin miedo a caerse. Instalamos en toda
              la Región Metropolitana y enviamos a todo Chile.
            </p>
            <BotonWhatsApp id="cta-portada" texto="Cotizar por WhatsApp" className="w-full sm:w-auto" />
            <ul className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap">
              {CONFIANZA.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <IconoCheck className="text-titulo" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-neutro">
            <IlustracionPortada />
          </div>
        </div>
      </section>

      {/* Situación y producto, en un solo paso */}
      <section id="productos" aria-labelledby="titulo-productos" className="scroll-mt-4 bg-seccion">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <div className="flex max-w-[40rem] flex-col gap-2">
            <h2 id="titulo-productos" className="titulo-2">¿Qué le cuesta más en el baño?</h2>
            <p>Elija la situación que más se parezca a la suya. Todos los precios incluyen IVA.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productos.map((producto) => (
              <TarjetaProducto key={producto.slug} producto={producto} />
            ))}
          </div>

          <a
            href={linkConMensaje(MENSAJE_ASESORIA)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[4.5rem] items-center justify-between gap-4 rounded-[20px] border-2 border-dashed border-texto/25 bg-fondo px-5 py-4 hover:border-whatsapp"
          >
            <span className="flex flex-col">
              <span className="titulo-3">No estoy seguro</span>
              <span>Le orientamos por WhatsApp, sin compromiso.</span>
            </span>
            <span className="text-whatsapp">
              <IconoWhatsApp tamano={32} />
            </span>
            <span className="sr-only">(se abre WhatsApp)</span>
          </a>
        </div>
      </section>

      {/* Cómo funciona: es una secuencia real, por eso va numerada */}
      <section aria-labelledby="titulo-pasos">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <h2 id="titulo-pasos" className="titulo-2">Cómo funciona</h2>
          <ol className="grid gap-8 lg:grid-cols-3">
            {PASOS.map((paso, i) => (
              <li key={paso.titulo} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="precio flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-titulo text-xl text-titulo"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1 pt-1.5">
                  <h3 className="titulo-3">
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

      {/* Dónde atendemos */}
      <section id="cobertura" aria-labelledby="titulo-cobertura" className="scroll-mt-4 bg-seccion">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <h2 id="titulo-cobertura" className="titulo-2">¿Dónde atendemos?</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <BloqueCobertura icono={<IconoCasa tamano={28} />} titulo="Región Metropolitana">
              Vamos a su casa y lo dejamos instalado, en hasta 10 días hábiles.
            </BloqueCobertura>
            <BloqueCobertura icono={<IconoCaja tamano={28} />} titulo="Regiones">
              Se lo enviamos a su domicilio por Starken (unas 48 horas), con un
              manual de instalación. El envío lo cobra Starken según su ciudad.
            </BloqueCobertura>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes (las 3 más importantes) */}
      <section id="preguntas" aria-labelledby="titulo-preguntas" className="scroll-mt-4">
        <div className="contenedor flex flex-col gap-6 py-14 lg:py-20">
          <h2 id="titulo-preguntas" className="titulo-2">Preguntas frecuentes</h2>
          <div className="flex max-w-[48rem] flex-col gap-3">
            {PREGUNTAS.map((p) => (
              <details key={p.pregunta} className="group rounded-[20px] border border-texto/15">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-xl [&::-webkit-details-marker]:hidden">
                  {p.pregunta}
                  <span className="flex shrink-0 items-center gap-1 text-titulo">
                    <IconoMas className="transition-transform duration-150 group-open:rotate-45" />
                    <span className="hidden group-open:hidden sm:inline">Ver respuesta</span>
                    <span className="hidden sm:group-open:inline">Cerrar</span>
                  </span>
                </summary>
                <p className="px-5 pb-5">{p.respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="pb-14 lg:pb-20">
        <div className="contenedor">
          <div className="flex flex-col items-start gap-5 rounded-3xl bg-texto px-6 py-10 text-white lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex max-w-[36rem] flex-col gap-2">
              <h2 className="titulo-2 text-white!">¿No sabe cuál necesita?</h2>
              <p>
                Cuéntenos quién va a usar el baño y qué le cuesta. Le recomendamos
                lo justo, sin compromiso.
              </p>
            </div>
            <BotonWhatsApp texto="Pedir orientación" mensaje={MENSAJE_ASESORIA} />
          </div>
        </div>
      </section>
    </>
  );
}

function BloqueCobertura({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-[20px] bg-fondo p-6">
      <span className="text-titulo">{icono}</span>
      <div className="flex flex-col gap-1">
        <h3 className="titulo-3">{titulo}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}
