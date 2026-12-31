# Plan de trabajo y pendientes: Tecnihome ayudando con sentido

Nov 29, 2026 · @Felipe

## Introducción

Este documento sigue el avance de la página de Tecnihome ayudando con sentido: qué datos faltan del dueño, qué decisiones ya se tomaron y qué tareas tocan cada día. Los puntos con ❓ son datos que todavía hay que pedirle al dueño; las tareas con 🔒 son de seguridad.

**Documentos del proyecto** (cada tema vive en un solo documento):

| Documento | Responde a | Contenido |
| --- | --- | --- |
| [Requerimientos](01_requerimientos.md) | ¿Qué debe hacer la página? | Alcance, actores, requerimientos funcionales y no funcionales |
| [Diseño y arquitectura técnica](02_diseno_y_arquitectura.md) | ¿Cómo se construye? | Diseño, páginas, WhatsApp, stack, datos, seguridad, publicación |
| Plan de trabajo y pendientes (este) | ¿Cuándo y qué falta? | Datos pendientes del dueño, decisiones tomadas y tareas por día |

## Índice

1. Pendientes del dueño
2. Decisiones tomadas
3. Plan de trabajo (30 nov – 4 dic)
4. Antes de entregarla
5. Después del lanzamiento
6. Hoja de ruta por tareas (desde el 03/12)

## 1. Pendientes del dueño

Sin los productos y las fotos no se puede armar el catálogo; es lo más urgente. Cuando lleguen las respuestas, cada dato se pasa a "Decisiones tomadas" y se actualiza el documento que corresponda. El logo llega esta semana.

**Formulario con todas las preguntas para el tío:** ya enviado; sus links se guardan fuera del repositorio.

**Preguntas de la presentación "Pasamanos para apoyo de movilidad reducida" (29/12).** Los 6 productos nuevos quedan cargados pero **ocultos** hasta tener estas respuestas y fotos propias:

- [ ] ❓ **Rebaje de tina:** la lámina dice $245.000; la página, $180.000 solo y $320.000 instalado. ¿Cuál vale?
- [ ] ❓ **¿Los precios de las láminas incluyen IVA e instalación?** (el inicio, el catálogo y el pie prometen que todos incluyen IVA: resolver **antes** de mostrar los productos a medida; su ficha ya no lo dice, 29/12)
- [ ] ❓ **Visita a terreno:** ¿se cobra?, ¿se descuenta si compran?, ¿solo en la Región Metropolitana?
- [ ] ❓ **Lámina 3** dice "Rampa… barandas" $90.000 y $220.000, pero las fotos son barras para WC con apoyo al piso (una y dos). ¿Es eso?
- [ ] ❓ **Barandas de acero para rampa** (lámina 2): ¿se cobran por metro?, ¿hay valor referencial?
- [ ] ❓ **Rampas:** ¿qué norma cumplen exactamente? No se publica "según normativa" sin confirmarlo
- [ ] ❓ **Barra "flexible" para WC:** ¿es la abatible, que se levanta? ¿De qué material es?
- [ ] ❓ **Fotos:** varias láminas usan imágenes que parecen de catálogos o de otras tiendas (cotas dibujadas, flechas de un carrusel). No se publican. ¿Las de la escalera y el pasillo son trabajos propios?

**Pendientes anteriores:**

- [x] *(30/12: `tecnihome.cl` comprado en NIC Chile por 1 año, $9.990)* **Dominio:** revisar en nic.cl si `tecnihome.cl` está disponible (alternativas: `tecnihomechile.cl`, `ayudandoconsentido.cl`) y comprarlo a nombre del dueño
- [ ] ❓ **Fotos reales** de los productos para reemplazar las de muestra
- [ ] ❓ **Variantes reales** de cada producto con sus precios (por ahora se usan variantes de muestra sacadas de internet)
- [ ] ❓ **Textos de las reseñas**, con permiso de cada cliente (la sección se construye vacía)
- [ ] ❓ **Mensaje fuera de horario:** proponerle el texto por defecto
- [ ] ❓ **Mantención de la página** después del lanzamiento: conversarlo
- [ ] ❓ **Redacción de la visita técnica:** confirmar "Visita técnica por fallas fuera de garantía: $60.000" (marcado con TODO en el código)
- [ ] Logo de Tecnihome (llega esta semana)
- [ ] **Foto y nombre del técnico** para la sección "Quién va a tu casa" (el dueño aceptó; falta recibirlos)
- [ ] ❓ **Tipos de muro:** confirmar la respuesta "Se instalan en muros de hormigón o ladrillo. En tabique se necesita un refuerzo interior; nuestro técnico revisa su muro antes de instalar." (marcada con TODO)
- [ ] **Carga máxima de cada barra:** dato del fabricante por modelo, para `variantes.carga_maxima_kg`
- [ ] **Fotos reales** de alguna instalación terminada, para la portada

## 2. Decisiones tomadas

