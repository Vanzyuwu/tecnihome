import {
  BanknoteIcon,
  CheckIcon,
  ClockIcon,
  CreditCardIcon,
  FileTextIcon,
  HouseIcon,
  LandmarkIcon,
  PhoneIcon,
  ReceiptTextIcon,
  ShieldCheckIcon,
  TruckIcon,
  UserIcon,
  WrenchIcon,
} from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BannerPagina } from "@/components/BannerPagina";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Button } from "@/components/ui/button";
import { obtenerApariencia, obtenerHorario, obtenerTextos } from "@/lib/contenido";
import { textoHorario } from "@/lib/horario";
import { lineas } from "@/lib/textos";
import { LINK_LLAMAR, MENSAJE_ASESORIA, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Envíos, instalación y pagos (RF-10, RNF-19 Ley del Consumidor), versión
 * "Tienda clara" (DESIGN.md): más corta. Resumen en tabla y luego bloques
 * compactos con listas, con un índice fijo al lado en computador.
 * Las anclas #instalacion, #regiones, #pagos y #garantia no cambian: las
 * usan los links de las preguntas frecuentes.
 * Solo datos confirmados por el dueño; lo pendiente va marcado con TODO.
 */

export const metadata: Metadata = {
  title: "Envíos, instalación y pagos | Tecnihome ayudando con sentido",
  description:
    "Instalación de barras de seguridad en toda la Región Metropolitana en hasta 10 días hábiles. Envíos a regiones por Starken con manual de instalación. Pagos, garantía y cambios.",
};

const SECCIONES = [
  { id: "instalacion", texto: "Instalación en la RM", Icono: WrenchIcon },
  { id: "regiones", texto: "Envíos a regiones", Icono: TruckIcon },
  { id: "pagos", texto: "Cómo pagar", Icono: CreditCardIcon },
  { id: "garantia", texto: "Garantía y cambios", Icono: ShieldCheckIcon },
  { id: "quien-vende", texto: "Quién vende y horario", Icono: UserIcon },
];

const COMPARACION: { tema: string; rm: ReactNode; regiones: ReactNode }[] = [
  { tema: "¿Lo instalan?", rm: "Sí, vamos a su casa y lo dejamos instalado", regiones: "No, se lo enviamos para instalarlo" },
  { tema: "Plazo", rm: "Hasta 10 días hábiles", regiones: "Unas 48 horas de viaje por Starken" },
  { tema: "Costo de envío", rm: "Incluido en el precio instalado", regiones: "Lo cobra Starken según su ciudad" },
  { tema: "Manual de instalación", rm: "No se necesita", regiones: "Sí, en PDF" },
  { tema: "Precio", rm: 'El precio "Instalado en su casa"', regiones: 'El precio "Solo el producto"' },
];

export default async function PaginaEnvios() {
  const [textos, horario, { fotos }] = await Promise.all([obtenerTextos(), obtenerHorario(), obtenerApariencia()]);
  const garantia = textos["garantia.duracion"];

  return (
    <>
      <BannerPagina titulo="Envíos, instalación y pagos" bajada={textos["envios.bajada"]} foto={fotos.envios} posicionFoto="center 35%">
        <BotonWhatsApp texto="Cotizar por WhatsApp" />
      </BannerPagina>

      <div className="contenedor grid gap-10 py-10 lg:grid-cols-[16rem_1fr] lg:gap-14 lg:py-16">
        {/* Índice: fijo al lado en computador; arriba, en fila, en celular */}
        <nav aria-label="En esta página" className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 font-bold">En esta página</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {SECCIONES.map(({ id, texto, Icono }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex min-h-12 items-center gap-3 rounded-boton border border-border bg-background px-4 transition-colors duration-150 hover:border-primary hover:text-primary lg:border-transparent lg:px-3 lg:hover:bg-panel"
                >
                  <Icono aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col gap-14 lg:gap-20">
          {/* Resumen: RM vs regiones */}
          <section aria-labelledby="titulo-resumen" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="titulo-resumen" className="titulo-seccion">
                En resumen
              </h2>
              <p className="text-xl text-muted-foreground">Depende de dónde vive. Así se comparan las dos formas de recibir su producto.</p>
            </div>
            {/* Celular: dos tarjetas. Tablet y computador: tabla. */}
            <div className="grid gap-4 md:hidden">
              <TarjetaResumen icono={<HouseIcon aria-hidden="true" className="size-7" />} titulo="Región Metropolitana" columna="rm" />
              <TarjetaResumen icono={<TruckIcon aria-hidden="true" className="size-7" />} titulo="Regiones" columna="regiones" />
            </div>
            <div className="hidden overflow-hidden rounded-tarjeta border border-border bg-background sombra-tarjeta md:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Comparación entre la Región Metropolitana y regiones</caption>
                <thead className="bg-panel">
                  <tr>
                    <th scope="col" className="w-1/4 px-5 py-4">
                      <span className="sr-only">Tema</span>
                    </th>
                    <th scope="col" className="px-5 py-4 text-lg">
                      <span className="flex items-center gap-2">
                        <HouseIcon aria-hidden="true" className="size-6 text-primary" />
                        Región Metropolitana
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-4 text-lg">
                      <span className="flex items-center gap-2">
                        <TruckIcon aria-hidden="true" className="size-6 text-primary" />
                        Regiones
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARACION.map((f) => (
                    <tr key={f.tema} className="border-t border-border">
                      <th scope="row" className="px-5 py-4 font-bold">
                        {f.tema}
                      </th>
                      <td className="px-5 py-4">{f.rm}</td>
                      <td className="px-5 py-4">{f.regiones}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <Bloque
            id="instalacion"
            icono={<WrenchIcon aria-hidden="true" className="size-7" />}
            titulo="Instalación en la Región Metropolitana"
            intro={textos["envios.instalacion"]}
          >
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="titulo-3">Qué incluye</h3>
                <Lista
                  items={[
                    "El producto y su instalación en su casa.",
                    "Visita de un técnico con 10 años de experiencia.",
                    `Garantía de ${garantia} para el producto y la instalación.`,
                    "Plazo de hasta 10 días hábiles.",
                  ]}
                />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="titulo-3">Cómo se coordina</h3>
                <ol className="flex flex-col gap-4">
                  {[
                    ["Escríbanos o llámenos", "Cuéntenos qué necesita. Si puede, mándenos una foto del baño."],
                    ["Le confirmamos el precio y el día", "Acordamos el pago y una fecha dentro del plazo."],
                    ["Vamos a su casa y lo instalamos", "En el día que acordamos con usted."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden="true" className="precio flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-bold">{t}</span>
                        <span className="text-muted-foreground">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            {/* TODO(dueño): confirmar esta información sobre tipos de muro. */}
            <Aviso icono={<HouseIcon aria-hidden="true" className="size-6" />} titulo="¿En qué muros se puede instalar?">
              Se instalan en muros de hormigón o ladrillo. En tabique se necesita un refuerzo interior; nuestro técnico revisa su muro antes de
              instalar.
            </Aviso>
          </Bloque>

          <Bloque id="regiones" icono={<TruckIcon aria-hidden="true" className="size-7" />} titulo="Envíos a regiones" intro={textos["envios.regiones"]}>
            <ListaIconos
              items={[
                { icono: <TruckIcon aria-hidden="true" className="size-6" />, titulo: "Por Starken, a su domicilio", texto: "No hay retiro en persona." },
                { icono: <ClockIcon aria-hidden="true" className="size-6" />, titulo: "Unas 48 horas", texto: "Es el tiempo aproximado de viaje con Starken." },
                { icono: <ReceiptTextIcon aria-hidden="true" className="size-6" />, titulo: "Envío aparte", texto: "El costo lo cobra Starken según su ciudad." },
                {
                  icono: <FileTextIcon aria-hidden="true" className="size-6" />,
                  titulo: "Con manual",
                  texto: "Cada producto va con su manual de instalación en PDF, también el rebaje de tina.",
                },
              ]}
            />
          </Bloque>

          <Bloque id="pagos" icono={<CreditCardIcon aria-hidden="true" className="size-7" />} titulo="Cómo pagar" intro={textos["envios.pagos"]}>
            <ListaIconos
              items={[
                { icono: <LandmarkIcon aria-hidden="true" className="size-6" />, titulo: "Transferencia", texto: "Le enviamos los datos por WhatsApp." },
                { icono: <BanknoteIcon aria-hidden="true" className="size-6" />, titulo: "Efectivo", texto: "Lo acordamos con usted por WhatsApp." },
                { icono: <CreditCardIcon aria-hidden="true" className="size-6" />, titulo: "Tarjeta", texto: "Le mandamos un link de pago." },
                { icono: <ReceiptTextIcon aria-hidden="true" className="size-6" />, titulo: "Boleta o factura", texto: "Como usted prefiera." },
              ]}
            />
          </Bloque>

          <Bloque id="garantia" icono={<ShieldCheckIcon aria-hidden="true" className="size-7" />} titulo="Garantía y cambios">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="titulo-3">Garantía de {garantia}</h3>
                <Lista items={lineas(textos["garantia.cubre"])} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="titulo-3">Cambios</h3>
                <p>Le cambiamos el producto si:</p>
                <Lista items={lineas(textos["garantia.cambios"])} />
              </div>
            </div>
            <Aviso icono={<WrenchIcon aria-hidden="true" className="size-6" />} titulo="Visita técnica por fallas fuera de garantía">
              {textos["garantia.visita_tecnica"]}
            </Aviso>
          </Bloque>

          <Bloque id="quien-vende" icono={<UserIcon aria-hidden="true" className="size-7" />} titulo="Quién vende y horario">
            <ListaIconos
              items={[
                {
                  icono: <UserIcon aria-hidden="true" className="size-6" />,
                  titulo: "Tecnihome ayudando con sentido",
                  // TODO(dueño): agregar el nombre del dueño cuando lo envíe (sin RUT).
                  texto: "Vende una persona natural con 10 años de experiencia instalando en casas.",
                },
                {
                  icono: <ClockIcon aria-hidden="true" className="size-6" />,
                  titulo: textoHorario(horario),
                  texto: `${textos["atencion.respuesta"]} dentro del horario.`,
                },
              ]}
            />
          </Bloque>

          {/* Cierre */}
          <div className="flex flex-col items-start gap-6 rounded-imagen bg-texto px-6 py-10 text-white lg:px-10">
            <div className="flex max-w-[36rem] flex-col gap-3">
              <h2 className="titulo-seccion text-white!">¿Le quedó alguna duda?</h2>
              <p className="text-white/90">Escríbanos o llámenos y le explicamos su caso, sin compromiso.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <BotonWhatsApp texto="Escribir por WhatsApp" mensaje={MENSAJE_ASESORIA} />
              <Button asChild variant="claro" size="lg">
                <a href={LINK_LLAMAR}>
                  <PhoneIcon aria-hidden="true" />
                  Llamar al <span className="precio">{WHATSAPP_VISIBLE}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ───────── Piezas de esta página ───────── */

function Bloque({
  id,
  icono,
  titulo,
  intro,
  children,
}: {
  id: string;
  icono: ReactNode;
  titulo: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`titulo-${id}`} className="flex scroll-mt-28 flex-col gap-6 border-t border-border pt-10 lg:pt-14">
      <div className="flex items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-boton bg-secondary text-primary">{icono}</span>
        <h2 id={`titulo-${id}`} className="titulo-seccion">
          {titulo}
        </h2>
      </div>
      {intro && <p className="max-w-[65ch] text-xl text-muted-foreground">{intro}</p>}
      {children}
    </section>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <CheckIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" strokeWidth={3} />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Lista de datos con ícono, en dos columnas: reemplaza las grillas de tarjetas iguales. */
function ListaIconos({ items }: { items: { icono: ReactNode; titulo: string; texto: string }[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.titulo} className="flex gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-boton bg-panel text-primary">{i.icono}</span>
          <span className="flex flex-col">
            <span className="font-bold">{i.titulo}</span>
            <span className="text-muted-foreground">{i.texto}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Aviso({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-tarjeta bg-panel p-5">
      <span className="mt-0.5 text-primary">{icono}</span>
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-bold">{titulo}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}

function TarjetaResumen({ icono, titulo, columna }: { icono: ReactNode; titulo: string; columna: "rm" | "regiones" }) {
  return (
    <div className="flex flex-col gap-3 rounded-tarjeta border border-border bg-background p-6 sombra-tarjeta">
      <div className="flex items-center gap-3 text-primary">
        {icono}
        <h3 className="titulo-3">{titulo}</h3>
      </div>
      <dl className="divide-y divide-border">
        {COMPARACION.map((f) => (
          <div key={f.tema} className="flex flex-col py-2">
            <dt className="font-bold">{f.tema}</dt>
            <dd>{f[columna]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
