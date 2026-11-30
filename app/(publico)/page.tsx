import Image from "next/image";
import type { ReactNode } from "react";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { IconoBoleta, IconoCaja, IconoCasa, IconoEscudo, IconoHerramienta, IconoMas } from "@/components/Iconos";
import { SelectorSituacion } from "@/components/SelectorSituacion";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { FOTO_PORTADA, PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";
import { MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Inicio (RF-01), según docs/04_propuesta_ux.md.
 * Ocultas hasta tener datos reales (no se publica nada inventado):
 *  - "¿Por qué instalada y no comprarla en la ferretería?"
 *  - "Quién va a su casa" (falta foto y nombre del técnico)
 *  - Reseñas (RF-30)
 */

const SELLOS = [
  { icono: <IconoHerramienta />, texto: "10 años instalando" },
  { icono: <IconoEscudo />, texto: "Garantía de 6 meses" },
  { icono: <IconoBoleta />, texto: "Precios con IVA incluido" },
];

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
  const destacados = PRODUCTOS_EJEMPLO.filter((p) => p.destacado);

  return (
    <>
      {/* Portada */}
      <section>
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-8 pb-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-16">
          <div className="flex flex-col gap-5">
            <h1 className="text-h1 leading-[1.15] font-bold text-titulo lg:text-portada">
              Barras de seguridad para el baño, instaladas en su casa
            </h1>
            <p className="max-w-[34rem] text-xl">
              Para bañarse y usar el WC sin miedo a caerse. Instalamos en toda
              la Región Metropolitana y enviamos a todo Chile.
            </p>
            <ul className="flex flex-wrap gap-2">
              {SELLOS.map((s) => (
                <li key={s.texto} className="flex items-center gap-2 rounded-xl bg-etiqueta px-3 py-1.5 font-bold">
                  {s.icono}
                  {s.texto}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl lg:aspect-[4/3.4]">
            <Image
              src={FOTO_PORTADA.src}
              alt={FOTO_PORTADA.alt}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* La acción principal del inicio */}
      <section aria-labelledby="titulo-situacion" className="bg-seccion">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 lg:py-20">
          <div className="flex flex-col gap-2">
            <h2 id="titulo-situacion" className="text-h2 leading-tight font-bold text-titulo">
              ¿Qué le cuesta más en el baño?
            </h2>
            <p>Toque la que más se parezca a su caso.</p>
          </div>
          <SelectorSituacion />
        </div>
      </section>

      {/* Productos */}
      <section id="productos" aria-labelledby="titulo-productos" className="scroll-mt-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 lg:py-24">
          <div className="flex flex-col gap-2">
            <h2 id="titulo-productos" className="text-h2 leading-tight font-bold text-titulo">
              Nuestros productos
            </h2>
            <p className="max-w-[40rem]">
              Cada producto tiene dos precios: solo el producto, o instalado por
              nosotros en su casa. Todos incluyen IVA.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destacados.map((producto) => (
              <TarjetaProducto key={producto.slug} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona: es una secuencia real, por eso va numerada */}
      <section aria-labelledby="titulo-pasos" className="border-t border-texto/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 lg:py-24">
          <h2 id="titulo-pasos" className="text-h2 leading-tight font-bold text-titulo">
            Cómo funciona
          </h2>
          <ol className="grid gap-8 lg:grid-cols-3">
            {PASOS.map((paso, i) => (
              <li key={paso.titulo} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-titulo text-xl font-bold text-white"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1 pt-2">
                  <h3 className="text-[1.375rem] leading-snug font-bold">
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
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 lg:py-24">
          <div className="flex flex-col gap-2">
            <h2 id="titulo-cobertura" className="text-h2 leading-tight font-bold text-titulo">
              ¿Dónde atendemos?
            </h2>
            <p>Le respondemos en minutos, de lunes a viernes de 9:00 a 19:00.</p>
          </div>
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
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-14 lg:py-24">
          <h2 id="titulo-preguntas" className="text-h2 leading-tight font-bold text-titulo">
            Preguntas frecuentes
          </h2>
          <div className="flex flex-col gap-3">
            {PREGUNTAS.map((p) => (
              <details key={p.pregunta} className="group rounded-[20px] border border-texto/15">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-xl font-bold [&::-webkit-details-marker]:hidden">
                  {p.pregunta}
                  <span className="flex shrink-0 items-center gap-1 text-lg text-titulo">
                    <IconoMas className="transition-transform duration-150 group-open:rotate-45" />
                    <span className="hidden sm:inline group-open:hidden">Ver respuesta</span>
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
      <section className="px-5 pb-14 lg:pb-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 rounded-3xl bg-texto px-6 py-10 text-white lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="flex max-w-[36rem] flex-col gap-2">
            <h2 className="text-h2 leading-tight font-bold">¿No sabe cuál necesita?</h2>
            <p>
              Cuéntenos quién va a usar el baño y qué le cuesta. Le recomendamos
              lo justo, sin compromiso.
            </p>
          </div>
          <BotonWhatsApp texto="Pedir orientación" mensaje={MENSAJE_ASESORIA} />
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
        <h3 className="text-[1.375rem] leading-snug font-bold">{titulo}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}
