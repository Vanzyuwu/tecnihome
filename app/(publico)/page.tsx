import Image from "next/image";
import type { ReactNode } from "react";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { FOTOS_EJEMPLO, PRODUCTOS_EJEMPLO } from "@/lib/datos-ejemplo";
import { MENSAJE_ASESORIA } from "@/lib/whatsapp";

/**
 * Página de inicio (RF-01): quién es, qué vende, cómo funciona en 3 pasos,
 * productos destacados, reseñas (ocultas mientras no haya) y WhatsApp.
 * Referencias visuales: mentoracare.cl, situ.care, yotecuidosiempre.cl
 * y theoduloz.cl. Por ahora usa datos y fotos de ejemplo.
 */

const CIFRAS = [
  { valor: "10 años", texto: "instalando en casas" },
  { valor: "6 meses", texto: "de garantía" },
  { valor: "10 días hábiles", texto: "para instalar en la RM" },
  { valor: "Todo Chile", texto: "envíos con manual" },
];

const BENEFICIOS = [
  {
    titulo: "Un punto firme donde afirmarse",
    texto: "Con el piso mojado, una barra bien puesta da seguridad al entrar, sentarse y pararse.",
    fondo: "bg-seccion",
    icono: <IconoEscudo />,
  },
  {
    titulo: "Más independencia",
    texto: "Bañarse o ir al baño sin tener que pedir ayuda cada vez.",
    fondo: "bg-whatsapp/10",
    icono: <IconoPersona />,
  },
  {
    titulo: "Instalación firme y limpia",
    texto: "La hace un técnico con 10 años de experiencia, en tu casa y sin dejar desorden.",
    fondo: "bg-titulo/10",
    icono: <IconoHerramienta />,
  },
  {
    titulo: "Te orientamos antes de comprar",
    texto: "Si no sabes qué necesitas, nos cuentas por WhatsApp y te recomendamos.",
    fondo: "bg-etiqueta/40",
    icono: <IconoChat />,
  },
];

const PASOS = [
  {
    titulo: "Elige tu producto",
    texto: "Mira los productos y sus precios. Si tienes dudas, pregúntanos.",
  },
  {
    titulo: "Escríbenos por WhatsApp",
    texto: "Con un toque se abre WhatsApp con tu consulta ya escrita. Ahí acordamos el pago.",
  },
  {
    titulo: "Lo instalamos o te lo enviamos",
    texto: "En la Región Metropolitana vamos a tu casa. A regiones lo enviamos con su manual.",
  },
];

// RF-30: la sección de reseñas solo aparece cuando haya reseñas cargadas.
const RESENAS: { nombre: string; comuna: string; texto: string }[] = [];

