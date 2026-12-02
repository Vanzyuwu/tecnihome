import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FichaCotizar } from "@/components/FichaCotizar";
import { ChevronLeftIcon, FileTextIcon, ShieldCheckIcon } from "lucide-react";
import { TituloSeccion } from "@/components/TituloSeccion";
import { GaleriaProducto } from "@/components/GaleriaProducto";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { obtenerHorario, obtenerTextos } from "@/lib/contenido";
import { buscarProducto, obtenerProductos } from "@/lib/productos";
import { lineas } from "@/lib/textos";

/**
 * Ficha de producto (RF-03, RF-04, RF-05, RF-26): galería de fotos, tamaños
 * y precios, detalles, manual PDF y garantía. Datos desde Supabase.
 */

// Las fichas se generan por adelantado (generateStaticParams) y se renuevan
// cuando el panel guarda (updateTag). `instant = false` apaga el aviso de
// desarrollo de Next por leer el slug de la URL.
export const instant = false;

export async function generateStaticParams() {
  const productos = await obtenerProductos();
  // Next exige al menos una ficha al compilar; con la base vacía, una que da 404.
  return productos.length > 0 ? productos.map((p) => ({ slug: p.slug })) : [{ slug: "sin-productos" }];
}

export async function generateMetadata({ params }: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const producto = await buscarProducto(slug);
  if (!producto) return {};
  return {
    title: `${producto.nombre} | Tecnihome ayudando con sentido`,
    description: producto.descripcion,
  };
}

export default async function FichaProducto({ params }: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const producto = await buscarProducto(slug);
  if (!producto) notFound();

  const [textos, horario] = await Promise.all([obtenerTextos(), obtenerHorario()]);
  const otros = (await obtenerProductos()).filter((p) => p.slug !== producto.slug).slice(0, 4);
  const cargas = producto.variantes
    .filter((v) => v.carga_maxima_kg)
    .map((v) => (producto.variantes.length > 1 ? `${v.nombre}: ${v.carga_maxima_kg} kg` : `${v.carga_maxima_kg} kg`));
  const detalles = [
    producto.material && { termino: "Material", valor: producto.material },
    producto.medidas && { termino: "Medidas", valor: producto.medidas },
    (producto.zonas.length > 0 || producto.zonaOtra) && {
      termino: "Se usa en",
      valor: [...producto.zonas.map((z) => (z === "WC" ? "WC" : z.toLowerCase())), producto.zonaOtra?.toLowerCase()]
        .filter(Boolean)
        .join(", ")
        .replace(/^./, (c) => c.toUpperCase()),
    },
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
        <div className="lg:sticky lg:top-6 lg:row-span-2 lg:self-start">
          <GaleriaProducto producto={producto} />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="titulo-1">{producto.nombre}</h1>
          <p className="text-xl">{producto.descripcion}</p>
          {producto.idealPara.length > 0 && (
            <p>
              <span className="font-bold">Ideal para: </span>
              {mayusculaInicial(producto.idealPara.join(", "))}.
            </p>
          )}
        </div>

        {/* Elegir y cotizar */}
        <div className="flex flex-col gap-8 pt-2 lg:col-start-2">

          {producto.agotado ? (
            <p className="rounded-tarjeta border-2 border-texto p-5 text-xl">
              Agotado por ahora. Escríbanos para saber cuándo vuelve.
            </p>
          ) : (
            <FichaCotizar producto={producto} variantes={producto.variantes} horario={horario} />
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

          {producto.manualUrl && (
            <a
              href={producto.manualUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 self-start font-bold text-primary underline underline-offset-4"
            >
              <FileTextIcon aria-hidden="true" className="size-6" />
              Ver manual de instalación (PDF)
              <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
          )}

          <section aria-labelledby="titulo-garantia" className="flex gap-4 rounded-tarjeta bg-secondary p-5">
            <ShieldCheckIcon aria-hidden="true" className="size-7 shrink-0 text-primary" />
            <div className="flex flex-col gap-1">
              <h2 id="titulo-garantia" className="titulo-3">Garantía de {textos["garantia.duracion"]}</h2>
              {lineas(textos["garantia.cubre"]).map((l) => (
                <p key={l}>{l}</p>
              ))}
              <p>{textos["garantia.visita_tecnica"]}</p>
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
