# Diseño y arquitectura técnica: Tecnihome ayudando con sentido

Nov 29, 2026 · @Felipe

## Introducción

Este documento define **cómo se construye** la página de Tecnihome ayudando con sentido: diseño visual, páginas, formato de los mensajes de WhatsApp, stack, modelo de datos, seguridad y publicación. Es la guía técnica para programar; cada decisión aquí responde a un requerimiento del documento de requerimientos.

**Documentos del proyecto** (cada tema vive en un solo documento):

| Documento | Responde a | Contenido |
| --- | --- | --- |
| [Requerimientos](01_requerimientos.md) | ¿Qué debe hacer la página? | Alcance, actores, requerimientos funcionales y no funcionales |
| Diseño y arquitectura técnica (este) | ¿Cómo se construye? | Diseño, páginas, WhatsApp, stack, datos, seguridad, publicación |
| [Plan de trabajo y pendientes](03_plan_y_pendientes.md) | ¿Cuándo y qué falta? | Datos pendientes del dueño, decisiones tomadas y tareas por día |

## Índice

1. Diseño visual
2. Mapa del sitio
3. Cotización por WhatsApp
4. Arquitectura y stack
5. Modelo de datos
6. Seguridad
7. Publicación, dominio y SEO

## 1. Diseño visual

La paleta sale de la guía de colores para el entorno del adulto mayor (blanco, amarillo, naranja, verde y azul), ajustada para que todo texto tenga un contraste de 4,5:1 o más.

**Colores fijos (todos los temas)**

| Rol | Color | Contraste |
| --- | --- | --- |
| Fondo principal | Blanco `#FFFFFF` | — |
| Texto | Azul noche `#1F2A44` | 14,3:1 sobre blanco |
| Botón de WhatsApp | Verde `#157347` con texto blanco | 5,9:1 |

**Temas que elige el dueño (RF-25)**

| Tema | Fondo de sección | Títulos y links | Etiquetas (con texto `#1F2A44`) |
| --- | --- | --- | --- |
| Cálido (por defecto) | `#FFF8E6` | `#1E5AA8` (6,4:1) | `#FFD84D` |
| Calma | `#EAF2FB` | `#1E5AA8` (6,0:1) | `#BFD9F5` |
| Fresco | `#EAF6EE` | `#1B6B3A` (5,9:1) | `#BFE6CB` |
| Energía | `#FFF1E3` | `#A8480A` (5,3:1) | `#F28C28` |

No usar: amarillo ni naranja como color de texto sobre fondo claro (1,4:1 y 2,5:1 sobre blanco), ni el verde oficial de WhatsApp `#25D366` con texto blanco (2,0:1). Sobre el azul noche `#1F2A44` el amarillo sí se puede usar como texto (más de 10:1).

**Tipografía:** Atkinson Hyperlegible (Google Fonts). Texto 18 px mínimo; títulos 28–32 px, salvo el título principal de la portada, que llega a 44 px en pantallas grandes; interlineado 1,6.

**Estilo de la página (decidido el 30/11)**