| Tema | Decisión | Dónde impacta |
| --- | --- | --- |
| Modelo de venta | Catálogo con cotización por WhatsApp; sin carrito ni pago en línea | Requerimientos §1 |
| Login | Solo el dueño, en `/admin`; los clientes no tienen cuenta | Requerimientos RF-15 a RF-17 |
| Productos del lanzamiento | Barra de baño ($35.000 / $75.000 instalada); barra de acero inoxidable plegable para tina ($45.000 / $85.000); rebaje de tina antideslizante de fibra de vidrio ($180.000 / $320.000) | Requerimientos RF-02, RF-03 |
| Variantes | Los productos tienen versiones con precios distintos: se modelan como variantes; para desarrollar se usan variantes de muestra e ilustraciones provisorias, que se reemplazan por las reales | Requerimientos RF-26, RF-27; Diseño §5 |
| Zona de instalación | Toda la Región Metropolitana; plazo de 10 días hábiles; regiones reciben el producto con manual en PDF (también el rebaje de tina) | Requerimientos RF-04, RF-28 |
| Visita técnica | El precio "con instalación" ya incluye la instalación. Los $60.000 son una visita técnica posterior por fallas fuera de garantía | Requerimientos §1, RF-10 |
| Despacho | Starken, unas 48 horas a regiones; solo a domicilio; no hay local, la entrega se coordina en el domicilio del cliente | Requerimientos RF-10 |
| Pagos | Transferencia, efectivo o link de pago con tarjeta; pago antes del envío o la instalación; boleta o factura | Requerimientos RF-10 |
| Garantía | 6 meses, cubre el producto y la instalación; cambios si el producto llega roto o no es lo que el cliente buscaba | Requerimientos RF-10, RNF-19 |
| Atención | Lunes a viernes, 9:00 a 19:00; no atiende fines de semana; responde el técnico. Texto: "Le respondemos en minutos, de lunes a viernes de 9:00 a 19:00" (sin número exacto de minutos) | Requerimientos RF-08 |
| WhatsApp | Usa WhatsApp normal; se recomienda pasar a WhatsApp Business | Requerimientos RF-05 |
| Redes sociales | No tiene; la página sale sin redes | Requerimientos RF-12 |
| Quién vende | Persona natural, 10 años de experiencia. En la página va solo su nombre; el RUT no se publica | Requerimientos RNF-19 |
| Panel | El dueño se maneja bien con la tecnología (5 de 5) | Requerimientos RNF-08 |
| Colores | 4 temas (Cálido, Calma, Fresco, Energía) que el dueño elige; WhatsApp siempre verde | Diseño §1 |
| Tipografía | Atkinson Hyperlegible, 18 px mínimo | Diseño §1 |
| Stack | Next.js + TypeScript + Tailwind + Supabase + Vercel | Diseño §4 |
| Dominio | Comprar en nic.cl a nombre del dueño ($9.990 primer año en promoción); **marca confirmada: Tecnihome ayudando con sentido; dominio propuesto tecnihome.cl (verificar disponibilidad)** | Diseño §7 |
| Documentación | La carpeta `docs/` del repositorio es la versión oficial; cada decisión nueva se registra aquí | Todos |
| Protección del panel | Next.js 16: `proxy.ts` (antes `middleware`) + verificación de admin en cada server action | Diseño §2, §6 |
| Variables de entorno | `.gitignore` ignora `.env*` salvo `.env.example`; claves actuales de Supabase (*publishable* y *secret*); `NEXT_PUBLIC_SITE_URL` para los links | Diseño §4, §7 |
| Precios | Viven solo en `variantes`; el mensaje de WhatsApp incluye la variante; el número queda fijo en el código | Diseño §3, §5 |
| Rutas del panel | `/admin/login` y `/admin/restablecer-contrasena` fuera del proxy; secciones de productos, variantes, manuales, reseñas, clics y apariencia | Diseño §2 |
| Base de datos | Todas las tablas el martes; buckets `fotos` (imágenes, 5 MB) y `manuales` (PDF, 10 MB) | Diseño §5 |
| CSP | ISR con CSP estática sin *nonce*: la velocidad y la disponibilidad pesan más | Requerimientos RNF-25; Diseño §6 |
| Límite de clics | Hash de IP + user agent con sal diaria, borrado a las 24 horas; registro en segundo plano | Requerimientos RNF-15, RNF-26; Diseño §5 |
| Horario | Hora de `America/Santiago`, sin feriados por ahora | Requerimientos RF-08 |
| Inicio adelantado | El lunes se construye el inicio (RF-01) y una ficha simple de producto con datos de ejemplo en `lib/datos-ejemplo.ts`, para probar el recorrido de 2 toques; el martes se conecta a Supabase y ese archivo se borra | Plan §3 |
| Propuesta UX/UI | Aprobada: dirección visual, páginas sección por sección, recorrido y componentes | Diseño §1; [04_propuesta_ux.md](04_propuesta_ux.md) |
| Tono | Se trata al visitante de usted | Requerimientos RNF-06 |
| Barra de contacto | Barra fija abajo con WhatsApp y Llamar reemplaza al botón flotante | Requerimientos RF-07 |
| Título principal | 32 px en celular, 44 px en computador | Requerimientos RNF-01 |
| Secciones sin datos | "Quién va a su casa" y la comparación con la ferretería quedan ocultas hasta tener datos reales: no se publica nada inventado | 04 §3 |
| Carga máxima | Sin cifra general: cada variante tiene `carga_maxima_kg` opcional con el dato del fabricante | Diseño §5 |
| Llamadas | El número +56 9 7381 2422 también recibe llamadas: la página ofrece "Llamar" junto a WhatsApp | Requerimientos RF-12 |
| "Más pedido" | No se muestra la etiqueta de producto más pedido: el negocio aún no tiene datos para saberlo | Diseño §1 |
| Imágenes provisorias | Ilustraciones simples y coherentes (no fotos de internet ni baños de revista) hasta que lleguen las fotos reales; ninguna imagen se repite en dos secciones | Diseño §1 |
| Portada con foto | Portada a todo el ancho con una foto grande de fondo (estilo mentoracare.cl): azul noche con el texto a la izquierda y la foto fundida a la derecha; en celular, la foto bajo un velo azul noche al 80 %. Foto provisoria de Unsplash (pareja mayor en su casa) hasta tener una foto real del dueño instalando; `images.unsplash.com` vuelve a estar permitido en `next.config.ts` solo para ella | 04 §3 |
| Orientador y vitrina | El selector de tarjetas se reemplaza por un orientador de 1 o 2 preguntas (una por pantalla) que cotiza directo, y debajo una fila deslizable con todos los productos (manual, nunca automática, con botones con texto) | 04 §3 |
| Flechas de la vitrina | La fila de productos usa flechas redondas a los costados y puntos de posición, sin barra de scroll visible. Excepción a RNF-03 (botón con ícono sin texto visible): 56 px, nombre para lectores de pantalla y también se puede deslizar con el dedo | Requerimientos RNF-03; 04 §3 |
| Encabezado con páginas | Menú estilo mentoracare.cl con links a páginas propias (Inicio, Productos, Envíos e instalación, Preguntas frecuentes, Contacto) y "Cotizar"; barra superior azul noche con cobertura, horario y teléfono; encabezado fijo solo desde 1280 px, donde se oculta la barra fija de abajo | Requerimientos RF-07; Diseño §2; 04 §3 |
| Páginas adelantadas | Catálogo, Envíos e instalación, Preguntas frecuentes y Contacto se construyen ahora, una por una, con datos de ejemplo | Plan §3 |
| Catálogo tipo tienda | `/productos` con banner de foto, buscador, filtros por zona del baño, orden y "solo disponibles", y grilla de tarjetas; cada producto tiene `zonas` (WC, Ducha, Tina) para el filtro. Lighthouse celular: 92 rendimiento, 100 accesibilidad | 04 §3 |
| Página de envíos detallada | `/despacho-e-instalacion` con banner, atajos, resumen RM vs. regiones, instalación, envíos, pagos, garantía y quién vende; banner compartido (`BannerPagina`) con foto distinta por página. Lighthouse celular: 91 rendimiento, 100 accesibilidad | 04 §3 |
| Preguntas en el inicio | Sin página de preguntas frecuentes por ahora: 8 preguntas en el inicio con links a Envíos; no aparece en el menú (decidido el 01/12, para evitar el salto a una sección). Página propia solo con más de 12 preguntas | Requerimientos RF-11 |
| Página de contacto | `/contacto` con WhatsApp y Llamar en tarjetas grandes, horario, cobertura, sin local y quién vende | Requerimientos RF-12; 04 §3 |
| Textos editables (nuevo) | El dueño edita los textos que cambian con el negocio (RF-32 a RF-37): tabla `textos` (clave y valor, lista fija en `lib/textos.ts`) y tabla `preguntas_frecuentes`, con RLS; si falta un texto se usa el del código. El número de WhatsApp no es editable | Requerimientos RF-32 a RF-37; [05_panel_admin.md](05_panel_admin.md) |
| Fotos del panel | Fotos de producto en tabla `fotos_producto` (descripción obligatoria, principal, orden); espacios con nombre y vista previa; achicado en el navegador; aviso de recorte (4:3 productos, 3:2 inicio y banners); al borrar o reemplazar se borra del Storage | Requerimientos RF-21, RF-34, RF-35; Diseño §5 |
| Horario como datos | El horario se edita como días y horas (no como texto libre), para que el texto y el aviso fuera de horario (RF-08) salgan del mismo dato | Requerimientos RF-36 |
| Orden del panel | 1) login y protección, 2) productos con variantes y fotos, 3) textos, 4) reseñas, cotizaciones y apariencia; un commit y push por parte | [05_panel_admin.md](05_panel_admin.md) §6 |
| Ajustes visuales del inicio | Botón "Cotizar por WhatsApp" en la portada; sellos como línea discreta con checks; selector y productos fusionados en una sola sección; escala de títulos con menos azul y menos negrita; contenedor único; la barra fija aparece cuando el botón de la portada sale de la pantalla | 04 §3 |
| Cifras de los precios | Figtree solo para precios, porque Atkinson no tiene cero sin tachar | Diseño §1 |
| Mensaje de respuesta | "Le respondemos en minutos…" solo en la barra fija (computador) y en el contacto del pie | 04 §3 |
| Base de componentes | shadcn/ui (Radix), lucide-react y motion, adaptados a las reglas de accesibilidad de docs/ | Diseño §1, §4 |
| Identidad visual | "La barra de apoyo" se probó y se descartó el 01/12: no se usa ningún detalle gráfico repetido por ahora | Diseño §1; 04 §2 |
| Movimiento | Solo como respuesta a una acción, con reducedMotion="user"; sin aparición de secciones al hacer scroll (opción elegida el 30/11) | Diseño §1 |
| Meta de calidad | Lighthouse en celular: 90 o más en rendimiento y accesibilidad (30/11: inicio 94/100, ficha 96/100) | 04 §5 |

