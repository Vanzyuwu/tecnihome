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

**Dirección visual (aprobada el 30/11; detalle completo en [04_propuesta_ux.md](04_propuesta_ux.md))**

- Personalidad: "el maestro ordenado": cercano, preciso y sin adornos; muestra trabajo bien hecho y precios claros
- Lo memorable está en un solo lugar: el selector "¿Qué le cuesta más en el baño?" en la portada; todo lo demás es tranquilo
- Color: base blanca, texto azul noche, color del tema para fondos de sección, el título principal, links, botones secundarios e íconos; verde solo para WhatsApp. Los demás títulos van en azul noche
- Fotos reales con luz natural: baños de verdad, manos tomando la barra; productos sobre muro blanco, todos encuadrados igual. Nunca la misma imagen en dos secciones ni baños de revista. Mientras no lleguen, ilustraciones simples y coherentes entre sí (`components/Ilustraciones.tsx`) sobre fondo neutro `#EEF1F5`
- Íconos de Lucide (`lucide-react`), de línea y siempre con texto al lado; sin emojis. El logo de WhatsApp es propio porque Lucide no incluye marcas
- Bordes por jerarquía: botones 12 px, tarjetas 20 px, fotos 24 px; casi sin sombras (solo la barra fija)
- Espaciado: 20 px a los lados en 360 px; 56 px entre secciones en celular y 96 px en computador; líneas de máximo 65 caracteres
- Movimiento solo como respuesta a una acción, con Motion (`MotionConfig reducedMotion="user"` + `LazyMotion`): abrir el menú, desplegar una respuesta, cambio del total al elegir una opción, aviso de opción faltante, y un leve hundimiento (escala 0,98) al tocar botones y tarjetas. Nada se mueve solo: no hay aparición de secciones al hacer scroll
- **Identidad:** sin un detalle gráfico repetido por ahora (descartada el 01/12 ("la barra de apoyo" no gustó); la identidad queda en la paleta, las ilustraciones y la tipografía, y se puede proponer otro detalle más adelante). Los pasos de "Cómo funciona" se unen con una línea fina y suave
- Tono: de usted, en español chileno simple
- Sin carruseles, pop-ups, menús por hover, íconos sin texto, letra gris clara, degradados ni palabras destacadas en otro color dentro de los títulos

**Escala de títulos** (utilidades en `app/globals.css`): `titulo-portada` 32 px (44 px en computador), `titulo-1` 32 px, `titulo-2` 28 px, `titulo-3` 22 px. La negrita queda para títulos, precios y botones; el resto del texto va en peso normal. Todas las secciones usan el mismo contenedor (`contenedor`: máximo 1152 px, 20 px a los lados en celular y 32 px en computador), así comparten ancho y borde izquierdo.

**Precios:** Atkinson Hyperlegible dibuja siempre el cero tachado (no tiene variante sin tachar), así que los precios usan **Figtree** en negrita con cifras tabulares (utilidad `precio`). El resto del texto sigue en Atkinson.

Mientras no lleguen las fotos y el logo del dueño, se usan ilustraciones provisorias y un logo provisorio.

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
| `/productos` | Catálogo | Banner con foto, buscador, filtros (zona del baño, orden, solo disponibles) y grilla de tarjetas con precio "desde" | RF-02 |
| `/productos/[slug]` | Ficha de producto | Fotos, descripción, selector de opción, botón de cotizar | RF-03, RF-04, RF-05 |
| `/despacho-e-instalacion` | Despacho, pagos e instalación | Instalación en toda la Región Metropolitana (10 días hábiles; garantía de 6 meses para producto e instalación; visita técnica por fallas fuera de garantía $60.000), envíos a regiones con manual, pagos | RF-10 |
| `/#preguntas` | Preguntas frecuentes | Sección del inicio (acordeón con 8 preguntas); no hay página aparte mientras sean menos de 12 | RF-11 |
| `/contacto` | Contacto | WhatsApp, horario (lunes a viernes, 9:00–19:00) y cobertura | RF-12 |
| `/admin/login` | Ingreso del dueño | Correo y contraseña, link "Olvidé mi contraseña"; **queda fuera de la protección del proxy** | RF-15 |
| `/admin/restablecer-contrasena` | Restablecer contraseña | Pide el correo y envía el link de Supabase; al volver desde el correo, permite escribir la nueva contraseña. Fuera del proxy; su URL se registra en Supabase (*Redirect URLs*) | RF-16 |
| `/admin` | Panel del dueño (inicio) | Accesos grandes a cada sección y "Cerrar sesión" siempre visible; sin link en el menú público | RF-17 |
| `/admin/productos` | Productos | Lista con buscador e interruptores "Agotado", "En el inicio" y "Visible en la página" | RF-18 a RF-23 |
| `/admin/productos/nuevo` y `/admin/productos/[id]` | Editar producto | Bloques: datos, fotos, tamaños y precios (variantes), manual PDF y zona de peligro (borrar) | RF-18 a RF-23, RF-27, RF-29, RF-34 |
| `/admin/textos` | Textos de la página | Lista de textos por página y sección; preguntas frecuentes; horario | RF-32, RF-33, RF-36 |
| `/admin/textos/[seccion]` | Editar una sección de textos | Formulario con nombre, dónde aparece, límite de caracteres y "Ver en la página" | RF-32 |
| `/admin/resenas` | Reseñas | Agregar, editar, ocultar y borrar reseñas | RF-31 |
| `/admin/cotizaciones` | Cotizaciones por WhatsApp | Clics por producto y por mes, en una tabla simple | RF-24 |
| `/admin/apariencia` | Apariencia | Elegir uno de los 4 temas con vista previa y cambiar las fotos de la página (inicio y banners) | RF-25, RF-35 |

