import { ArrowRightIcon, ClockIcon, HouseIcon, MapPinIcon, PhoneIcon, UserIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BannerPagina } from "@/components/BannerPagina";
import { BotonWhatsApp, IconoWhatsApp } from "@/components/BotonWhatsApp";
import { Button } from "@/components/ui/button";
import { obtenerApariencia, obtenerHorario, obtenerTextos } from "@/lib/contenido";
import { hora, textoHorario } from "@/lib/horario";
import { LINK_LLAMAR, MENSAJE_GENERAL, WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/**
 * Contacto (RF-12), versión "Tienda clara" (DESIGN.md): las dos formas de
 * contacto en grande (mismo número para WhatsApp y llamadas) y, al lado,
 * los datos útiles en una lista simple. Sin redes sociales (el dueño no tiene).
 */

export const metadata: Metadata = {
  title: "Contacto | Tecnihome ayudando con sentido",
  description:
    "Escríbanos por WhatsApp o llámenos al +56 9 7381 2422. Instalamos en toda la Región Metropolitana y enviamos a todo Chile.",
};

export default async function PaginaContacto() {
  const [textos, horario, { fotos }] = await Promise.all([obtenerTextos(), obtenerHorario(), obtenerApariencia()]);
  const horarioTexto = textoHorario(horario);
  const minuscula = horarioTexto.charAt(0).toLowerCase() + horarioTexto.slice(1);

  return (
    <>
      <BannerPagina titulo="Contacto" bajada={`${textos["contacto.bajada"]} Atendemos ${minuscula}.`} foto={fotos.contacto} posicionFoto="center 30%" />

      <section aria-labelledby="titulo-formas">
        <div className="contenedor grid gap-10 py-12 lg:grid-cols-[1.7fr_1fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="titulo-formas" className="titulo-seccion">
                ¿Cómo prefiere contactarnos?
              </h2>
              <p className="text-xl text-muted-foreground">Es el mismo número para WhatsApp y para llamadas.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-4 rounded-tarjeta border border-border bg-background p-6 sombra-tarjeta sm:p-8">
                <span className="flex size-14 items-center justify-center rounded-boton bg-whatsapp/10 text-whatsapp">
                  <IconoWhatsApp tamano={30} />
                </span>
                <h3 className="titulo-3">Por WhatsApp</h3>
                <p className="flex-1 text-muted-foreground">
                  Es la forma más rápida. Puede mandarnos una foto del baño. {textos["atencion.respuesta"]} dentro del horario.
                </p>
                <BotonWhatsApp texto="Escribir por WhatsApp" mensaje={MENSAJE_GENERAL} className="w-full px-4 whitespace-normal" />
              </div>

              <div className="flex flex-col gap-4 rounded-tarjeta border border-border bg-background p-6 sombra-tarjeta sm:p-8">
                <span className="flex size-14 items-center justify-center rounded-boton bg-secondary text-primary">
                  <PhoneIcon aria-hidden="true" className="size-7" />
                </span>
                <h3 className="titulo-3">Por teléfono</h3>
                <p className="flex-1 text-muted-foreground">Si prefiere conversar, llámenos y le explicamos todo por teléfono.</p>
                <Button asChild variant="contorno" size="lg" className="w-full">
                  <a href={LINK_LLAMAR}>
                    <PhoneIcon aria-hidden="true" />
                    <span className="precio">{WHATSAPP_VISIBLE}</span>
                    <span className="sr-only">(llamar)</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Datos útiles, en una lista simple */}
          <aside aria-labelledby="titulo-datos" className="flex flex-col gap-5 rounded-tarjeta bg-panel p-6 sm:p-8 lg:self-start">
            <h2 id="titulo-datos" className="titulo-3">
              Antes de escribirnos
            </h2>
            <ul className="flex flex-col divide-y divide-border">
              <Dato icono={<ClockIcon aria-hidden="true" className="size-6" />} titulo="Horario de atención">
                {horarioTexto}. Si nos escribe fuera de horario, le respondemos el próximo día de atención desde las {hora(horario.inicio)}.
              </Dato>
              <Dato icono={<MapPinIcon aria-hidden="true" className="size-6" />} titulo="Dónde atendemos">
                Instalamos en toda la Región Metropolitana y enviamos a todo Chile por Starken.
              </Dato>
              <Dato icono={<HouseIcon aria-hidden="true" className="size-6" />} titulo="No tenemos local">
                Vamos a su casa a instalar, o le enviamos el producto a su domicilio. No hay retiro en persona.
              </Dato>
              <Dato icono={<UserIcon aria-hidden="true" className="size-6" />} titulo="Quién vende">
                {/* TODO(dueño): agregar el nombre del dueño cuando lo envíe (sin RUT). */}
                Tecnihome ayudando con sentido: una persona natural con 10 años de experiencia instalando en casas.
              </Dato>
            </ul>
            <Link
              href="/despacho-e-instalacion"
              className="inline-flex min-h-12 w-fit items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
            >
              Ver envíos, instalación y pagos
              <ArrowRightIcon aria-hidden="true" className="size-5" />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}

function Dato({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 py-4 first:pt-0">
      <span className="mt-0.5 text-primary">{icono}</span>
      <span className="flex flex-col gap-1">
        <span className="font-bold">{titulo}</span>
        <span className="text-muted-foreground">{children}</span>
      </span>
    </li>
  );
}
