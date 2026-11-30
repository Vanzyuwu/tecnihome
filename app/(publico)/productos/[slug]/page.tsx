import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FichaCotizar } from "@/components/FichaCotizar";
import { IconoEscudo, IconoVolver } from "@/components/Iconos";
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
      <div className="mx-auto max-w-6xl px-5 pt-4">
        <Link
          href="/#productos"
          className="inline-flex min-h-12 items-center gap-1 font-bold text-titulo underline-offset-4 hover:underline"
        >
          <IconoVolver />
          Volver a productos
        </Link>
      </div>

      {/* Celular: foto, nombre, elegir. Computador: foto a la izquierda y todo lo demás a la derecha. */}
      <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-6 px-5 pt-2 pb-14 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-seccion lg:sticky lg:top-6 lg:row-span-2">
          <Image
            src={producto.foto.src}
            alt={producto.foto.alt}
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-h1 leading-[1.15] font-bold text-titulo">{producto.nombre}</h1>
          <p className="text-xl">{producto.descripcion}</p>
          <p>
            <span className="font-bold">Ideal para: </span>
            {producto.idealPara.join(", ")}.
          </p>
        </div>

        {/* Elegir y cotizar */}
        <div className="flex flex-col gap-8 pt-2 lg:col-start-2">

          {producto.agotado ? (
            <p className="rounded-[20px] border-2 border-texto p-5 text-xl font-bold">
              Agotado por ahora. Escríbanos para saber cuándo vuelve.
            </p>
          ) : (
            <FichaCotizar producto={producto} variantes={producto.variantes} />
          )}

          {detalles.length > 0 && (
            <section aria-labelledby="titulo-detalles" className="flex flex-col gap-3">
              <h2 id="titulo-detalles" className="text-[1.375rem] font-bold">Detalles</h2>
              <dl className="divide-y divide-texto/10 border-y border-texto/10">
                {detalles.map((d) => (
                  <div key={d.termino} className="flex flex-wrap justify-between gap-x-4 py-3">
                    <dt>{d.termino}</dt>
                    <dd className="font-bold">{d.valor}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="titulo-garantia" className="flex gap-4 rounded-[20px] bg-seccion p-5">
            <IconoEscudo tamano={28} className="text-titulo" />
            <div className="flex flex-col gap-1">
              <h2 id="titulo-garantia" className="text-[1.375rem] font-bold">Garantía de 6 meses</h2>
              <p>Cubre el producto y la instalación.</p>
              <p>Si el producto llega dañado o no es lo que buscaba, se lo cambiamos.</p>
              {/* TODO(dueño): confirmar esta redacción de la visita técnica. */}
              <p>Visita técnica por fallas fuera de garantía: $60.000.</p>
            </div>
          </section>
        </div>
      </div>

      {otros.length > 0 && (
        <section aria-labelledby="titulo-otros" className="border-t border-texto/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14">
            <h2 id="titulo-otros" className="text-h2 leading-tight font-bold text-titulo">
              También le puede servir
            </h2>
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