## 3. Plan de trabajo (30 nov – 4 dic)

De lunes a jueves se construye; el viernes queda de colchón por si algo se atrasa. Lo que depende del tío (productos, fotos, logo) se arma primero con datos de ejemplo y se reemplaza cuando lleguen las respuestas del formulario.

### Lunes 30 nov: base del proyecto y diseño

- [ ] Definir el diseño visual: colores, tipografía y estilo de botones (en el chat)
- [ ] Crear el repo en GitHub y el proyecto Next.js + TypeScript + Tailwind
- [ ] Crear el proyecto en Supabase y guardar las claves en `.env.local`
- [ ] Publicar una versión de prueba en Vercel (aunque sea una página en blanco)
- [x] Comprar el dominio en nic.cl (RUT ya recibido) apenas el dueño confirme el nombre de la marca
- [ ] 🔒 2FA en GitHub, Vercel y Supabase
- [ ] 🔒 `.env.local` en `.gitignore`; activar Secret scanning y Push protection en GitHub
- [ ] 🔒 Desactivar el registro público en Supabase Auth y crear a mano la cuenta del dueño

### Martes 1 dic: base de datos y páginas principales

- [ ] Tablas en Supabase: `admins`, `productos`, `variantes`, `categorias`, `clics`, `limite_clics`, `configuracion` y `resenas`, con sus reglas RLS
- [ ] Cargar la barra de baño y 2 productos de ejemplo
- [ ] Página de inicio: conectarla a Supabase (la versión con datos de ejemplo se hizo el lunes)
- [ ] Catálogo
- [ ] Ficha de producto con selector *Solo accesorio / Con instalación (Región Metropolitana) y selector de variante*
- [x] Registro de clics de WhatsApp (la barra fija y los links de cotización ya están desde el lunes)
- [ ] 🔒 RLS activado en todas las tablas, con tabla `admins` para los permisos de escritura
- [ ] 🔒 Buckets de Storage con lectura pública y escritura solo admin: `fotos` (solo imágenes, 5 MB máximo) y `manuales` (solo PDF, 10 MB máximo)
- [ ] 🔒 La secret key de Supabase nunca en el frontend ni con prefijo `NEXT_PUBLIC_`
- [ ] Cargar los 3 productos con variantes de muestra, listos para reemplazar por los reales