**Menú principal (encabezado, estilo mentoracare.cl):** Inicio (`/`) · Productos (`/productos`) · Envíos e instalación (`/despacho-e-instalacion`) · Contacto (`/contacto`), más el botón verde "Cotizar" (WhatsApp). La página actual va marcada. Sobre el encabezado, una barra superior azul noche: "Instalamos en toda la Región Metropolitana · Enviamos a todo Chile" y, en computador, el horario y "Llamar al +56 9 7381 2422". "Nosotros / Quiénes somos" se agrega cuando lleguen la foto y el nombre del técnico.

Todo `/admin/*` (salvo login y restablecer contraseña) pasa por `proxy.ts` (en Next.js 16, `middleware` se renombró a `proxy`) y, además, cada página y server action del panel verifica que el usuario sea admin.

En todas las páginas públicas: barra de contacto fija abajo (RF-07) con "Cotizar por WhatsApp" y "Llamar" (`tel:+56973812422`), y pie de página con horario y el nombre de quien vende, sin RUT (sin redes sociales por ahora). En la ficha de producto la barra muestra el precio elegido y el botón de cotizar.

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
| Componentes | shadcn/ui (base Radix) en `components/ui/`, adaptados a docs/: botones de 48/56 px, texto de 18 px, colores conectados a la paleta y a los 4 temas | Botón, tarjeta, acordeón y selector de opciones accesibles |
| Íconos y movimiento | `lucide-react` y `motion` | Íconos con texto; microinteracciones que respetan "reducir movimiento" |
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
components/  ui/ (shadcn/ui adaptados), TituloSeccion, BotonWhatsApp, TarjetaProducto, FichaCotizar, Ilustraciones, ...
supabase/  migrations/ (tablas, políticas RLS y buckets en SQL)
```

## 5. Modelo de datos

Todas las tablas se crean el martes, en migraciones SQL dentro de `supabase/migrations/`.

| Tabla | Columnas principales | Lectura | Escritura |
| --- | --- | --- | --- |
| `admins` | `user_id` (referencia a `auth.users`) | Solo admin | Nadie desde la app (se carga a mano) |
| `categorias` | `id`, `nombre`, `orden` | Público | Solo admin |
| `productos` | `id`, `slug`, `nombre`, `descripcion`, `material`, `medidas`, `categoria_id`, `zonas` (lista: `WC`, `Ducha`, `Tina`; filtro del catálogo), `zona_otra` ("Otro lugar" en texto libre, 2 a 40 letras, nullable), `ideal_para` (lista de textos, máx. 6), `ilustracion` (dibujo provisorio mientras no haya foto: `barra`, `plegable`, `rebaje` o vacío), `manual_pdf` (ruta en el bucket `manuales`, nullable; RF-28/RF-29), `agotado`, `destacado`, `activo`, `a_medida` (se cotiza con visita), `unidad_precio` (ej. "metro lineal", nullable), `creado_en`, `actualizado_en` | Público (solo `activo = true`) | Solo admin |
| `variantes` | `id`, `producto_id`, `nombre` (ej. "60 cm"), `descripcion`, `precio_solo`, `precio_instalado`, `precio_referencia` (solo productos a medida), `carga_maxima_kg` (opcional: dato del fabricante; la ficha lo muestra solo si existe, nunca una cifra general), `orden`, `activo` | Público (solo activas) | Solo admin |
| `clics` | `id`, `producto_id` (nullable para asesoría/flotante), `variante_id` (nullable), `tipo` (`producto`, `asesoria`, `general`), `opcion` (`solo`, `instalado`, nullable), `creado_en` | Solo admin | Solo vía función `registrar_clic` |
| `limite_clics` | `hash`, `cantidad`, `creado_en` | Nadie desde la app | Solo vía función `registrar_clic` |
| `fotos_producto` | `id`, `producto_id`, `ruta` (bucket `fotos`), `descripcion` (obligatoria, máx. 150), `es_principal`, `orden`, `creado_en` | Público (de productos activos) | Solo admin |
| `configuracion` | `id` (fila única), `tema` (`calido`, `calma`, `fresco`, `energia`), horario (`dias_atencion`, `hora_inicio`, `hora_termino`), fotos de la página (`foto_portada`, `foto_productos`, `foto_envios`, `foto_contacto`, cada una con su `_descripcion`) | Público | Solo admin |
| `textos` | `clave` (PK, de una lista fija en el código), `valor` (texto plano), `actualizado_en` | Público | Solo admin |
| `preguntas_frecuentes` | `id`, `pregunta` (máx. 120), `respuesta` (máx. 600), `orden`, `visible`, `enlace` (opcional: `instalacion`, `regiones`, `pagos` o `garantia`; link a esa parte de Envíos) | Público (solo visibles) | Solo admin |
| `resenas` | `id`, `nombre` (o iniciales), `comuna`, `texto`, `visible`, `creado_en` | Público (solo visibles) | Solo admin |

**Variantes (RF-26, RF-27):** los precios viven **solo** en `variantes`; `productos` no tiene columnas de precio. Un producto sin versiones tiene una sola variante. El catálogo muestra el precio "desde" (la variante activa más barata).

**Reseñas (RF-30, RF-31):** la sección del inicio no se muestra mientras no haya reseñas visibles.

**Fotos (RF-21, RF-34):** cada producto tiene una sola foto con `es_principal = true` (índice único parcial) y las demás ordenadas por `orden`. La principal se ve en el catálogo, en la vitrina del inicio y arriba en la ficha; las adicionales, en la galería de la ficha. Proporción esperada 4:3 para productos y 3:2 para la foto del inicio y los banners. Las rutas en Storage llevan un nombre único (`productos/<id>/<uuid>.webp`), así reemplazar una foto no deja la anterior en caché.

**Textos editables (RF-32):** las claves posibles, su ubicación, su límite y su texto por defecto viven en `lib/textos.ts` (una sola fuente). La página lee de la tabla `textos` y, si una clave no existe o la base no responde, usa el texto por defecto. Lista completa en [Panel del dueño](05_panel_admin.md) §4.

**Límite de clics (RNF-15, RNF-26):** el route handler calcula `sha256(IP + user agent + sal del día)`, donde la sal del día se deriva de `CLICS_SECRETO` y la fecha. Ese hash va solo a `limite_clics` (nunca a `clics`), sirve para cortar a los visitantes que superan el tope y las filas se borran a las 24 horas. Tope: **30 clics por visitante cada 24 horas**. Implementación (03/12): `components/RegistroClics.tsx` escucha los clics en cualquier link `wa.me` de la parte pública y llama a `/api/clics` con `sendBeacon` (los links de cotización llevan `data-clic-*` con producto, tamaño y opción). El route handler descarta bots y pedidos de otros sitios, calcula el hash y llama a `registrar_clic` con la **secret key** (solo servidor, `lib/supabase/servicio.ts`); esa función solo la puede ejecutar `service_role`, así nadie puede inflar los números llamándola directo con la publishable key. Siempre responde 204. La IP sale de la cabecera indicada en `CABECERA_IP` (Netlify: `x-nf-client-connection-ip`) o, si está vacía, del último valor de `x-forwarded-for`, que el visitante no puede inventar.

**Storage:** bucket `fotos` (solo `image/jpeg`, `image/png`, `image/webp`, hasta 5 MB) y bucket `manuales` (solo `application/pdf`, hasta 10 MB). Ambos con lectura pública y escritura solo admin.

**Productos a medida (29/12):** pasamanos, rampas y similares no tienen "solo el producto" ni "instalado". Con `a_medida = true`, cada variante lleva `precio_referencia` (o vacío = "A cotizar") y los otros dos precios quedan nulos; la base exige que vayan los dos o ninguno. La página muestra "Valor referencial", nunca un total, y el botón pide una visita por WhatsApp.

**Guardados "todo o nada" (29/12):** el panel guarda con las funciones `guardar_producto`, `usar_foto_principal` y `ordenar_fotos`, cada una en una transacción. Respetan RLS (no son `security definer`) y además revisan `es_admin()`.

**Datos de muestra:** la migración `20261202000000_productos_ficha_y_semilla.sql` carga los 3 productos del lanzamiento con sus variantes; se muestran con su dibujo provisorio hasta que el dueño suba las fotos desde el panel. La página pública lee los productos con `"use cache"` + `cacheTag("productos")` y el panel la renueva con `updateTag` al guardar (RNF-32).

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
- 2FA (TOTP) disponible para el dueño en panel → Seguridad (29/12). Si hay un celular registrado, `requireAdmin()`, las server actions **y la base** (`es_admin()`) exigen la sesión con código (`aal2`): la contraseña sola no permite cambiar nada; obligatorio en las cuentas del desarrollador

**Autorización (RLS)**

```sql
alter table productos enable row level security;

