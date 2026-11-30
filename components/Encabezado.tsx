import Link from "next/link";

/** Links del menú. Por ahora apuntan a secciones del inicio; las páginas
 *  propias (catálogo, despacho, preguntas, contacto) llegan martes y miércoles. */
const MENU = [
  { href: "/#productos", texto: "Productos" },
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#envios", texto: "Envíos e instalación" },
];

export function Encabezado() {
  return (
    <header className="border-b border-texto/10 bg-fondo">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex w-fit flex-col leading-tight">
          <span className="text-2xl font-bold text-titulo">Tecnihome</span>
          <span className="font-bold">ayudando con sentido</span>
        </Link>

        <nav aria-label="Menú principal">
          <ul className="flex flex-wrap gap-x-2 gap-y-1">
            {MENU.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-12 items-center rounded-lg px-3 font-bold underline-offset-4 hover:bg-seccion hover:underline"
                >
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