### Miércoles 2 dic: páginas restantes y panel del dueño

- [ ] Páginas de despacho e instalación, preguntas frecuentes y contacto
- [ ] Login del dueño con Supabase Auth (`/admin/login`) y página para restablecer la contraseña
- [ ] Panel `/admin`: crear, editar y borrar productos; subir fotos; marcar agotados y destacados
- [ ] Sección "Apariencia" con los 4 temas de color (tabla `configuracion` en Supabase + variables CSS)
- [ ] 🔒 Doble verificación de admin: `proxy.ts` en `/admin` y otra vez en cada server action (con `getUser()`)
- [ ] 🔒 Validar todos los datos con Zod (precios, textos, tipo y tamaño de fotos)
- [ ] 🔒 Confirmación antes de borrar; número de WhatsApp fijo en el código
- [x] Sección de reseñas en el inicio (oculta mientras esté vacía) y su gestión en el panel
- [ ] Variantes y subida del manual PDF en el panel

### Jueves 3 dic: datos reales y publicación

- [ ] Cargar las respuestas del formulario: productos, fotos, logo, textos y redes
- [x] Contador de clics de WhatsApp en el panel
- [ ] SEO básico y vista previa al compartir (Open Graph); decidir si se agregan datos estructurados `FAQPage` (requiere excepción a no usar `dangerouslySetInnerHTML`)
- [ ] Revisión de accesibilidad: tamaño de letra, contraste y botones
- [ ] Reemplazar las ilustraciones provisorias por las fotos reales, la foto provisoria de la portada por una del dueño instalando (y quitar `images.unsplash.com` de `next.config.ts`), y el logo provisorio por el del dueño
- [ ] Conectar el dominio a Vercel
- [ ] Probar en varios celulares
- [ ] 🔒 Cabeceras de seguridad (HSTS, CSP estática sin nonce, X-Frame-Options, etc.) y nota A en securityheaders.com
- [x] 🔒 Límite al contador de clics con hash de IP + user agent y sal diaria, borrado a las 24 horas; sin guardar IP
- [ ] 🔒 Páginas con ISR para que funcionen aunque Supabase se pause
- [ ] 🔒 `npm audit` y Dependabot activado