create policy "lectura publica" on productos
  for select using (activo = true);

create policy "solo admin escribe" on productos
  for all using (exists (select 1 from admins where user_id = auth.uid()));
```

**Permisos de tabla explícitos.** El proyecto de Supabase se crea con "Grant API access to new tables automatically" **desactivado** y "Enable RLS on new tables automatically" **activado**. La migración da a mano solo los permisos mínimos: `anon` lee lo público, `authenticated` lee y escribe (RLS exige estar en `admins`), y nadie escribe directo en `clics` ni en `limite_clics`. Doble capa: sin permiso no se puede ni intentar, y con permiso RLS decide las filas.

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
| `Content-Security-Policy` | Estática, sin *nonce* (para mantener ISR): `default-src 'self'`; `script-src 'self' 'unsafe-inline'`; `style-src 'self' 'unsafe-inline'`; imágenes y conexiones solo del propio dominio y de Supabase; `object-src`, `base-uri` y `form-action` cerrados; `frame-ancestors 'none'`. Implementada el 29/12; las pruebas fallan si bloquea algo |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

**Cuentas externas:** 2FA en GitHub, Vercel, Supabase, Google y el correo del dueño; contraseña fuerte y aviso de vencimiento en NIC Chile.

**Respaldos y disponibilidad**

- `pg_dump` semanal (o GitHub Action programada), porque el plan gratuito de Supabase podría no incluir respaldos descargables; verificar condiciones vigentes
- Copia de las fotos originales fuera de Supabase
- Si la base se cae o se pausa, la página sigue mostrando la **última copia buena** (productos, precios, textos, horario). Para eso, quien lee la base **lanza el error** en vez de devolver un valor de reemplazo, y la copia vence recién al año (`lib/cache.ts`, 29/12). Ensayado con la base apagada, incluso reiniciando el servidor. No cubre: el panel, el registro de clics, las fotos guardadas en Supabase (salvo las que ya estén en caché) ni publicar una versión nueva mientras dure la pausa

**Dependencias y monitoreo:** Dependabot activo, `npm audit` antes de publicar, revisión periódica de los logs de autenticación.

**Respuesta ante incidentes**

1. Cambiar la contraseña del dueño y cerrar todas las sesiones
2. Rotar las claves en Supabase y actualizarlas en Vercel
3. Restaurar desde el último respaldo
4. Revisar logs para entender qué pasó
5. Avisar al dueño

## 7. Publicación, dominio y SEO

**Publicación**

- **Desde el 29/12, prueba en Netlify gratis** (en vez de Vercel; motivos en docs/03 §6). Configuración en `netlify.toml`
- Netlify publica solo la rama `produccion`: subir a `main` no publica ni gasta créditos. Para publicar: `git push origin main:produccion`
- Vistas previas de pull requests **desactivadas** (repo público)
- Variables de entorno en Netlify (las secretas, marcadas "Contains secret values"): las de la tabla de la sección 4 más `CABECERA_IP=x-nf-client-connection-ip` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`, `CLICS_SECRETO` y, solo si algún proceso de servidor la necesita, `SUPABASE_SECRET_KEY`, nunca con `NEXT_PUBLIC_`)
- HTTPS automático de Netlify

**Dominio**

- `tecnihome.cl` (propuesto; verificar disponibilidad), registrado en NIC Chile a nombre del dueño
- Configuración DNS en NIC Chile apuntando a Vercel; `www` redirige al dominio principal

**SEO**

- Título y descripción propios por página (API `metadata` de Next.js), con términos como "barra de seguridad baño adulto mayor"
- Imágenes Open Graph para la vista previa al compartir en WhatsApp y Facebook
- `sitemap.xml` y `robots.txt` generados por Next.js; `/admin` excluido de buscadores
- Google Business Profile del negocio con link a la página
