import { CheckIcon, HouseIcon, PackageIcon, PhoneIcon, QuoteIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { TituloSeccion } from "@/components/TituloSeccion";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { FilaProductos } from "@/components/FilaProductos";
import { Orientador } from "@/components/Orientador";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { obtenerApariencia, obtenerPreguntas, obtenerResenas, obtenerTextos } from "@/lib/contenido";
import { obtenerProductos } from "@/lib/productos";
import { ENLACES_PREGUNTA } from "@/lib/textos";
import { LINK_LLAMAR, MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Inicio (RF-01), según docs/04_propuesta_ux.md.
 * Reseñas (RF-30) y preguntas frecuentes: se muestran solo si hay alguna visible.
 * Ocultas hasta tener datos reales (no se publica nada inventado):
 *  - "¿Por qué instalada y no comprarla en la ferretería?"
 *  - "Quién va a su casa" (falta foto y nombre del técnico)
 */

export default async function Inicio() {
  // Orientador: todos (recomienda por slug). Fila: los marcados "Destacado en el inicio".
  const [todos, textos, preguntas, resenas, { fotos }] = await Promise.all([
    obtenerProductos(),
    obtenerTextos(),
    obtenerPreguntas(),
    obtenerResenas(),
    obtenerApariencia(),
  ]);
  const FOTO_PORTADA = fotos.portada;
  const confianza = [textos["inicio.confianza_1"], textos["inicio.confianza_2"], textos["inicio.confianza_3"]].filter(Boolean);
  const pasos = [1, 2, 3].map((n) => ({ titulo: textos[`pasos.${n}.titulo`], texto: textos[`pasos.${n}.texto`] }));
  const destacados = todos.filter((p) => p.destacado);
  const productos = destacados.length > 0 ? destacados : todos;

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
            <h1 className="titulo-portada text-white!">{textos["inicio.titulo"]}</h1>
            <p className="text-xl">{textos["inicio.subtitulo"]}</p>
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
              {confianza.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckIcon aria-hidden="true" className="size-6 text-etiqueta" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Orientador: una pregunta por pantalla (idea de mentoracare.cl) */}
      <section aria-labelledby="titulo-orientador" className="bg-secondary">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <TituloSeccion id="titulo-orientador" bajada="Responda 1 o 2 preguntas y le decimos qué le sirve. Sin compromiso.">
            ¿Qué le cuesta más en el baño?
          </TituloSeccion>
          <Orientador productos={todos} />
        </div>
      </section>

      {/* Todos los productos, en una fila que se desliza (nunca sola) */}
      <section id="productos" aria-labelledby="titulo-productos" className="scroll-mt-4">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <TituloSeccion id="titulo-productos" bajada="Toque un producto para ver sus detalles y cotizar. Todos los precios incluyen IVA.">
            Todos nuestros productos
          </TituloSeccion>
          <FilaProductos productos={productos} etiqueta="Todos nuestros productos" />
        </div>
      </section>

      {/* Cómo funciona: es una secuencia real, por eso va numerada */}
      <section aria-labelledby="titulo-pasos" className="bg-secondary">
        <div className="contenedor flex flex-col gap-10 py-14 lg:py-20">
          <TituloSeccion id="titulo-pasos">Cómo funciona</TituloSeccion>
          {/* Una línea fina une los pasos (vertical en celular, horizontal en computador). */}
          <ol className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {pasos.map((paso, i) => (
              <li key={i} className="relative flex gap-4 lg:flex-col">
                {i < pasos.length - 1 && (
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

      {/* Reseñas (RF-30): solo si hay alguna visible; las 6 más nuevas */}
      {resenas.length > 0 && (
        <section aria-labelledby="titulo-resenas">
          <div className="contenedor flex flex-col gap-10 py-14 lg:py-20">
            <TituloSeccion id="titulo-resenas">Lo que dicen nuestros clientes</TituloSeccion>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {resenas.slice(0, 6).map((r) => (
                <li key={r.id}>
                  <figure className="flex h-full flex-col gap-4 rounded-tarjeta border border-border bg-background p-6">
                    <QuoteIcon aria-hidden="true" className="size-8 text-primary" />
                    <blockquote className="flex-1 text-lg whitespace-pre-line">{r.texto}</blockquote>
                    <figcaption>
                      <span className="font-bold">{r.nombre}</span>
                      <span className="text-muted-foreground"> · {r.comuna}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Dónde atendemos */}
      <section id="cobertura" aria-labelledby="titulo-cobertura" className="scroll-mt-4">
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

      {/* Preguntas frecuentes (se ocultan si el dueño no deja ninguna visible) */}
      {preguntas.length > 0 && (
        <section id="preguntas" aria-labelledby="titulo-preguntas" className="scroll-mt-4 bg-secondary xl:scroll-mt-24">
          <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
            <TituloSeccion id="titulo-preguntas">Preguntas frecuentes</TituloSeccion>
            <Accordion type="single" collapsible>
              {preguntas.map((p) => {
                const link = p.enlace ? ENLACES_PREGUNTA[p.enlace] : null;
                return (
                  <AccordionItem key={p.id} value={String(p.id)}>
                    <AccordionTrigger>{p.pregunta}</AccordionTrigger>
                    <AccordionContent>
                      <p className="whitespace-pre-line">{p.respuesta}</p>
                      {link && (
                        <Link href={link.href} className="mt-2 inline-flex min-h-12 items-center font-bold text-primary underline underline-offset-4">
                          {link.texto}
                        </Link>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </section>
      )}

      {/* Cierre */}
      <section className="py-14 lg:py-20">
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
    <Card className="flex-row gap-4 border-transparent bg-secondary p-6">
      <span className="text-primary">{icono}</span>
      <div className="flex flex-col gap-1">
        <h3 className="titulo-3">{titulo}</h3>
        <p>{children}</p>
      </div>
    </Card>
  );
}
