import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FichaCotizar } from "@/components/FichaCotizar";
import { ChevronLeftIcon, ShieldCheckIcon } from "lucide-react";
import { BarraApoyo, TituloSeccion } from "@/components/BarraApoyo";
import { IlustracionProducto } from "@/components/Ilustraciones";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { buscarProducto, PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";

/**
 * Ficha de producto SIMPLE (RF-03, RF-04, RF-05, RF-26), con datos de ejemplo.
 * El martes se conecta a Supabase y suma galería de varias fotos y manual PDF.
 */

// Todas las fichas se generan por adelantado (generateStaticParams), así que
// leer el slug no demora la navegación. `instant = false` solo apaga el aviso
// de desarrollo de Next 16; el martes se revisa con Suspense al leer Supabase.
export const instant = false;

export function generateStaticParams() {
  return PRODUCTOS_EJEMPLO.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const producto = buscarProducto(slug);
  if (!producto) return {};
  return {
    title: `${producto.nombre} | Tecnihome ayudando con sentido`,
    description: producto.descripcion,
  };
}

export default async function FichaProducto({ params }: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const producto = buscarProducto(slug);
  if (!producto) notFound();

  const otros = PRODUCTOS_EJEMPLO.filter((p) => p.slug !== producto.slug);
  const cargas = producto.variantes
    .filter((v) => v.carga_maxima_kg)
    .map((v) => (producto.variantes.length > 1 ? `${v.nombre}: ${v.carga_maxima_kg} kg` : `${v.carga_maxima_kg} kg`));
  const detalles = [
    producto.material && { termino: "Material", valor: producto.material },
    producto.medidas && { termino: "Medidas", valor: producto.medidas },
    // Carga máxima: solo si el fabricante la informa, nunca una cifra general.
    cargas.length > 0 && { termino: "Carga máxima según el fabricante", valor: cargas.join(" · ") },
  ].filter(Boolean) as { termino: string; valor: string }[];

  return (
    <>
      <div className="contenedor pt-4">
        <Link
          href="/#productos"
          className="inline-flex min-h-12 items-center gap-1 text-titulo underline underline-offset-4"
        >
          <ChevronLeftIcon aria-hidden="true" className="size-6" />
          Volver a productos
        </Link>
      </div>

      {/* Celular: foto, nombre, elegir. Computador: foto a la izquierda y todo lo demás a la derecha. */}
      <div className="contenedor grid gap-x-14 gap-y-6 pt-2 pb-14 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div className="relative lg:sticky lg:top-6 lg:row-span-2 lg:self-start">
          <div className="aspect-[4/3] overflow-hidden rounded-imagen bg-neutro">
            <IlustracionProducto tipo={producto.ilustracion} />
          </div>
          <BarraApoyo className="absolute inset-x-10 bottom-0 translate-y-1/2" />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="titulo-1">{producto.nombre}</h1>
          <p className="text-xl">{producto.descripcion}</p>
          <p>
            <span className="font-bold">Ideal para: </span>
            {mayusculaInicial(producto.idealPara.join(", "))}.
          </p>
        </div>

        {/* Elegir y cotizar */}
        <div className="flex flex-col gap-8 pt-2 lg:col-start-2">

          {producto.agotado ? (
            <p className="rounded-tarjeta border-2 border-texto p-5 text-xl">
              Agotado por ahora. Escríbanos para saber cuándo vuelve.
            </p>
          ) : (
            <FichaCotizar producto={producto} variantes={producto.variantes} />
          )}

          {detalles.length > 0 && (
            <section aria-labelledby="titulo-detalles" className="flex flex-col gap-3">
              <h2 id="titulo-detalles" className="titulo-3">Detalles</h2>
              <dl className="divide-y divide-border border-y border-border">
                {detalles.map((d) => (
                  <div key={d.termino} className="flex flex-wrap justify-between gap-x-4 py-3">
                    <dt>{d.termino}</dt>
                    <dd>{d.valor}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="titulo-garantia" className="flex gap-4 rounded-tarjeta bg-secondary p-5">
            <ShieldCheckIcon aria-hidden="true" className="size-7 shrink-0 text-primary" />
            <div className="flex flex-col gap-1">
              <h2 id="titulo-garantia" className="titulo-3">Garantía de 6 meses</h2>
              <p>Cubre el producto y la instalación.</p>
              <p>Si el producto llega dañado o no es lo que buscaba, se lo cambiamos.</p>
              {/* TODO(dueño): confirmar esta redacción de la visita técnica. */}
              <p>Visita técnica por fallas fuera de garantía: $60.000.</p>
            </div>
          </section>
        </div>
      </div>

      {otros.length > 0 && (
        <section aria-labelledby="titulo-otros" className="bg-secondary">
          <div className="contenedor flex flex-col gap-10 py-14">
            <TituloSeccion id="titulo-otros">También le puede servir</TituloSeccion>
            <div className="grid gap-6 md:grid-cols-2">
              {otros.map((p) => (
                <TarjetaProducto key={p.slug} producto={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function mayusculaInicial(texto: string) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
