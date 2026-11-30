import Link from "next/link";
import { buscarProducto } from "@/lib/datos-ejemplo";
import { formatearPrecio, precioDesde } from "@/lib/precios";
import { linkConMensaje, MENSAJE_ASESORIA } from "@/lib/whatsapp";
import { IconoFlecha } from "./Iconos";
import { IconoWhatsApp } from "./BotonWhatsApp";

/**
 * "¿Qué le cuesta más en el baño?": la persona entra por su problema,
 * no por el nombre del producto (idea tomada de situ.care).
 * Cada fila lleva a la ficha del producto que lo resuelve.
 */
const SITUACIONES = [
  { texto: "Pararse o sentarse en el WC", slug: "barra-de-bano" },
  { texto: "Entrar o salir de la ducha", slug: "barra-de-bano" },
  { texto: "Afirmarse junto a la tina sin estorbar el paso", slug: "barra-plegable-para-tina" },
  { texto: "Pasar la pierna por el borde de la tina", slug: "rebaje-de-tina" },
];

const fila =
  "flex min-h-[4.5rem] items-center justify-between gap-4 rounded-[20px] border-2 bg-fondo px-5 py-3";

export function SelectorSituacion() {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {SITUACIONES.map((s) => {
        const producto = buscarProducto(s.slug);
        if (!producto) return null;
        return (
          <li key={s.texto}>
            <Link
              href={`/productos/${s.slug}`}
              className={`${fila} border-texto/15 hover:border-titulo`}
            >
              <span className="flex flex-col">
                <span className="text-xl leading-snug font-bold">{s.texto}</span>
                <span>
                  {producto.nombreCorto}, desde {formatearPrecio(precioDesde(producto.variantes))}
                </span>
              </span>
              <IconoFlecha tamano={28} className="text-titulo" />
            </Link>
          </li>
        );
      })}
      <li>
        <a
          href={linkConMensaje(MENSAJE_ASESORIA)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${fila} border-dashed border-texto/25 hover:border-whatsapp`}
        >
          <span className="flex flex-col">
            <span className="text-xl leading-snug font-bold">No estoy seguro</span>
            <span>Le orientamos por WhatsApp, sin compromiso</span>
          </span>
          <span className="text-whatsapp">
            <IconoWhatsApp tamano={28} />
          </span>
          <span className="sr-only">(se abre WhatsApp)</span>
        </a>
      </li>
    </ul>
  );
}
