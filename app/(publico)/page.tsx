import { ArrowRightIcon, CheckIcon, HouseIcon, PhoneIcon, QuoteIcon, TruckIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { FilaProductos } from "@/components/FilaProductos";
import { FranjaConfianza } from "@/components/FranjaConfianza";
import { Orientador } from "@/components/Orientador";
import { TituloSeccion } from "@/components/TituloSeccion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { obtenerApariencia, obtenerHorario, obtenerPreguntas, obtenerResenas, obtenerTextos } from "@/lib/contenido";
import { textoHorario } from "@/lib/horario";
import { obtenerProductos } from "@/lib/productos";
import { ENLACES_PREGUNTA } from "@/lib/textos";
import { LINK_LLAMAR, MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Inicio (RF-01) en dirección "Tienda clara" (DESIGN.md): portada dividida,
 * franja de confianza, productos en carrusel con flechas, orientador, cómo funciona,
 * reseñas, cobertura y preguntas frecuentes. Cada sección con su forma.
 * Reseñas y preguntas: solo si hay alguna visible (RF-30, RF-11).
 * Ocultas hasta tener datos reales (no se publica nada inventado):
 *  - "¿Por qué instalada y no comprarla en la ferretería?"
 *  - "Quién va a su casa" (falta foto y nombre del técnico)
 */

export default async function Inicio() {
  const [todos, textos, preguntas, resenas, { fotos }, horario] = await Promise.all([
    obtenerProductos(),
    obtenerTextos(),
    obtenerPreguntas(),
    obtenerResenas(),
    obtenerApariencia(),
    obtenerHorario(),
  ]);
  const portada = fotos.portada;
  const confianza = [textos["inicio.confianza_1"], textos["inicio.confianza_2"], textos["inicio.confianza_3"]].filter(Boolean);
  const pasos = [1, 2, 3].map((n) => ({ titulo: textos[`pasos.${n}.titulo`], texto: textos[`pasos.${n}.texto`] }));
  // En el inicio: los marcados "En el inicio" en el panel (si no hay, todos).
  const destacados = todos.filter((p) => p.destacado);
  const productos = destacados.length > 0 ? destacados : todos;

  return (
    <>
      {/* Portada dividida: texto a la izquierda, foto a la derecha (en celular, debajo y entera). */}
      <section className="overflow-hidden bg-background">
        <div className="contenedor grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
          <div className="flex flex-col items-start gap-6">
            <h1 className="titulo-hero max-w-[18ch]">{textos["inicio.titulo"]}</h1>
            <p className="max-w-[36rem] text-xl text-muted-foreground">{textos["inicio.subtitulo"]}</p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <BotonWhatsApp id="cta-portada" texto="Cotizar por WhatsApp" />
              <Button asChild variant="contorno" size="lg">
                <a href={LINK_LLAMAR}>
                  <PhoneIcon aria-hidden="true" />
                  Llamar
                </a>
              </Button>
            </div>
            {confianza.length > 0 && (
              <ul className="flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:flex-wrap">
                {confianza.map((t) => (
                  <li key={t} className="flex items-center gap-2 font-bold">
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary text-white">
                      <CheckIcon aria-hidden="true" className="size-4" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-imagen bg-neutro sombra-elevada">
            <Image src={portada.src} alt={portada.alt} fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <FranjaConfianza garantia={textos["garantia.duracion"]} horario={textoHorario(horario)} />

      {/* Productos en grilla de tienda */}
      <section id="productos" aria-labelledby="titulo-productos" className="scroll-mt-24">
        <div className="contenedor flex flex-col gap-10 py-16 lg:py-24">
          <TituloSeccion
            id="titulo-productos"
            bajada="Toque un producto para ver sus tamaños y cotizar. Todos los precios incluyen IVA."
            accion={
              <Button asChild variant="contorno">
                <Link href="/productos">
                  Ver todos los productos
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
            }
          >
            Nuestros productos
          </TituloSeccion>
          {/* Carrusel con flechas fuera de las tarjetas (pedido de Felipe) */}
          <FilaProductos productos={productos} etiqueta="Nuestros productos" />
        </div>
      </section>

      {/* Orientador: una pregunta por pantalla, sobre franja azul noche */}
      <section aria-labelledby="titulo-orientador" className="bg-texto">
        <div className="contenedor flex flex-col gap-8 py-16 lg:py-24">
          <TituloSeccion id="titulo-orientador" claro bajada="Responda 1 o 2 preguntas y le decimos qué le sirve. Sin compromiso.">
            ¿No sabe cuál elegir?
          </TituloSeccion>
          <Orientador productos={todos} />
        </div>
      </section>

      {/* Cómo funciona: secuencia real, por eso numerada */}
      <section aria-labelledby="titulo-pasos" className="bg-panel">
        <div className="contenedor flex flex-col gap-10 py-16 lg:py-24">
          <TituloSeccion id="titulo-pasos">Cómo funciona</TituloSeccion>
          <ol className="grid gap-5 lg:grid-cols-3">
            {pasos.map((paso, i) => (
              <li key={i} className="flex gap-5 rounded-tarjeta bg-background p-6 sombra-tarjeta lg:flex-col lg:p-8">
                <span aria-hidden="true" className="precio flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-2xl text-white">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="titulo-3">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {paso.titulo}
                  </h3>
                  <p className="text-muted-foreground">{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reseñas (RF-30): solo si hay alguna visible; las 6 más nuevas */}
      {resenas.length > 0 && (
        <section aria-labelledby="titulo-resenas">
          <div className="contenedor flex flex-col gap-10 py-16 lg:py-24">
            <TituloSeccion id="titulo-resenas">Lo que dicen nuestros clientes</TituloSeccion>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {resenas.slice(0, 6).map((r) => (
                <li key={r.id}>
                  <figure className="flex h-full flex-col gap-4 rounded-tarjeta border border-border bg-background p-6 sombra-tarjeta">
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

      {/* Dónde atendemos: dos tarjetas grandes con link al detalle */}
      <section id="cobertura" aria-labelledby="titulo-cobertura" className={`scroll-mt-24 ${resenas.length > 0 ? "bg-panel" : ""}`}>
        <div className="contenedor flex flex-col gap-10 py-16 lg:py-24">
          <TituloSeccion id="titulo-cobertura">¿Dónde atendemos?</TituloSeccion>
          <div className="grid gap-6 md:grid-cols-2">
            <BloqueCobertura
              icono={<HouseIcon aria-hidden="true" className="size-8" />}
              titulo="Región Metropolitana"
              href="/despacho-e-instalacion#instalacion"
              link="Ver cómo es la instalación"
            >
              Vamos a su casa y lo dejamos instalado, en hasta 10 días hábiles.
            </BloqueCobertura>
            <BloqueCobertura
              icono={<TruckIcon aria-hidden="true" className="size-8" />}
              titulo="Regiones"
              href="/despacho-e-instalacion#regiones"
              link="Ver envíos a regiones"
            >
              Se lo enviamos a su domicilio por Starken (unas 48 horas), con un manual de instalación. El envío lo cobra Starken según su
              ciudad.
            </BloqueCobertura>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes en dos columnas: a la izquierda la ayuda directa */}
      {preguntas.length > 0 && (
        <section id="preguntas" aria-labelledby="titulo-preguntas" className={`scroll-mt-24 ${resenas.length > 0 ? "" : "bg-panel"}`}>
          <div className="contenedor grid gap-10 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:py-24">
            <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
              <h2 id="titulo-preguntas" className="titulo-seccion">
                Preguntas frecuentes
              </h2>
              <p className="text-xl text-muted-foreground">
                ¿No encuentra su duda? Cuéntenos quién va a usar el baño y qué le cuesta. Le recomendamos lo justo, sin compromiso.
              </p>
              <BotonWhatsApp texto="Pedir orientación" mensaje={MENSAJE_ASESORIA} />
            </div>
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
    </>
  );
}

function BloqueCobertura({
  icono,
  titulo,
  href,
  link,
  children,
}: {
  icono: ReactNode;
  titulo: string;
  href: string;
  link: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-tarjeta border border-border bg-background p-6 sombra-tarjeta sm:p-8">
      <span className="flex size-14 items-center justify-center rounded-boton bg-secondary text-primary">{icono}</span>
      <h3 className="titulo-3">{titulo}</h3>
      <p className="text-muted-foreground">{children}</p>
      <Link href={href} className="mt-auto inline-flex min-h-12 w-fit items-center gap-2 font-bold text-primary underline-offset-4 hover:underline">
        {link}
        <ArrowRightIcon aria-hidden="true" className="size-5" />
      </Link>
    </div>
  );
}
