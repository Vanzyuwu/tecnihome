import { CheckIcon, HouseIcon, PackageIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { TituloSeccion } from "@/components/TituloSeccion";
import { BotonWhatsApp, IconoWhatsApp } from "@/components/BotonWhatsApp";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FOTO_PORTADA, PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";
import { LINK_LLAMAR, linkConMensaje, MENSAJE_ASESORIA } from "@/lib/whatsapp";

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
      {/*
        Portada a todo el ancho: foto grande y texto blanco encima.
        Contraste: en celular la foto va bajo un velo azul noche al 80 %; en
        computador la foto ocupa el lado derecho y se funde hacia el azul
        noche donde está el texto. El texto blanco queda siempre sobre 4,5:1.
      */}
      <section className="relative isolate overflow-hidden bg-texto text-white">
        <div className="absolute inset-0 -z-10 lg:left-[36%]">
          <Image
            src={FOTO_PORTADA.src}
            alt={FOTO_PORTADA.alt}
            fill
            preload
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-texto/80 lg:bg-transparent lg:-left-px lg:bg-gradient-to-r lg:from-texto lg:from-5% lg:via-texto/35 lg:via-45% lg:to-transparent" />
        </div>

        <div className="contenedor flex min-h-[34rem] flex-col justify-center py-14 lg:min-h-[38rem] lg:py-24">
          <div className="flex max-w-[34rem] flex-col items-start gap-6">
            <h1 className="titulo-portada text-white!">Barras de seguridad para el baño, instaladas en su casa</h1>
            <p className="text-xl">
              Para bañarse y usar el WC sin miedo a caerse. Instalamos en toda
              la Región Metropolitana y enviamos a todo Chile.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <BotonWhatsApp id="cta-portada" texto="Cotizar por WhatsApp" />
              <Button asChild variant="claro" size="lg">
                <a href={LINK_LLAMAR}>
                  <PhoneIcon aria-hidden="true" />
                  Llamar
                </a>
              </Button>
            </div>
            <ul className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap">
              {CONFIANZA.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckIcon aria-hidden="true" className="size-6 text-etiqueta" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Situación y producto, en un solo paso */}
      <section id="productos" aria-labelledby="titulo-productos" className="scroll-mt-4 bg-secondary">
        <div className="contenedor flex flex-col gap-10 py-14 lg:py-20">
          <TituloSeccion id="titulo-productos" bajada="Elija la situación que más se parezca a la suya. Todos los precios incluyen IVA.">
            ¿Qué le cuesta más en el baño?
          </TituloSeccion>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {productos.map((producto) => (
              <TarjetaProducto key={producto.slug} producto={producto} />
            ))}
          </div>

          <a
            href={linkConMensaje(MENSAJE_ASESORIA)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[4.5rem] items-center justify-between gap-4 rounded-tarjeta border-2 border-dashed border-input bg-background px-5 py-4 transition-[border-color,transform] duration-150 hover:border-whatsapp active:scale-[0.99]"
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
        <div className="contenedor flex flex-col gap-10 py-14 lg:py-20">
          <TituloSeccion id="titulo-pasos">Cómo funciona</TituloSeccion>
          {/* Una línea fina une los pasos (vertical en celular, horizontal en computador). */}
          <ol className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {PASOS.map((paso, i) => (
              <li key={paso.titulo} className="relative flex gap-4 lg:flex-col">
                {i < PASOS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-11 -bottom-8 left-[21px] w-0.5 bg-primary/30 lg:top-[21px] lg:right-[-2.5rem] lg:bottom-auto lg:left-11 lg:h-0.5 lg:w-auto"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="precio relative flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background text-xl text-primary"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1 pt-1.5 lg:pt-0">
                  <h3 className="titulo-3">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {paso.titulo}
                  </h3>
                  <p className="max-w-[22rem]">{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dónde atendemos */}
      <section id="cobertura" aria-labelledby="titulo-cobertura" className="scroll-mt-4 bg-secondary">
        <div className="contenedor flex flex-col gap-10 py-14 lg:py-20">
          <TituloSeccion id="titulo-cobertura">¿Dónde atendemos?</TituloSeccion>
          <div className="grid gap-4 md:grid-cols-2">
            <BloqueCobertura icono={<HouseIcon aria-hidden="true" className="size-7" />} titulo="Región Metropolitana">
              Vamos a su casa y lo dejamos instalado, en hasta 10 días hábiles.
            </BloqueCobertura>
            <BloqueCobertura icono={<PackageIcon aria-hidden="true" className="size-7" />} titulo="Regiones">
              Se lo enviamos a su domicilio por Starken (unas 48 horas), con un
              manual de instalación. El envío lo cobra Starken según su ciudad.
            </BloqueCobertura>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes (las 3 más importantes) */}
      <section id="preguntas" aria-labelledby="titulo-preguntas" className="scroll-mt-4">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <TituloSeccion id="titulo-preguntas">Preguntas frecuentes</TituloSeccion>
          <Accordion type="single" collapsible className="max-w-[48rem]">
            {PREGUNTAS.map((p) => (
              <AccordionItem key={p.pregunta} value={p.pregunta}>
                <AccordionTrigger>{p.pregunta}</AccordionTrigger>
                <AccordionContent>
                  <p>{p.respuesta}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Cierre */}
      <section className="pb-14 lg:pb-20">
        <div className="contenedor">
          <div className="flex flex-col items-start gap-6 rounded-imagen bg-texto px-6 py-10 text-white lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex max-w-[36rem] flex-col gap-3">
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
    <Card className="flex-row gap-4 border-transparent p-6">
      <span className="text-primary">{icono}</span>
      <div className="flex flex-col gap-1">
        <h3 className="titulo-3">{titulo}</h3>
        <p>{children}</p>
      </div>
    </Card>
  );
}
