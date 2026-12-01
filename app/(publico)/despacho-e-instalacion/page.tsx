import {
  BanknoteIcon,
  CalendarCheckIcon,
  CheckIcon,
  ClockIcon,
  CreditCardIcon,
  FileTextIcon,
  HouseIcon,
  LandmarkIcon,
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
import { TituloSeccion } from "@/components/TituloSeccion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FOTO_ENVIOS } from "@/lib/datos-ejemplo";
import { LINK_LLAMAR, MENSAJE_ASESORIA, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Envíos, instalación y pagos (RF-10, RNF-19 Ley del Consumidor).
 * Solo datos confirmados por el dueño (docs/01 §1 y docs/03 "Decisiones").
 * Lo que falta confirmar va marcado con TODO.
 */

export const metadata: Metadata = {
  title: "Envíos, instalación y pagos | Tecnihome ayudando con sentido",
  description:
    "Instalación de barras de seguridad en toda la Región Metropolitana en hasta 10 días hábiles. Envíos a regiones por Starken con manual de instalación. Pagos, garantía de 6 meses y cambios.",
};

const SECCIONES = [
  { id: "instalacion", texto: "Instalación en la RM" },
  { id: "regiones", texto: "Envíos a regiones" },
  { id: "pagos", texto: "Cómo pagar" },
  { id: "garantia", texto: "Garantía y cambios" },
  { id: "quien-vende", texto: "Quién vende" },
];

const COMPARACION: { tema: string; rm: ReactNode; regiones: ReactNode }[] = [
  { tema: "¿Lo instalan?", rm: "Sí, vamos a su casa y lo dejamos instalado", regiones: "No, se lo enviamos para instalarlo" },
  { tema: "Plazo", rm: "Hasta 10 días hábiles", regiones: "Unas 48 horas de viaje por Starken" },
  { tema: "Costo de envío", rm: "Incluido en el precio instalado", regiones: "Lo cobra Starken según su ciudad" },
  { tema: "Manual de instalación", rm: "No se necesita", regiones: "Sí, en PDF" },
  { tema: "Precio", rm: 'El precio "Instalado en su casa"', regiones: 'El precio "Solo el producto"' },
];

export default function PaginaEnvios() {
  return (
    <>
      <BannerPagina
        titulo="Envíos, instalación y pagos"
        bajada="Instalamos en su casa en toda la Región Metropolitana y enviamos a todo Chile. Aquí le explicamos paso a paso cómo funciona, cómo pagar y qué cubre la garantía."
        foto={FOTO_ENVIOS}
        posicionFoto="center 35%"
      >
        <BotonWhatsApp texto="Cotizar por WhatsApp" />
      </BannerPagina>

      {/* Atajos a cada sección */}
      <nav aria-label="En esta página" className="border-b border-border bg-background">
        <div className="contenedor flex flex-col gap-3 py-6 lg:flex-row lg:items-center">
          <p className="font-bold">En esta página:</p>
          <ul className="flex flex-wrap gap-2">
            {SECCIONES.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-12 items-center rounded-full border-2 border-border px-4 hover:border-primary hover:text-primary"
                >
                  {s.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Resumen: RM vs regiones */}
      <section aria-labelledby="titulo-resumen" className="bg-secondary">
        <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
          <TituloSeccion id="titulo-resumen" bajada="Depende de dónde vive. Así se comparan las dos formas de recibir su producto.">
            En resumen
          </TituloSeccion>

          {/* Celular: dos tarjetas. Computador: tabla comparativa. */}
          <div className="grid gap-4 md:hidden">
            <TarjetaResumen icono={<HouseIcon aria-hidden="true" className="size-7" />} titulo="Región Metropolitana" columna="rm" />
            <TarjetaResumen icono={<TruckIcon aria-hidden="true" className="size-7" />} titulo="Regiones" columna="regiones" />
          </div>
          <div className="hidden overflow-hidden rounded-tarjeta border border-border bg-background md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Comparación entre la Región Metropolitana y regiones</caption>
              <thead className="bg-texto text-white">
                <tr>
                  <th scope="col" className="w-1/4 px-5 py-4">
                    <span className="sr-only">Tema</span>
                  </th>
                  <th scope="col" className="px-5 py-4 text-lg">
                    <span className="flex items-center gap-2">
                      <HouseIcon aria-hidden="true" className="size-6 text-etiqueta" />
                      Región Metropolitana
                    </span>
                  </th>
                  <th scope="col" className="px-5 py-4 text-lg">
                    <span className="flex items-center gap-2">
                      <TruckIcon aria-hidden="true" className="size-6 text-etiqueta" />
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
        </div>
      </section>

      {/* Instalación en la RM */}
      <Seccion id="instalacion" icono={<WrenchIcon aria-hidden="true" className="size-8" />} titulo="Instalación en la Región Metropolitana">
        <p className="max-w-[65ch] text-xl">
          Vamos a su casa, en cualquier comuna de la Región Metropolitana, y le
          dejamos el producto instalado. No tenemos local: todo se coordina en
          su domicilio.
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="gap-4 p-6">
            <h3 className="titulo-3">Qué incluye</h3>
            <Lista
              items={[
                "El producto y su instalación en su casa.",
                "Visita de un técnico con 10 años de experiencia.",
                "Garantía de 6 meses para el producto y la instalación.",
                "Plazo de hasta 10 días hábiles.",
              ]}
            />
          </Card>
          <Card className="gap-4 p-6">
            <h3 className="titulo-3">Cómo se coordina</h3>
            <ol className="flex flex-col gap-4">
              {[
                ["Escríbanos o llámenos", "Cuéntenos qué necesita. Si puede, mándenos una foto del baño."],
                ["Le confirmamos el precio y el día", "Acordamos el pago y una fecha dentro del plazo."],
                ["Vamos a su casa y lo instalamos", "En el día que acordamos con usted."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="precio flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-primary text-primary">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{t}</span>
                    {d}
                  </span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
        {/* TODO(dueño): confirmar esta información sobre tipos de muro. */}
        <Aviso icono={<HouseIcon aria-hidden="true" className="size-6" />} titulo="¿En qué muros se puede instalar?">
          Se instalan en muros de hormigón o ladrillo. En tabique se necesita un
          refuerzo interior; nuestro técnico revisa su muro antes de instalar.
        </Aviso>
      </Seccion>

      {/* Envíos a regiones */}
      <Seccion id="regiones" icono={<TruckIcon aria-hidden="true" className="size-8" />} titulo="Envíos a regiones" fondo>
        <p className="max-w-[65ch] text-xl">
          Si vive fuera de la Región Metropolitana, le enviamos el producto a su
          domicilio para que lo instale usted o alguien de confianza.
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Dato icono={<TruckIcon aria-hidden="true" className="size-7" />} titulo="Por Starken">
            Llega a su domicilio. No hay retiro en persona.
          </Dato>
          <Dato icono={<ClockIcon aria-hidden="true" className="size-7" />} titulo="Unas 48 horas">
            Es el tiempo aproximado de viaje con Starken.
          </Dato>
          <Dato icono={<ReceiptTextIcon aria-hidden="true" className="size-7" />} titulo="Envío aparte">
            El costo lo cobra Starken según su ciudad.
          </Dato>
          <Dato icono={<FileTextIcon aria-hidden="true" className="size-7" />} titulo="Con manual">
            Cada producto va con su manual de instalación en PDF, también el rebaje de tina.
          </Dato>
        </div>
      </Seccion>

      {/* Cómo pagar */}
      <Seccion id="pagos" icono={<CreditCardIcon aria-hidden="true" className="size-8" />} titulo="Cómo pagar">
        <p className="max-w-[65ch] text-xl">
          El pago se acuerda por WhatsApp y se hace <strong>antes</strong> del
          envío o de la instalación. Todos los precios incluyen IVA.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <Dato icono={<LandmarkIcon aria-hidden="true" className="size-7" />} titulo="Transferencia">
            Le enviamos los datos por WhatsApp.
          </Dato>
          <Dato icono={<BanknoteIcon aria-hidden="true" className="size-7" />} titulo="Efectivo">
            Lo acordamos con usted por WhatsApp.
          </Dato>
          <Dato icono={<CreditCardIcon aria-hidden="true" className="size-7" />} titulo="Tarjeta">
            Le mandamos un link de pago.
          </Dato>
        </div>
        <Aviso icono={<ReceiptTextIcon aria-hidden="true" className="size-6" />} titulo="Boleta o factura">
          Le entregamos boleta o factura, como usted prefiera.
        </Aviso>
      </Seccion>

      {/* Garantía y cambios */}
      <Seccion id="garantia" icono={<ShieldCheckIcon aria-hidden="true" className="size-8" />} titulo="Garantía y cambios" fondo>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="gap-4 p-6">
            <h3 className="titulo-3">Garantía de 6 meses</h3>
            <Lista items={["Cubre el producto.", "Cubre también la instalación.", "Si algo falla dentro de ese plazo, escríbanos y lo revisamos."]} />
          </Card>
          <Card className="gap-4 p-6">
            <h3 className="titulo-3">Cambios</h3>
            <p>Le cambiamos el producto si:</p>
            <Lista items={["Llega dañado.", "No es lo que usted buscaba."]} />
          </Card>
        </div>
        {/* TODO(dueño): confirmar la redacción de la visita técnica. */}
        <Aviso icono={<WrenchIcon aria-hidden="true" className="size-6" />} titulo="Visita técnica por fallas fuera de garantía">
          Si algo falla después de los 6 meses, la visita técnica cuesta{" "}
          <span className="precio">$60.000</span>.
        </Aviso>
      </Seccion>

      {/* Quién vende y horario */}
      <Seccion id="quien-vende" icono={<UserIcon aria-hidden="true" className="size-8" />} titulo="Quién vende y horario">
        <div className="grid gap-4 md:grid-cols-2">
          <Dato icono={<UserIcon aria-hidden="true" className="size-7" />} titulo="Tecnihome ayudando con sentido">
            {/* TODO(dueño): agregar el nombre del dueño cuando lo envíe (sin RUT). */}
            Vende una persona natural con 10 años de experiencia instalando en casas.
          </Dato>
          <Dato icono={<CalendarCheckIcon aria-hidden="true" className="size-7" />} titulo="Lunes a viernes, de 9:00 a 19:00">
            Le respondemos en minutos dentro del horario. No atendemos fines de semana.
          </Dato>
        </div>
      </Seccion>

      {/* Cierre */}
      <section className="py-14 lg:py-20">
        <div className="contenedor">
          <div className="flex flex-col items-start gap-6 rounded-imagen bg-texto px-6 py-10 text-white lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex max-w-[36rem] flex-col gap-3">
              <h2 className="titulo-2 text-white!">¿Le quedó alguna duda?</h2>
              <p>Escríbanos o llámenos y le explicamos su caso, sin compromiso.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <BotonWhatsApp texto="Escribir por WhatsApp" mensaje={MENSAJE_ASESORIA} />
              <Button asChild variant="claro" size="lg">
                <a href={LINK_LLAMAR}>Llamar al {WHATSAPP_VISIBLE}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────── Piezas de esta página ───────── */

function Seccion({
  id,
  icono,
  titulo,
  fondo = false,
  children,
}: {
  id: string;
  icono: ReactNode;
  titulo: string;
  fondo?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`titulo-${id}`} className={`scroll-mt-24 ${fondo ? "bg-secondary" : ""}`}>
      <div className="contenedor flex flex-col gap-8 py-14 lg:py-20">
        <div className="flex items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">{icono}</span>
          <h2 id={`titulo-${id}`} className="titulo-2">
            {titulo}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <CheckIcon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Dato({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <Card className="gap-2 p-6">
      <span className="text-primary">{icono}</span>
      <h3 className="titulo-3">{titulo}</h3>
      <p>{children}</p>
    </Card>
  );
}

function Aviso({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-tarjeta border-2 border-primary/30 bg-background p-5">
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
    <Card className="gap-3 p-6">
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
    </Card>
  );
}