Referencias: [mentoracare.cl](https://mentoracare.cl/servicios), [situ.care](https://situ.care/), [yotecuidosiempre.cl](https://yotecuidosiempre.cl/) y [theoduloz.cl](https://www.theoduloz.cl/). De ellas se toma:

- Fotos grandes de personas mayores y de baños reales (no dibujos), con esquinas muy redondeadas
- Portada dividida: texto a la izquierda, foto a la derecha con una tarjeta flotante encima; una parte del título en el color del tema
- Barra superior con cobertura, horario y teléfono; botón "Cotizar" verde en el encabezado
- Franja de confianza con cifras (10 años, 6 meses de garantía, 10 días hábiles, todo Chile)
- Tarjetas de producto con foto, chips de "Ideal para" y los dos precios lado a lado
- Tarjetas de beneficios en tonos pastel; "Cómo funciona" con pasos numerados unidos por una línea
- Secciones alternadas entre fondo claro, fondo de sección y azul noche

Mientras no lleguen las fotos y el logo del dueño, se usan fotos de muestra de Unsplash (solo en desarrollo; `images.unsplash.com` está permitido en `next.config.ts` y se quita antes de publicar) y un logo provisorio.

**Reglas de accesibilidad**

- Botones de 48 px de alto mínimo, con texto (no solo ícono)
- El color nunca es la única señal: "Agotado" se escribe
- Sin animaciones que distraigan; pocas opciones por pantalla
- Diseño mobile-first que soporta zoom sin romperse
- Lenguaje simple, sin tecnicismos

## 2. Mapa del sitio

| Ruta | Página | Contenido | Requerimientos |
| --- | --- | --- | --- |
| `/` | Inicio | Quién es, qué vende, "cómo funciona" en 3 pasos, destacados, reseñas, WhatsApp | RF-01 |
| `/productos` | Catálogo | Tarjetas con foto, nombre y precio "desde" | RF-02 |
| `/productos/[slug]` | Ficha de producto | Fotos, descripción, selector de opción, botón de cotizar | RF-03, RF-04, RF-05 |
| `/despacho-e-instalacion` | Despacho, pagos e instalación | Instalación en toda la Región Metropolitana (10 días hábiles, visita técnica $60.000), envíos a regiones con manual, pagos | RF-10 |
| `/preguntas-frecuentes` | Preguntas frecuentes | Acordeón | RF-11 |
| `/contacto` | Contacto | WhatsApp, horario (lunes a viernes, 9:00–19:00) y cobertura | RF-12 |
| `/admin/login` | Ingreso del dueño | Correo y contraseña, link "Olvidé mi contraseña"; **queda fuera de la protección del proxy** | RF-15 |
| `/admin/restablecer-contrasena` | Restablecer contraseña | Pide el correo y envía el link de Supabase; al volver desde el correo, permite escribir la nueva contraseña. Fuera del proxy; su URL se registra en Supabase (*Redirect URLs*) | RF-16 |
| `/admin` | Panel del dueño (inicio) | Resumen y botón "Cerrar sesión"; sin link en el menú público | RF-17 |
| `/admin/productos` | Productos | Crear, editar, borrar, fotos, agotado, destacado | RF-18 a RF-23 |
| `/admin/productos/[id]/variantes` | Variantes | Crear, editar y borrar variantes con sus dos precios | RF-27 |
| `/admin/productos/[id]/manual` | Manual PDF | Subir o reemplazar el manual de instalación | RF-29 |
| `/admin/resenas` | Reseñas | Agregar, editar, ocultar y borrar reseñas | RF-31 |
| `/admin/clics` | Clics de WhatsApp | Clics por producto y por mes | RF-24 |
| `/admin/apariencia` | Apariencia | Elegir uno de los 4 temas | RF-25 |

Todo `/admin/*` (salvo login y restablecer contraseña) pasa por `proxy.ts` (en Next.js 16, `middleware` se renombró a `proxy`) y, además, cada página y server action del panel verifica que el usuario sea admin.

En todas las páginas públicas: botón flotante de WhatsApp (RF-07) y pie de página con horario y quién vende (sin redes sociales por ahora).

## 3. Cotización por WhatsApp

El link es `https://wa.me/56973812422?text=<mensaje>`, con el mensaje codificado con `encodeURIComponent`. El número queda fijo en el código, nunca se lee de la base de datos. La dirección del sitio sale de la variable `NEXT_PUBLIC_SITE_URL` (así funciona igual en local, en las vistas previas de Vercel y con el dominio definitivo).

```ts
const WHATSAPP = "56973812422";

function linkWhatsApp(
  p: { nombre: string; slug: string },
  variante: { nombre: string } | null, // null si el producto tiene una sola variante
  opcion: "solo" | "instalado",
  precio: number,
) {
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/productos/${p.slug}`;
  const mensaje =
    `Hola, quiero cotizar este producto:\n` +
    `*${p.nombre}*${variante ? ` – ${variante.nombre}` : ""}\n` +
    `Opción: ${opcion === "instalado" ? "con instalación" : "solo el accesorio"}\n` +
    `Precio: $${precio.toLocaleString("es-CL")}\n` +
    `Lo vi aquí: ${url}`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
```

| Botón | Mensaje prellenado |
| --- | --- |
| Cotizar producto (RF-05) | Producto, variante, opción, precio y link a la ficha (código de arriba) |
| Asesoría (RF-06) | "Hola, no sé qué producto necesito. ¿Me pueden orientar?" |
| Flotante y contacto (RF-07) | "Hola, vengo desde la página web y quiero hacer una consulta." |

Cada clic se registra en la tabla `clics` **en segundo plano** (`navigator.sendBeacon` a un route handler), sin esperar respuesta, para que WhatsApp se abra al instante (RF-13). Fuera de lunes a viernes de 9:00 a 19:00 en hora de `America/Santiago` se muestra el aviso "Te responderemos el próximo día hábil desde las 9:00" (RF-08); por ahora no se consideran feriados.

## 4. Arquitectura y stack

| Capa | Tecnología | Rol |
| --- | --- | --- |
| Frontend | Next.js (App Router) + TypeScript + Tailwind CSS | Páginas públicas y panel |
| Backend | Server actions y route handlers de Next.js | Lógica del panel y registro de clics |
| Base de datos | Supabase (PostgreSQL) con RLS | Productos, categorías, clics, configuración, admins |
| Login | Supabase Auth | Solo la cuenta del dueño |
| Archivos | Supabase Storage | Buckets `fotos` y `manuales`, de lectura pública |
| Validación | Zod | Todo dato que entra al servidor |
| Hosting | Vercel | Despliegue automático en cada push a `main` |
| Código | GitHub (usuario Vanzyuwu) | Repositorio con README |

**Flujo de una visita:** el navegador pide una página → Vercel entrega una versión generada con ISR (los productos se leen de Supabase y se cachean) → al tocar "Cotizar" se registra el clic y se abre WhatsApp.

**Flujo del panel:** el dueño inicia sesión → `proxy.ts` verifica la sesión en `/admin` → cada server action vuelve a verificar que sea admin, valida con Zod y escribe en Supabase → se revalida la caché de las páginas afectadas.

**Temas de color:** cada tema es un grupo de variables CSS (`--color-seccion`, `--color-titulo`, `--color-etiqueta`) que Tailwind consume (Tailwind v4: se declaran en `app/globals.css` con `@theme`, sin `tailwind.config`). El tema se aplica con un atributo `data-tema` en `<html>`; el activo se lee de la tabla `configuracion` y, si la base no responde, se usa "Cálido".

**Variables de entorno**

| Variable | Dónde se usa | ¿Pública? |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Navegador y servidor | Sí |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Navegador y servidor (clave *publishable*, reemplaza a la antigua anon key) | Sí |
| `NEXT_PUBLIC_SITE_URL` | Links de WhatsApp, SEO | Sí |
| `SUPABASE_SECRET_KEY` | Solo servidor, si algún proceso lo necesita (reemplaza a la antigua service\_role) | **No** |
| `CLICS_SECRETO` | Solo servidor: base de la sal diaria del hash de clics | **No** |

**Estructura de carpetas**

```
proxy.ts            protección de /admin (salvo login y restablecer contraseña)
app/
  (publico)/page.tsx, productos/, despacho-e-instalacion/, preguntas-frecuentes/, contacto/
  admin/  login/, restablecer-contrasena/, productos/ (con variantes y manual), resenas/, clics/, apariencia/
  api/clics/        route handler que recibe los clics
lib/  supabase/ (cliente servidor y navegador), whatsapp.ts, temas.ts, validaciones.ts
components/  BotonWhatsApp, TarjetaProducto, SelectorOpcion, ...
supabase/  migrations/ (tablas, políticas RLS y buckets en SQL)
```

## 5. Modelo de datos

Todas las tablas se crean el martes, en migraciones SQL dentro de `supabase/migrations/`.

| Tabla | Columnas principales | Lectura | Escritura |
| --- | --- | --- | --- |
| `admins` | `user_id` (referencia a `auth.users`) | Solo admin | Nadie desde la app (se carga a mano) |
| `categorias` | `id`, `nombre`, `orden` | Público | Solo admin |
| `productos` | `id`, `slug`, `nombre`, `descripcion`, `material`, `medidas`, `categoria_id`, `fotos` (lista de rutas en el bucket `fotos`), `foto_principal`, `manual_pdf` (ruta en el bucket `manuales`, nullable; RF-28/RF-29), `agotado`, `destacado`, `activo`, `creado_en` | Público (solo `activo = true`) | Solo admin |
| `variantes` | `id`, `producto_id`, `nombre` (ej. "60 cm"), `descripcion`, `precio_solo`, `precio_instalado`, `orden`, `activo` | Público (solo activas) | Solo admin |
| `clics` | `id`, `producto_id` (nullable para asesoría/flotante), `variante_id` (nullable), `tipo` (`producto`, `asesoria`, `general`), `opcion` (`solo`, `instalado`, nullable), `creado_en` | Solo admin | Solo vía función `registrar_clic` |
| `limite_clics` | `hash`, `cantidad`, `creado_en` | Nadie desde la app | Solo vía función `registrar_clic` |
| `configuracion` | `id` (fila única), `tema` (`calido`, `calma`, `fresco`, `energia`) | Público | Solo admin |
| `resenas` | `id`, `nombre` (o iniciales), `comuna`, `texto`, `visible`, `creado_en` | Público (solo visibles) | Solo admin |

**Variantes (RF-26, RF-27):** los precios viven **solo** en `variantes`; `productos` no tiene columnas de precio. Un producto sin versiones tiene una sola variante. El catálogo muestra el precio "desde" (la variante activa más barata).

**Reseñas (RF-30, RF-31):** la sección del inicio no se muestra mientras no haya reseñas visibles.

**Límite de clics (RNF-15, RNF-26):** el route handler calcula `sha256(IP + user agent + sal del día)`, donde la sal del día se deriva de `CLICS_SECRETO` y la fecha. Ese hash va solo a `limite_clics` (nunca a `clics`), sirve para cortar a los visitantes que superan el tope y las filas se borran a las 24 horas. El tope exacto se define al implementarlo (jueves).

**Storage:** bucket `fotos` (solo `image/jpeg`, `image/png`, `image/webp`, hasta 5 MB) y bucket `manuales` (solo `application/pdf`, hasta 10 MB). Ambos con lectura pública y escritura solo admin.

**Datos de muestra:** mientras no lleguen los datos reales, se cargan los 3 productos con variantes y fotos de muestra (de internet, solo para desarrollo, nunca en producción).

Precios en pesos chilenos, enteros, con IVA incluido. Los clics no guardan IP ni datos del visitante; solo el hash temporal de `limite_clics`.

## 6. Seguridad

La página no maneja pagos ni datos de clientes; lo crítico es la cuenta del dueño y los permisos de escritura. Los tres controles indispensables: **registro público desactivado, RLS en todas las tablas y secret key de Supabase fuera del frontend.**

**Modelo de amenazas**

| Activo | Riesgo | Control |
| --- | --- | --- |
| Cuenta del dueño | Robo o adivinación de contraseña | Contraseña larga, 2FA, límite de intentos de Supabase |
| Base de datos | Escritura sin permiso | RLS con verificación de admin |
| Claves del proyecto | Filtración en GitHub | Variables de entorno, push protection |
| Dominio | Vencimiento o robo de la cuenta NIC | Aviso de vencimiento, 2FA en el correo del titular |
| Contador de clics | Bots que inflan números | Límite por visitante, filtro de bots |

**Autenticación**

- Registro público desactivado en Supabase Auth; la única cuenta se crea a mano
- Ser admin se verifica contra la tabla `admins`, no solo "tener sesión"
- En el servidor se usa `supabase.auth.getUser()` (valida el token), no `getSession()`
- 2FA (TOTP) disponible para el dueño; obligatorio en las cuentas del desarrollador

**Autorización (RLS)**

```sql
alter table productos enable row level security;

create policy "lectura publica" on productos
  for select using (activo = true);

create policy "solo admin escribe" on productos
  for all using (exists (select 1 from admins where user_id = auth.uid()));
```

Mismo patrón para `categorias`, `variantes`, `configuracion` y `resenas`. `clics` y `limite_clics` solo se escriben con la función `registrar_clic`, que valida tipo y opción y aplica el tope. Storage: buckets `fotos` y `manuales` según la sección 5.

**Secretos**

- La *publishable key* puede ir al navegador; la *secret key* nunca (ni con prefijo `NEXT_PUBLIC_`), igual que `CLICS_SECRETO`
- `.env.local` en `.gitignore`; en producción, variables de entorno de Vercel
- Secret scanning y push protection activos en GitHub

**Código**

- `/admin` protegido por `proxy.ts` **y** por verificación en cada server action (no confiar solo en el proxy, antes llamado middleware: ver CVE-2025-29927 de Next.js)
- Validación con Zod de todo lo que entra
- Sin `dangerouslySetInnerHTML`; descripciones como texto plano
- Número de WhatsApp fijo en el código
- Confirmación antes de borrar

**Cabeceras HTTP** (en `next.config.ts`; meta: nota A en securityheaders.com)

| Cabecera | Valor |
| --- | --- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `Content-Security-Policy` | Estática, sin *nonce* (para mantener ISR): `default-src 'self'`; `script-src 'self' 'unsafe-inline'`; `style-src 'self' 'unsafe-inline'`; imágenes y conexiones solo del propio dominio y de Supabase; `frame-ancestors 'none'` |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

**Cuentas externas:** 2FA en GitHub, Vercel, Supabase, Google y el correo del dueño; contraseña fuerte y aviso de vencimiento en NIC Chile.

**Respaldos y disponibilidad**

- `pg_dump` semanal (o GitHub Action programada), porque el plan gratuito de Supabase podría no incluir respaldos descargables; verificar condiciones vigentes
- Copia de las fotos originales fuera de Supabase
- ISR para que el sitio siga funcionando si el proyecto gratuito de Supabase se pausa por inactividad

**Dependencias y monitoreo:** Dependabot activo, `npm audit` antes de publicar, revisión periódica de los logs de autenticación.

**Respuesta ante incidentes**

1. Cambiar la contraseña del dueño y cerrar todas las sesiones
2. Rotar las claves en Supabase y actualizarlas en Vercel
3. Restaurar desde el último respaldo
4. Revisar logs para entender qué pasó
5. Avisar al dueño

## 7. Publicación, dominio y SEO

**Publicación**

- Vercel conectado al repositorio de GitHub; cada push a `main` publica; los pull requests generan vista previa
- Variables de entorno en Vercel: las de la tabla de la sección 4 (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`, `CLICS_SECRETO` y, solo si algún proceso de servidor la necesita, `SUPABASE_SECRET_KEY`, nunca con `NEXT_PUBLIC_`)
- HTTPS automático de Vercel

**Dominio**

- `tecnihome.cl` (propuesto; verificar disponibilidad), registrado en NIC Chile a nombre del dueño
- Configuración DNS en NIC Chile apuntando a Vercel; `www` redirige al dominio principal

**SEO**

- Título y descripción propios por página (API `metadata` de Next.js), con términos como "barra de seguridad baño adulto mayor"
- Imágenes Open Graph para la vista previa al compartir en WhatsApp y Facebook
- `sitemap.xml` y `robots.txt` generados por Next.js; `/admin` excluido de buscadores
- Google Business Profile del negocio con link a la página