### Viernes 4 dic: colchón y entrega

- [ ] Terminar lo que se haya atrasado
- [ ] Que un adulto mayor pruebe la página y corregir lo que lo confunda
- [ ] Enseñarle al tío a usar el panel
- [ ] README del repo para el portafolio
- [ ] 🔒 Primer respaldo de la base de datos (`pg_dump`) y copia de las fotos originales
- [ ] 🔒 Probar que un usuario no admin no puede escribir en ninguna tabla
- [ ] 🔒 Enseñarle al dueño a cuidar su cuenta: contraseña fuerte, 2FA en su correo y aviso de vencimiento del dominio

## 4. Antes de entregarla

- [ ] Probarla en distintos celulares, ojalá en uno viejo
- [ ] **Que un adulto mayor real la use** y anotar dónde se confunde
- [ ] Revisar que todos los links de WhatsApp abran con el mensaje correcto
- [ ] Enseñarle al tío a usar el panel, con una guía corta

## 5. Después del lanzamiento

- [ ] Analítica: cuánta gente entra y qué productos cotiza
- [ ] Respaldos de la base de datos
- [ ] Acordar quién mantiene la página y si se cobra por eso
- [ ] Repositorio ordenado en GitHub, con README, para el portafolio

## 6. Hoja de ruta por tareas (desde el 03/12)

Acordada con Felipe después de revisar todo lo construido. Se trabaja **una tarea a la vez**, en este orden; cada tarea termina con su commit y push.

> **11/12:** la tarea 1.1 (hosting) queda **en pausa** hasta hablar el costo con el dueño (opciones revisadas: Vercel Pro ~20 USD/mes, VPS de ZGH ~$11.900/mes con IVA y mantención propia, Netlify gratis sin confirmar soporte de Next 16; el hosting compartido de ZGH no sirve porque solo corre PHP). Mientras, se avanza con las tareas que no dependen de publicar ni cuestan dinero: 2.1, 2.3, 2.4, 3.2, 4.1 a 4.5. **Quién:** 🧑 Felipe · 👴 el dueño · 🤖 Claude.

> **29/12, costos revisados (falta decidir y probar):** la propuesta es partir en **Netlify gratis** + Supabase gratis, pagando solo el dominio (~$9.990 al año). Netlify permite sitios comerciales y dice ser compatible con lo que usamos, pero **hay que comprobarlo** en una dirección provisoria. Da 300 créditos al mes y cada publicación gasta 15, así que se publica a mano, no con cada push; si se acaban, la página puede pausarse. Siguiente escalón: Netlify Personal, 9 USD/mes. Descartados: Vercel gratis (sus términos prohíben el uso comercial), hosting chileno con cPanel (Next.js "en modo limitado") y Neon (habría que rehacer login, dos pasos y fotos). Si se elige Netlify, las tareas 1.2 a 1.4 se hacen ahí. **Gasto por visitas (medido en local):** Netlify cobra 20 créditos por GB y 2 por cada 10.000 pedidos, más el cómputo del servidor. Una visita de 4 páginas en celular pesa ~0,8 MB y hace ~140 pedidos: ~0,045 créditos. Con 4 publicaciones al mes (60 créditos) alcanza para unas 5.000 visitas, sin contar cómputo ni bots. Las publicaciones de prueba (vista previa o rama) no gastan los 15, y Netlify avisa por correo al 50 %, 75 % y 100 %.

