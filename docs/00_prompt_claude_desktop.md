# Proyecto: página web "Tecnihome ayudando con sentido"

Hola Claude. Vamos a construir desde cero la página web de un negocio familiar. Yo soy Felipe, Ingeniero en Informática (GitHub: Vanzyuwu), y este proyecto también va a ir a mi portafolio, así que quiero código limpio y profesional.

## Documentación (léela antes de escribir código)

Toda la planificación está en tres archivos Markdown, en la misma carpeta que este prompt. Cada tema vive en uno solo:

1. `01_requerimientos.md`: **qué** debe hacer la página (requerimientos funcionales y no funcionales).
2. `02_diseno_y_arquitectura.md`: **cómo** se construye (diseño, rutas, WhatsApp, stack, modelo de datos, seguridad, publicación).
3. `03_plan_y_pendientes.md`: **cuándo** se hace cada cosa y **qué falta** del dueño.

Sugerencia: copia estos archivos a una carpeta `docs/` dentro del repositorio para tenerlos siempre a mano. Si algo de lo que te pido aquí choca con los documentos, mandan los documentos y me avisas.

## Resumen del proyecto

- **Negocio:** vende e instala accesorios de seguridad para personas con movilidad reducida (barras de baño, barras de tina, rebaje de tina). Público: adultos mayores y sus familias.
- **Modelo:** catálogo con cotización por WhatsApp. **No hay carrito, ni pago en línea, ni cuentas de clientes.**
- **Login:** solo el dueño, en un panel privado `/admin` para administrar productos, variantes, fotos, manuales PDF, reseñas, tema de colores y ver clics de WhatsApp.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (PostgreSQL, Auth, Storage) + Vercel. Validación con Zod.
- **WhatsApp:** `https://wa.me/56973812422?text=<mensaje codificado>`, con un mensaje distinto por producto, variante y opción. El número va fijo en el código.
- **Accesibilidad (obligatoria):** tipografía Atkinson Hyperlegible, texto de 18 px mínimo, botones de 48 px de alto mínimo, contraste de 4,5:1 o más, mobile-first, lenguaje simple. El botón de WhatsApp siempre es verde `#157347`.

## Reglas de seguridad que no se negocian

1. Registro público desactivado en Supabase Auth. Solo existe la cuenta del dueño.
2. RLS activado en **todas** las tablas. Para escribir hay que estar en la tabla `admins`, no basta con tener sesión.
3. La *secret key* de Supabase (antes `service_role`) nunca llega al navegador ni lleva el prefijo `NEXT_PUBLIC_`.
4. `/admin` se protege con `proxy.ts` (en Next.js 16 reemplaza a `middleware`) **y** con verificación de admin en cada server action (usando `getUser()`).
5. `.env.local` en `.gitignore`. Nunca escribas claves reales en el código ni en los commits.

## Cómo quiero que trabajemos

- Explícame en español lo que haces y por qué, en pocas palabras. Estoy aprendiendo y quiero entender el código.
- Avanza paso a paso. Antes de instalar algo grande o tomar una decisión de arquitectura que no esté en los documentos, pregúntame.
- Haz un commit por cada paso lógico, con mensajes claros en español.
- Cuando algo dependa de mí (crear cuentas, poner claves, configurar Supabase en su panel web), detente y dame instrucciones exactas.
- Cuando termines cada tarea, dime cuál del plan quedó lista para marcarla.

## Tarea de hoy (lunes 30 de noviembre): base del proyecto

Solo esto. No avances a las tareas del martes sin preguntarme.

1. Crear el proyecto Next.js con TypeScript, Tailwind, ESLint y App Router.
2. Dejar la estructura de carpetas del documento de diseño (sección 4): `app/(publico)`, `app/admin`, `lib/`, `components/`, `supabase/migrations/`.
3. Configurar la tipografía Atkinson Hyperlegible y los colores base, con el tema de colores como variables CSS (`--color-seccion`, `--color-titulo`, `--color-etiqueta`) que Tailwind pueda usar. Tema por defecto: "Cálido" (valores en la sección 1 del documento de diseño).
4. Crear `lib/supabase/` con los clientes de servidor y de navegador (paquete `@supabase/ssr`), leyendo las variables de entorno. Crear `.env.example` sin valores reales.
5. Una página de inicio provisoria con el nombre "Tecnihome ayudando con sentido" y un botón de WhatsApp funcional, para probar el diseño y el deploy.
6. Revisar que `.gitignore` incluya `.env*.local`.
7. Escribir un README inicial: qué es el proyecto, el stack y cómo correrlo en local.
8. Guiarme para subirlo a GitHub y conectarlo a Vercel (yo hago los clics; tú me dices cuáles).
9. Guiarme en Supabase: crear el proyecto, desactivar el registro público y crear la cuenta del dueño a mano.

Al final, dame un resumen corto de lo que quedó hecho y lo que viene el martes.

Para empezar, confirma que leíste los tres archivos y dime si ves alguna contradicción o algo que falte antes de partir.
