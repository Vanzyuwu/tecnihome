import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FichaAMedida } from "@/components/FichaAMedida";
import { FichaCotizar } from "@/components/FichaCotizar";
import { ArrowRightIcon, CheckIcon, ChevronRightIcon, CreditCardIcon, FileTextIcon, ShieldCheckIcon, TruckIcon } from "lucide-react";
import { conPrecio, formatearPrecio, resumenPrecio } from "@/lib/precios";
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
  const otros = (await obtenerProductos()).filter((p) => p.slug !== producto.slug).slice(0, 3);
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
  const precio = resumenPrecio(producto);

  return (
    <>
      {/* Ruta */}
      <nav aria-label="Ruta" className="border-b border-border bg-panel">
        <ol className="contenedor flex flex-wrap items-center gap-1 py-2 text-muted-foreground">
          <li>
            <Link href="/" className="inline-flex min-h-12 items-center underline-offset-4 hover:underline">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRightIcon className="size-5" />
          </li>
          <li>
            <Link href="/productos" className="inline-flex min-h-12 items-center underline-offset-4 hover:underline">
              Productos
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRightIcon className="size-5" />
          </li>
          <li aria-current="page" className="font-bold text-texto">
            {producto.nombre}
          </li>
        </ol>
      </nav>

      {/* Galería fija a la izquierda; a la derecha, todo lo necesario para cotizar. */}
      <div className="contenedor grid items-start gap-x-14 gap-y-8 py-8 lg:grid-cols-[1.1fr_1fr] lg:py-12">
        <div className="lg:sticky lg:top-28">
          <GaleriaProducto producto={producto} />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="titulo-seccion">{producto.nombre}</h1>
            <p className="text-lg">
              <span className="text-muted-foreground">{precio.etiqueta} </span>
              <span className="precio text-2xl text-primary">{precio.valor === null ? "a cotizar" : formatearPrecio(precio.valor)}</span>
              {precio.unidad && <span className="text-muted-foreground"> por {precio.unidad}</span>}
            </p>
            <p className="text-xl text-muted-foreground">{producto.descripcion}</p>
            {producto.idealPara.length > 0 && (
              <p>
                <span className="font-bold">Ideal para: </span>
                {mayusculaInicial(producto.idealPara.join(", "))}.
              </p>
            )}
          </div>

          {producto.agotado ? (
            <p className="rounded-tarjeta border-2 border-texto p-5 text-xl">Agotado por ahora. Escríbanos para saber cuándo vuelve.</p>
          ) : producto.aMedida ? (
            <FichaAMedida producto={producto} />
          ) : (
            <FichaCotizar producto={producto} variantes={conPrecio(producto.variantes)} horario={horario} />
          )}

          {/* Confianza, en corto */}
          <ul className="flex flex-col gap-3 rounded-tarjeta bg-panel p-5">
            <li className="flex items-start gap-3">
              <ShieldCheckIcon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
              <span>
                <span className="font-bold">Garantía de {textos["garantia.duracion"]}</span> para el producto y la instalación.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <TruckIcon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
              <span>
                {producto.aMedida ? (
                  <>
                    <span className="font-bold">Hecho a medida.</span> Lo instalamos en la Región Metropolitana, después de una visita.
                  </>
                ) : (
                  <>
                    <span className="font-bold">Instalado en la RM</span> en hasta 10 días hábiles, o enviado a todo Chile por Starken.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CreditCardIcon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
              <span>
                <span className="font-bold">{producto.aMedida ? "Formas de pago." : "Precios con IVA."}</span> Transferencia, efectivo o tarjeta con link de pago.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Detalles, garantía y manual: a todo el ancho, en tres bloques */}
      <section aria-label="Más información" className="border-t border-border bg-panel">
        <div className="contenedor grid gap-6 py-12 lg:grid-cols-3 lg:py-16">
          {detalles.length > 0 && (
            <div className="flex flex-col gap-4 rounded-tarjeta bg-background p-6 sombra-tarjeta">
              <h2 className="titulo-3">Detalles</h2>
              <dl className="divide-y divide-border">
                {detalles.map((d) => (
                  <div key={d.termino} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
                    <dt className="text-muted-foreground">{d.termino}</dt>
                    <dd className="font-bold">{d.valor}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex flex-col gap-4 rounded-tarjeta bg-background p-6 sombra-tarjeta">
            <h2 className="titulo-3">Garantía de {textos["garantia.duracion"]}</h2>
            <ul className="flex flex-col gap-2">
              {lineas(textos["garantia.cubre"]).map((l) => (
                <li key={l} className="flex gap-2">
                  <CheckIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                  {l}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground">{textos["garantia.visita_tecnica"]}</p>
            <Link
              href="/despacho-e-instalacion#garantia"
              className="mt-auto inline-flex min-h-12 w-fit items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
            >
              Ver garantía y cambios
              <ArrowRightIcon aria-hidden="true" className="size-5" />
            </Link>
          </div>

          {/* A medida lo instala el técnico: no lleva manual, salvo que el dueño suba uno. */}
          {(!producto.aMedida || producto.manualUrl) && (
            <div className="flex flex-col gap-4 rounded-tarjeta bg-background p-6 sombra-tarjeta">
              <h2 className="titulo-3">Manual de instalación</h2>
              {producto.manualUrl ? (
                <>
                  <p className="text-muted-foreground">Para instalarlo usted o alguien de confianza, si vive fuera de la Región Metropolitana.</p>
                  <a
                    href={producto.manualUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-12 w-fit items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
                  >
                    <FileTextIcon aria-hidden="true" className="size-6" />
                    Ver manual (PDF)
                    <span className="sr-only">(se abre en otra pestaña)</span>
                  </a>
                </>
              ) : (
                <p className="text-muted-foreground">Si lo pide enviado a regiones, le mandamos el manual de instalación junto con el producto.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {otros.length > 0 && (
        <section aria-labelledby="titulo-otros">
          <div className="contenedor flex flex-col gap-10 py-16 lg:py-20">
            <TituloSeccion id="titulo-otros">También le puede servir</TituloSeccion>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otros.map((p) => (
                <li key={p.slug}>
                  <TarjetaProducto producto={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function mayusculaInicial(texto: string) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