### Etapa 1 · Publicar
- [ ] **1.1 Decidir el hosting.** *(29/12: se prueba Netlify gratis; se confirma si la prueba sale bien)* 🧑 decide · 🤖 compara. *Listo cuando:* hay plan elegido.
- [x] *(29/12: https://tecnihome-prueba.netlify.app)* **1.2 Crear la cuenta y el proyecto en Netlify**, conectado al repo de GitHub, rama `produccion`. 🧑 · 🤖 guía. *Listo cuando:* hay una dirección `*.netlify.app` que carga.
- [x] **1.3 Cargar las 6 variables** en Netlify: las 5 de `.env.local` que usa la página (las 2 secretas sin `NEXT_PUBLIC_`) y `CABECERA_IP`. `RESPALDO_CLAVE` no va. 🧑 · 🤖 guía y revisa. *Listo cuando:* productos, panel y clics funcionan en esa dirección.
- [x] *(30/12: `tecnihome.cl` comprado y abriendo con https por Netlify DNS; `www` redirige)* **1.4 Comprar el dominio** (`.cl` en NIC Chile, a nombre del dueño) y conectarlo a Netlify. 👴🧑 · 🤖 guía. *Listo cuando:* el dominio abre la página con candado (https).
- [ ] *(30/12: puesta en Netlify y Supabase, y publicada; el mapa del sitio y los mensajes de WhatsApp ya usan `tecnihome.cl`. Falta probar "Olvidé mi contraseña" de punta a punta)* **1.5 Poner la dirección real** en `NEXT_PUBLIC_SITE_URL` y en Supabase (Site URL y Redirect URLs). 🧑 · 🤖 guía. *Listo cuando:* "Olvidé mi contraseña" funciona desde el dominio.
- [ ] **1.6 Prueba completa en producción:** cotizar, panel, subir foto, ver clic en Cotizaciones. 🧑🤖. *Listo cuando:* todo pasa y se borraron los datos de prueba.

> **29/12, resultado de la prueba en Netlify gratis:** compiló a la primera. Desde afuera: todas las páginas públicas responden, `/admin` manda al login sin sesión, llegan todas las cabeceras de seguridad y el `noindex`, la caché funciona y no hay bloqueos de la política de contenido. Felipe probó productos, cotizar, panel, guardar y cotizaciones. Vistas previas privadas.
>
> **Problema:** el plan gratis pone una insignia "Powered by Netlify" abajo a la derecha que en el celular **tapa el botón de cotizar** de la ficha. Solo los planes pagados permiten quitarla (Personal, 9 USD/mes). **Decisión de Felipe (29/12):** dejarle espacio en el diseño. Las barras fijas (cotizar, contacto y guardar del panel) suben 64 px con `INSIGNIA_NETLIFY = "1"` en `netlify.toml`; si algún día se paga el plan, se borra esa línea.
>
> **Clave secreta de Supabase cambiada (30/12)** en Supabase (`tecnihome_2027`), `.env.local`, Netlify y GitHub; Felipe borró la antigua. Comprobado después: los clics se guardan desde tecnihome.cl, y el respaldo con su ensayo de restauración salieron bien con la nueva. En Netlify va solo en "Live app". **Falta** probar "Olvidé mi contraseña" de punta a punta (1.5).

### Etapa 2 · Proteger
- [ ] **2.1 Anti-pausa y respaldo semanal** (respaldo ✅; anti-pausa ⚠️ no garantizado, ver 29/12) con GitHub Actions (toque cada 3 días + `pg_dump` guardado). 🤖 · 🧑 carga los secretos. *Listo cuando:* la acción corrió verde y hay un respaldo descargable.
  - *Implementación:* `.github/workflows/mantencion-supabase.yml` (anti-pausa cada 3 días; respaldo cada lunes y a mano desde Actions → "Mantención de Supabase" → Run workflow) y `scripts/respaldo-storage.mjs` (fotos y manuales). El respaldo trae `public.sql` (tablas de la página, estructura y datos), `auth.sql` (cuenta del dueño, solo datos) y la carpeta `storage/`. Va **cifrado con AES-256** porque el repo es público; se guarda 90 días como artefacto de la acción.
  - *Secretos en GitHub* (Settings → Secrets and variables → Actions): `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `SUPABASE_DB_URL` (Supabase → Connect → **Session pooler**, con la contraseña de la base; los servidores de GitHub no tienen IPv6 para la conexión directa) y `RESPALDO_CLAVE` (clave larga guardada en el gestor de contraseñas: **sin ella los respaldos no se pueden abrir**).
  - *Restaurar* (ensayado el 29/12): 1) crear un proyecto de Supabase con "Grant API access to new tables automatically" **desactivado** (docs/02 §6); 2) aplicarle las migraciones con `supabase db push --db-url …`; 3) descargar el artefacto, `gpg -d respaldo-AAAA-MM-DD.tar.gz.gpg | tar -xz` (pide `RESPALDO_CLAVE`); 4) con `DB_URL`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` y `CONFIRMAR=borrar-y-restaurar`, correr `bash scripts/restaurar.sh respaldo` (**borra los datos del destino** y deja los del respaldo, la cuenta del dueño y las fotos); 5) con `CLAVE_PUBLICA`, correr `bash scripts/comprobar-restauracion.sh respaldo`; 6) cambiar las claves en `.env.local`, Netlify y GitHub. Sirven los respaldos desde el 29/12 (los anteriores no traen `datos.sql`).
  - *Ensayo automático:* después de cada respaldo, GitHub lo restaura en un Supabase de prueba, que se borra al terminar, y compara filas, cuenta, permisos y fotos. Si algo no calza, la tarea queda en rojo. Primer ensayo en verde el 29/12: 7 productos, 10 fotos y la cuenta del dueño. No prueba entrar con la contraseña.
  - *11/12:* primera corrida en verde (respaldo de 7 KB cifrado, descargado y descifrado con éxito: 11 tablas de `public` y la cuenta del dueño). `SUPABASE_DB_URL` se carga con `scripts/cargar-secreto-db.ps1` (pide la contraseña sin mostrarla).
  - *29/12:* Supabase **se volvió a pausar** entre el 19 y el 21/12, aunque la consulta cada 3 días respondía bien (16 y 19/12). Los respaldos del 21 y 28/12 fallaron por eso; el último bueno es del 15/12. Ahora la consulta es diaria, lee todas las tablas públicas y, si está pausado, el error lo dice y GitHub manda un correo. Supabase no publica cuánta actividad exige: **solo el plan Pro garantiza que no se pause**. Su documentación dice que normalmente bastan unas pocas consultas diarias (hoy son 7). Desde el 29/12 una pausa ya no deja la página sin productos: sigue mostrando la última copia buena (docs/02 §7).
  - *Ojo:* en repos públicos, GitHub apaga las tareas programadas tras 60 días sin commits (avisa por correo y se reactivan con un botón).
  - *11/12:* el proyecto se encontró **pausado** (8 días sin actividad). Se reactiva desde el panel de Supabase ("Restore project"); el plan gratis permite reactivarlo dentro de 90 días.
