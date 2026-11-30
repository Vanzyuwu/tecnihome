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

## 1. Pendientes del dueño

Sin los productos y las fotos no se puede armar el catálogo; es lo más urgente. Cuando lleguen las respuestas, cada dato se pasa a "Decisiones tomadas" y se actualiza el documento que corresponda. El logo llega esta semana.

**Formulario con todas las preguntas para el tío:** ya enviado; sus links se guardan fuera del repositorio.

- [ ] ❓ **Dominio:** revisar en nic.cl si `tecnihome.cl` está disponible (alternativas: `tecnihomechile.cl`, `ayudandoconsentido.cl`) y comprarlo a nombre del dueño
- [ ] ❓ **Fotos reales** de los productos para reemplazar las de muestra
- [ ] ❓ **Variantes reales** de cada producto con sus precios (por ahora se usan variantes de muestra sacadas de internet)
- [ ] ❓ **Textos de las reseñas**, con permiso de cada cliente (la sección se construye vacía)
- [ ] ❓ **Mensaje fuera de horario:** proponerle el texto por defecto
- [ ] ❓ **Mantención de la página** después del lanzamiento: conversarlo
- [ ] ❓ **Garantía:** confirmar si los 6 meses cubren también la instalación
- [ ] ❓ **Visita técnica:** los requerimientos dicen "barra de baño $75.000 con instalación y visita técnica" y también "visita técnica $60.000, se cobra aparte". ¿El precio instalado ya incluye la visita, o se suman $60.000? (mientras tanto, el inicio no muestra el precio de la visita)
- [ ] ❓ **Quién vende en el pie de página:** cómo mostrar nombre y RUT (por ahora: "persona natural con 10 años de experiencia")
- [ ] Logo de Tecnihome (llega esta semana)
- [ ] **Foto y nombre del técnico** para la sección "Quién va a tu casa" (el dueño aceptó; falta recibirlos)
- [ ] ❓ **Datos técnicos para preguntas frecuentes:** en qué tipos de pared se puede instalar (cerámica, tabique, etc.), cuánto peso aguanta cada barra y si atiende fines de semana

## 2. Decisiones tomadas

| Tema | Decisión | Dónde impacta |
| --- | --- | --- |
| Modelo de venta | Catálogo con cotización por WhatsApp; sin carrito ni pago en línea | Requerimientos §1 |
| Login | Solo el dueño, en `/admin`; los clientes no tienen cuenta | Requerimientos RF-15 a RF-17 |
| Productos del lanzamiento | Barra de baño ($35.000 / $75.000 instalada); barra de acero inoxidable plegable para tina ($45.000 / $85.000); rebaje de tina antideslizante de fibra de vidrio ($180.000 / $320.000) | Requerimientos RF-02, RF-03 |
| Variantes | Los productos tienen versiones con precios distintos: se modelan como variantes; para desarrollar se usan variantes y fotos de muestra de internet, que se reemplazan por las reales | Requerimientos RF-26, RF-27; Diseño §5 |
| Zona de instalación | Toda la Región Metropolitana; plazo de 10 días hábiles; regiones reciben el producto con manual en PDF (también el rebaje de tina) | Requerimientos RF-04, RF-28 |
| Visita técnica | $60.000, se cobra aparte del producto | Requerimientos RF-10 |
| Despacho | Starken, unas 48 horas a regiones; solo a domicilio; no hay local, la entrega se coordina en el domicilio del cliente | Requerimientos RF-10 |
| Pagos | Transferencia, efectivo o link de pago con tarjeta; pago antes del envío o la instalación; boleta o factura | Requerimientos RF-10 |
| Garantía | 6 meses; cambios si el producto llega roto o no es lo que el cliente buscaba | Requerimientos RF-10, RNF-19 |
| Atención | Lunes a viernes, 9:00 a 19:00; responde el técnico | Requerimientos RF-08 |
| WhatsApp | Usa WhatsApp normal; se recomienda pasar a WhatsApp Business | Requerimientos RF-05 |
| Redes sociales | No tiene; la página sale sin redes | Requerimientos RF-12 |
| Quién vende | Persona natural, 10 años de experiencia; RUT y correo recibidos (están en el formulario) | Requerimientos RNF-19 |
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
| Inicio adelantado | El lunes se construyó el inicio completo (RF-01), con encabezado, pie y botón flotante (RF-07), usando los 3 productos con datos de ejemplo en `lib/datos-ejemplo.ts`; el martes se conecta a Supabase y ese archivo se borra | Plan §3 |
| Estilo visual | Rediseño del inicio basado en mentoracare.cl, situ.care, yotecuidosiempre.cl y theoduloz.cl: fotos grandes, portada dividida, franja de cifras, tarjetas con "Ideal para" | Diseño §1 |
| Llamadas | El número +56 9 7381 2422 también recibe llamadas: la página ofrece "Llamar" junto a WhatsApp | Requerimientos RF-12 |
| "Más pedido" | No se muestra la etiqueta de producto más pedido: el negocio aún no tiene datos para saberlo | Diseño §1 |
| Fotos de muestra | Fotos de Unsplash solo en desarrollo; antes de publicar se reemplazan por las del dueño y se quita `images.unsplash.com` de `next.config.ts` | Diseño §1, §5 |