export default function Inicio() {
  const destacados = PRODUCTOS_EJEMPLO.filter((p) => p.destacado);

  return (
    <>
      {/* ───────── Portada ───────── */}
      <section className="overflow-hidden bg-seccion">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 md:py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full bg-fondo px-4 py-1 font-bold text-titulo ring-1 ring-titulo/20">
              Seguridad en el baño para adultos mayores
            </p>
            <h1 className="text-h1 leading-tight font-bold lg:text-portada">
              Un baño más seguro para{" "}
              <span className="text-titulo">quienes más quieres</span>
            </h1>
            <p className="max-w-xl text-lg">
              Vendemos e instalamos barras de seguridad y rebaje de tina para
              que tus papás o abuelos puedan bañarse con tranquilidad, en su
              propia casa.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <BotonWhatsApp texto="Cotizar por WhatsApp" className="whitespace-nowrap" />
              <a
                href="#productos"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-texto/20 bg-fondo px-6 text-lg font-bold whitespace-nowrap hover:border-titulo hover:text-titulo"
              >
                Ver productos y precios
              </a>
            </div>

            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {["Garantía de 6 meses", "Precios con IVA incluido", "Boleta o factura"].map((t) => (
                <li key={t} className="flex items-center gap-2 font-bold">
                  <IconoCheck />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-2 lg:mx-0">
            {/* bloque de color detrás de la foto */}
            <div aria-hidden="true" className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2.5rem] bg-etiqueta" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl lg:aspect-[5/4]">
              <Image
                src={FOTOS_EJEMPLO.portada.src}
                alt={FOTOS_EJEMPLO.portada.alt}
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {/* tarjeta flotante */}
            <div className="relative -mt-10 ml-4 flex w-fit max-w-xs items-center gap-3 rounded-2xl bg-fondo p-4 shadow-lg ring-1 ring-texto/10 sm:absolute sm:bottom-6 sm:-left-6 sm:mt-0 sm:ml-0">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                <IconoHerramienta />
              </span>
              <p className="leading-snug">
                <span className="block font-bold">Instalamos en tu casa</span>
                En toda la RM, en hasta 10 días hábiles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Franja de confianza ───────── */}
      <section aria-label="Por qué confiar en nosotros" className="bg-titulo text-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
          {CIFRAS.map((c) => (
            <li key={c.valor} className="flex flex-col">
              <span className="text-2xl font-bold md:text-3xl">{c.valor}</span>
              <span>{c.texto}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Productos ───────── */}
      <section id="productos" className="scroll-mt-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:py-20">
          <Encabezado
            antetitulo="Nuestros productos"
            titulo="Elige lo que necesitas"
            bajada="Cada producto tiene dos precios: solo el accesorio, o instalado por nosotros en la Región Metropolitana. Todos incluyen IVA."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {destacados.map((producto) => (
              <TarjetaProducto key={producto.slug} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Beneficios ───────── */}
      <section className="bg-seccion/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:py-20">
          <Encabezado
            antetitulo="Por qué una barra de seguridad"
            titulo="El baño es donde más se necesita un apoyo"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFICIOS.map((b) => (
              <li key={b.titulo} className={`flex flex-col gap-3 rounded-3xl p-6 ${b.fondo}`}>
                <span className="flex size-14 items-center justify-center rounded-2xl bg-fondo text-titulo shadow-sm">
                  {b.icono}
                </span>
                <h3 className="text-xl leading-snug font-bold">{b.titulo}</h3>
                <p>{b.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Cómo funciona ───────── */}
      <section id="como-funciona" className="scroll-mt-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 md:py-20">
          <Encabezado antetitulo="Así de simple" titulo="Cómo funciona" centrado />
          <ol className="relative grid gap-10 md:grid-cols-3">
            {/* línea que une los pasos (solo en pantallas grandes) */}
            <div aria-hidden="true" className="absolute top-8 right-[16%] left-[16%] hidden border-t-4 border-dashed border-etiqueta md:block" />
            {PASOS.map((paso, i) => (
              <li key={paso.titulo} className="relative flex flex-col items-center gap-3 text-center">
                <span
                  aria-hidden="true"
                  className="flex size-16 items-center justify-center rounded-full bg-titulo text-2xl font-bold text-white ring-8 ring-fondo"
                >
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {paso.titulo}
                </h3>
                <p className="max-w-xs">{paso.texto}</p>
              </li>
            ))}
          </ol>
          <div className="flex justify-center">
            <BotonWhatsApp texto="Empezar por WhatsApp" />
          </div>
        </div>
      </section>

      {/* ───────── Cobertura, envíos y pagos (resumen de RF-10) ───────── */}
      <section id="cobertura" className="scroll-mt-4 bg-texto text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:py-20 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src={FOTOS_EJEMPLO.bano.src}
              alt={FOTOS_EJEMPLO.bano.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <p className="font-bold text-etiqueta">Envíos, instalación y pagos</p>
            <h2 className="text-h2 leading-tight font-bold">Llegamos a tu casa, estés donde estés</h2>
            <ul className="flex flex-col gap-4">
              <ItemCobertura titulo="Región Metropolitana">
                Vamos a tu casa y lo dejamos instalado, en hasta 10 días hábiles.
              </ItemCobertura>
              <ItemCobertura titulo="Regiones">
                Lo enviamos a tu domicilio por Starken (unas 48 horas) con un
                manual de instalación. El envío lo cobra Starken.
              </ItemCobertura>
              <ItemCobertura titulo="Pagos">
                Transferencia, efectivo o link de pago con tarjeta, antes del
                envío o la instalación. Boleta o factura.
              </ItemCobertura>
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── Reseñas (RF-30): oculta mientras no haya ───────── */}
      {RESENAS.length > 0 && (
        <section className="bg-seccion">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16">
            <Encabezado antetitulo="Reseñas" titulo="Lo que dicen nuestros clientes" />
            <ul className="grid gap-6 md:grid-cols-3">
              {RESENAS.map((r) => (
                <li key={r.nombre + r.comuna} className="rounded-3xl bg-fondo p-6">
                  <p>“{r.texto}”</p>
                  <p className="mt-3 font-bold">
                    {r.nombre}, {r.comuna}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ───────── Asesoría (RF-06) ───────── */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid overflow-hidden rounded-[2rem] bg-seccion md:grid-cols-5">
            <div className="relative aspect-[4/3] md:col-span-2 md:aspect-auto">
              <Image
                src={FOTOS_EJEMPLO.asesoria.src}
                alt={FOTOS_EJEMPLO.asesoria.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start gap-5 p-8 md:col-span-3 md:p-12">
              <h2 className="text-h2 leading-tight font-bold text-titulo">¿No sabes cuál necesitas?</h2>
              <p className="max-w-xl">
                Cuéntanos cómo es el baño y quién lo va a usar. Te responde
                directamente el técnico, de lunes a viernes de 9:00 a 19:00, y
                te recomienda lo justo, sin compromiso.
              </p>
              <BotonWhatsApp texto="No sé cuál necesito" mensaje={MENSAJE_ASESORIA} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────── Piezas pequeñas de esta página ───────── */

function Encabezado({
  antetitulo,
  titulo,
  bajada,
  centrado = false,
}: {
  antetitulo: string;
  titulo: string;
  bajada?: string;
  centrado?: boolean;
}) {
  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${centrado ? "mx-auto items-center text-center" : ""}`}>
      <p className="font-bold text-titulo">{antetitulo}</p>
      <h2 className="text-h2 leading-tight font-bold">{titulo}</h2>
      {bajada && <p>{bajada}</p>}
    </div>
  );
}

function ItemCobertura({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 rounded-2xl bg-white/10 p-5">
      <span className="mt-1 text-etiqueta">
        <IconoCheck />
      </span>
      <p>
        <span className="block text-xl font-bold">{titulo}</span>
        {children}
      </p>
    </li>
  );
}

/* ───────── Íconos (decorativos, ocultos para lectores de pantalla) ───────── */

const propsIcono = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  width: 28,
  height: 28,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "shrink-0",
};

function IconoCheck() {
  return (
    <svg {...propsIcono} width={24} height={24} strokeWidth={3}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function IconoEscudo() {
  return (
    <svg {...propsIcono}>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

function IconoPersona() {
  return (
    <svg {...propsIcono}>
      <circle cx="12" cy="5" r="2.2" />
      <path d="M12 8v6m0 0-3 6m3-6 3 6M7.5 11h9" />
    </svg>
  );
}

function IconoHerramienta() {
  return (
    <svg {...propsIcono}>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.3-.4-.4-2.3Z" />
    </svg>
  );
}

function IconoChat() {
  return (
    <svg {...propsIcono}>
      <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </svg>
  );
}