- [ ] **2.2 Correo propio (SMTP)** para los avisos de Supabase, con Resend y el dominio. 🧑 · 🤖 guía. *Listo cuando:* el correo de restablecer llega desde el dominio y no a spam.
- [x] **2.3 Verificación en dos pasos (MFA)** en el panel: activar y pedir el código al entrar. 🤖 · 👴 la activa en su celular. *Listo cuando:* entrar al panel pide el código.
  - *Implementación (29/12):* panel → **Seguridad**. Se registra el celular con un QR (Google Authenticator o similar) y desde ahí se pide el código al entrar y al cambiar la contraseña. Hasta 3 celulares: **conviene registrar dos** (el del dueño y el de Felipe). Mientras no haya ninguno, todo funciona como antes. La base también lo exige (`es_admin()`, migración `20261229010000_segundo_paso.sql`).
  - *Si se pierden todos los celulares:* en Supabase → SQL Editor, correr `delete from auth.mfa_factors where user_id = (select id from auth.users where email = 'CORREO_DEL_PANEL');`. Se vuelve a entrar solo con la contraseña y se registra el celular nuevo. Por eso la cuenta de Supabase tiene que tener su propia verificación en dos pasos.
  - *29/12:* Felipe la activó, la probó en la base real y después **la quitó**: la activará el dueño con su celular. *Falta (👴):* activarla antes de entregarle el panel. Mientras tanto, el panel se protege solo con la contraseña.
- [x] **2.4 Guardados "todo o nada"**: tamaños, orden de fotos y foto principal en funciones de Postgres con transacción. 🤖. *Listo cuando:* las pruebas de cortar a la mitad no dejan datos a medias.

- [x] **2.6 Aviso de caídas** (`.github/workflows/vigilancia.yml`)**:** cada hora visita inicio, productos, contacto y panel como un cliente. Si algo falla tres veces seguidas, la tarea queda en rojo y GitHub manda un correo a Felipe. 🤖. GitHub puede atrasarla, y la apaga tras 60 días sin commits. Desde el 30/12 vigila `tecnihome.cl`.
  - *30/12, "errores" de Netlify revisados:* de 3.705 pedidos en 24 horas, **ninguno fue un error del servidor (5xx)**. Los que cuenta como error son 404, 401, 403 y visitas cortadas: robots que buscan archivos con claves (`.env`, `.git`, respaldos) en un dominio nuevo; todas esas búsquedas dieron 404. Lo único propio era `/favicon.ico`, que se agregó. Para mirar: Netlify → Analytics → All requests → filtro "Status code"; importan solo los 5xx. Guarda 24 horas.
- [ ] **2.5 Revisión de seguridad antes de publicar.** 🤖 código y base · 🧑 cuentas. *Listo cuando:* Felipe marcó lo de las cuentas.
  - *29/12, revisado en la base real como visitante sin sesión:* registro y sesiones anónimas desactivados; no se puede crear, cambiar ni borrar nada en las tablas, ni subir archivos, ni leer productos ocultos, `clics`, `limite_clics` o `admins`, ni usar las funciones del panel.
  - *En el código:* todas las páginas y acciones del panel verifican al admin; ninguna clave de `.env.local` está en el historial de git, y las secretas no están en lo que recibe el navegador; `npm audit` en 0. `noindex` mientras `NEXT_PUBLIC_SITE_URL` no sea un dominio propio con https **y** además `MOSTRAR_EN_GOOGLE = "1"` en `netlify.toml` (30/12: así conectar el dominio no publica precios sin revisar en Google).
  - *Falta (🧑):* verificación en dos pasos en las cuentas de GitHub, Supabase, Netlify y el correo del panel; confirmar que `RESPALDO_CLAVE` está en un gestor de contraseñas.
  - *Al publicar en Netlify:* desactivar las vistas previas de *pull requests* (el repo es público y ese código, si viene de un desconocido, no debe acercarse a las claves) y comprobar ahí mismo las cabeceras y la IP del límite de clics.