## 3. Plan de trabajo (30 nov – 4 dic)

De lunes a jueves se construye; el viernes queda de colchón por si algo se atrasa. Lo que depende del tío (productos, fotos, logo) se arma primero con datos de ejemplo y se reemplaza cuando lleguen las respuestas del formulario.

### Lunes 30 nov: base del proyecto y diseño

- [ ] Definir el diseño visual: colores, tipografía y estilo de botones (en el chat)
- [ ] Crear el repo en GitHub y el proyecto Next.js + TypeScript + Tailwind
- [ ] Crear el proyecto en Supabase y guardar las claves en `.env.local`
- [ ] Publicar una versión de prueba en Vercel (aunque sea una página en blanco)
- [ ] Comprar el dominio en nic.cl (RUT ya recibido) apenas el dueño confirme el nombre de la marca
- [ ] 🔒 2FA en GitHub, Vercel y Supabase
- [ ] 🔒 `.env.local` en `.gitignore`; activar Secret scanning y Push protection en GitHub
- [ ] 🔒 Desactivar el registro público en Supabase Auth y crear a mano la cuenta del dueño

### Martes 1 dic: base de datos y páginas principales

- [ ] Tablas en Supabase: `admins`, `productos`, `variantes`, `categorias`, `clics`, `limite_clics`, `configuracion` y `resenas`, con sus reglas RLS
- [ ] Cargar la barra de baño y 2 productos de ejemplo
- [ ] Página de inicio: conectarla a Supabase (la versión con datos de ejemplo se hizo el lunes)
- [ ] Catálogo
- [ ] Ficha de producto con selector *Solo accesorio / Con instalación (Región Metropolitana) y selector de variante*
- [ ] Links de WhatsApp con mensaje por producto y botón flotante
- [ ] 🔒 RLS activado en todas las tablas, con tabla `admins` para los permisos de escritura
- [ ] 🔒 Buckets de Storage con lectura pública y escritura solo admin: `fotos` (solo imágenes, 5 MB máximo) y `manuales` (solo PDF, 10 MB máximo)
- [ ] 🔒 La secret key de Supabase nunca en el frontend ni con prefijo `NEXT_PUBLIC_`
- [ ] Cargar los 3 productos con variantes y fotos de muestra (de internet), listas para reemplazar por las reales

### Miércoles 2 dic: páginas restantes y panel del dueño

- [ ] Páginas de despacho e instalación, preguntas frecuentes y contacto
- [ ] Login del dueño con Supabase Auth (`/admin/login`) y página para restablecer la contraseña
- [ ] Panel `/admin`: crear, editar y borrar productos; subir fotos; marcar agotados y destacados
- [ ] Sección "Apariencia" con los 4 temas de color (tabla `configuracion` en Supabase + variables CSS)
- [ ] 🔒 Doble verificación de admin: `proxy.ts` en `/admin` y otra vez en cada server action (con `getUser()`)
- [ ] 🔒 Validar todos los datos con Zod (precios, textos, tipo y tamaño de fotos)
- [ ] 🔒 Confirmación antes de borrar; número de WhatsApp fijo en el código
- [ ] Sección de reseñas en el inicio (oculta mientras esté vacía) y su gestión en el panel
- [ ] Variantes y subida del manual PDF en el panel

### Jueves 3 dic: datos reales y publicación

- [ ] Cargar las respuestas del formulario: productos, fotos, logo, textos y redes
- [ ] Contador de clics de WhatsApp en el panel
- [ ] SEO básico y vista previa al compartir (Open Graph)
- [ ] Revisión de accesibilidad: tamaño de letra, contraste y botones
- [ ] Reemplazar las fotos de muestra (Unsplash) por las reales y el logo provisorio por el del dueño
- [ ] Conectar el dominio a Vercel
- [ ] Probar en varios celulares
- [ ] 🔒 Cabeceras de seguridad (HSTS, CSP estática sin nonce, X-Frame-Options, etc.) y nota A en securityheaders.com
- [ ] 🔒 Límite al contador de clics con hash de IP + user agent y sal diaria, borrado a las 24 horas; sin guardar IP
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