### Etapa 3 · Completar
- [ ] *(29/12: el dueño carga él mismo desde el panel sus fotos, precios, textos y reseñas, con la [guía completa](guia/guia-completa.pdf), hecha para verla en el celular, un paso por hoja (se rehace con `scripts/guia-completa.sh` si cambia el panel o el dominio); la [de una página](guia/guia-panel.pdf) queda para imprimir. A Felipe solo le entrega logo, nombre, IVA de los productos a medida y condiciones de garantía y cambios)* **3.1 Datos del dueño:** fotos reales, logo, nombre (sin RUT), carga máxima, tipos de muro y frase de visita técnica. 👴 entrega · 🧑🤖 cargan (casi todo desde el panel). *Listo cuando:* no quedan `TODO(dueño)` ni fotos de Unsplash.
  - *Entrega para el dueño (31/12):* la carpeta `entrega/` junta el manual completo en Word (16 hojas: los dos links, espacio para correo y contraseña, la página, el panel, paso a paso, cómo atender una cotización, cuidados y pagos) y copias de las dos guías en PDF. Vive solo en el computador de Felipe: `/entrega/` está en `.gitignore` porque el repo es público.
- [ ] *(borrador en [06](06_borrador_terminos_y_privacidad.md), faltan respuestas del dueño)* **3.2 Términos y cambios** (incluye revisar el derecho a retracto en ventas a distancia) y **Privacidad**. 👴 confirma con asesoría · 🤖 redacta. *Listo cuando:* las dos páginas están enlazadas en el pie.
- [ ] **3.3 Perfil de Empresa en Google** con el correo del negocio. 👴🧑 · 🤖 guía. *Listo cuando:* aparece en Google Maps.

### Etapa 4 · Asegurar la calidad
- [x] **4.1 CI en GitHub** (`.github/workflows/ci.yml`)**:** lint, TypeScript y build en cada push. 🤖. *Listo cuando:* el check sale verde en GitHub.
- [x] **4.2 Pruebas automáticas (Playwright)** (`npm test`, contra un Supabase simulado: no tocan datos reales) de cotizar, entrar al panel, editar un precio y volver a una pantalla del panel sin ver datos viejos. 🤖. *Listo cuando:* corren en el CI.
- [x] *(Actions → "Migraciones": primero "revisar", después "aplicar"; usado el 29/12 con `20261229000000_productos_a_medida.sql`)* **4.3 Migraciones con Supabase CLI** (`supabase db push`) en vez de copiar y pegar. 🤖 · 🧑 conecta la CLI. *Listo cuando:* la próxima migración se aplica sola.
- [x] *(29/12, en celular simulado y con datos de prueba: velocidad 92 a 94; accesibilidad, buenas prácticas y SEO 100 en las 5 páginas. Cotizar solo con teclado quedó como prueba automática. Repetir con las fotos reales)* **4.4 Lighthouse** de las 5 páginas (meta: 90+ en todo) y **pasada completa con teclado**. 🤖. *Listo cuando:* hay informe y lo encontrado está arreglado.
- [ ] *(sitemap y robots ✅; faltan los datos estructurados, que esperan la aprobación de la excepción)* **4.5 SEO básico:** `sitemap.xml`, `robots.txt` y datos estructurados (negocio local, productos y preguntas; requiere aprobar la excepción a `dangerouslySetInnerHTML` con JSON escapado). 🤖 · 🧑 aprueba. *Listo cuando:* la herramienta de Google no marca errores.
- [ ] **4.6 Prueba con personas:** el dueño y 1 o 2 personas mayores usan la página y el panel; se anota dónde dudan. 🧑👴. *Listo cuando:* hay lista de ajustes y se aplicaron.

### Etapa 5 · Cuando el negocio lo pida
- [ ] Feriados de Chile en el horario.
- [ ] Botón "Actualizar la página" en el panel.
- [ ] Limpieza mensual de archivos huérfanos en Storage.
- [ ] Historial de cambios del panel (quién cambió qué y cuándo).
- [ ] Estadísticas de visitas que respeten la privacidad (Vercel Analytics).
- [ ] Categorías de productos.
- [ ] Formulario de contacto alternativo (implica datos personales y política de privacidad).
- [ ] Acordar quién mantiene la página y si se cobra por eso.
