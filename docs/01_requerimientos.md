# Requerimientos: página web Tecnihome ayudando con sentido

Nov 29, 2026 · @Felipe

## Introducción

Este documento reúne los requerimientos funcionales y no funcionales de la página web de **Tecnihome ayudando con sentido**, un negocio que vende accesorios para personas con movilidad reducida (adultos mayores y sus familias), con instalación en la Región Metropolitana. La página funciona como catálogo: el cliente cotiza por WhatsApp y no paga en línea. Los requerimientos salen del formulario respondido por el dueño, del análisis de páginas reales del mismo rubro y de las decisiones tomadas en la planificación.

Cada requerimiento tiene un código (RF para funcionales, RNF para no funcionales) y una prioridad: **Alta** (necesario para el lanzamiento), **Media** (deseable en el lanzamiento) o **Baja** (puede venir después).

**Documentos del proyecto** (cada tema vive en un solo documento):

| Documento | Responde a | Contenido |
| --- | --- | --- |
| Requerimientos (este) | ¿Qué debe hacer la página? | Alcance, actores, requerimientos funcionales y no funcionales |
| [Diseño y arquitectura técnica](02_diseno_y_arquitectura.md) | ¿Cómo se construye? | Diseño, páginas, WhatsApp, stack, datos, seguridad, publicación |
| [Plan de trabajo y pendientes](03_plan_y_pendientes.md) | ¿Cuándo y qué falta? | Datos pendientes del dueño, decisiones tomadas y tareas por día |

## Índice

1. Descripción general
2. Actores del sistema
3. Requerimientos funcionales: sitio público
4. Requerimientos funcionales: panel del dueño
5. Requerimientos no funcionales
6. Restricciones y supuestos
7. Pendientes por confirmar con el cliente

## 1. Descripción general

**Objetivo:** que adultos mayores y sus familias encuentren los productos, vean precios claros y cotizen en un toque por WhatsApp; y que el dueño administre su catálogo sin depender del desarrollador.

**Contexto del negocio**

- Nombre: Tecnihome ayudando con sentido (antes se usaba "Accesorios con sentido")
- Qué vende: accesorios para personas con movilidad reducida (ej. barra de baño: $35.000 solo / $75.000 con instalación)
- Público: adultos mayores y sus familias
- Instalación: en toda la Región Metropolitana, en un plazo de 10 días hábiles; visita técnica por fallas fuera de garantía de $60.000; a regiones se envía el producto con un manual de instalación en PDF
- Despacho: a domicilio por Starken (unas 48 horas a regiones), con costo según la empresa de envío; sin retiro en persona
- Pagos: transferencia, efectivo o link de pago con tarjeta, acordados por WhatsApp; se paga antes del envío o la instalación; boleta o factura
- Atención: lunes a viernes de 9:00 a 19:00 (no atiende fines de semana); responde el técnico, en minutos dentro del horario; garantía de 6 meses que cubre el producto y la instalación, y acepta cambios
- Contacto: WhatsApp +56 9 7381 2422 (WhatsApp normal; se recomienda Business); sin redes sociales por ahora. Vende como persona natural, con 10 años de experiencia
- Sin local físico: las entregas y visitas se coordinan en el domicilio del cliente
- Visita técnica: $60.000, solo por fallas fuera de garantía (el precio "con instalación" ya incluye la instalación)
- Cambios: si el producto llega roto o no es lo que el cliente buscaba
- El rebaje de tina también se vende a regiones, con su manual de instalación

**Alcance (lanzamiento)**

- Sitio público tipo catálogo con 3 productos iniciales
- Cotización por WhatsApp con mensaje prellenado por producto
- Panel privado del dueño para administrar productos y apariencia
- Dominio `tecnihome.cl`

**Fuera de alcance**

- Carrito de compras y pago en línea
- Cuentas o registro de clientes
- Cálculo automático del costo de despacho
- Agenda en línea de instalaciones

## 2. Actores del sistema

| Actor | Descripción | Acceso |
| --- | --- | --- |
| Visitante | Adulto mayor o familiar que busca un producto y quiere cotizar | Sitio público, sin cuenta |
| Dueño (administrador) | Dueño del negocio; administra productos, precios, fotos y apariencia | Panel privado `/admin`, con login |
| Desarrollador | Construye y mantiene el sitio | Repositorio, Supabase y Vercel |

## 3. Requerimientos funcionales: sitio público

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-01 | Página de inicio | Muestra quién es el negocio, qué vende, "cómo funciona" en 3 pasos, productos destacados, reseñas y botón de WhatsApp | Alta |
| RF-02 | Catálogo | Lista los productos activos con foto, nombre y precio "desde"; permite agrupar por categoría cuando haya más productos | Alta |
| RF-03 | Ficha de producto | Muestra fotos, descripción, material, medidas y los dos precios (solo accesorio / con instalación) | Alta |
| RF-04 | Selector de opción | Permite elegir *Solo accesorio* o *Con instalación (Región Metropolitana)*; para regiones indica que incluye manual de instalación | Alta |
| RF-05 | Cotizar por WhatsApp | Abre WhatsApp con un mensaje prellenado: producto, opción elegida, precio y link a la ficha | Alta |
| RF-06 | Botón de asesoría | Botón "No sé cuál necesito" que abre WhatsApp con un mensaje pidiendo orientación | Alta |
| RF-07 | Barra de contacto fija | Barra fija abajo en todas las páginas con "Cotizar por WhatsApp" y "Llamar"; en la ficha de producto muestra el precio elegido y el botón de cotizar. En computador grande (desde 1280 px) la barra no se muestra: la reemplaza el encabezado fijo, que tiene "Cotizar" siempre a mano | Alta |
| RF-08 | Aviso fuera de horario | Fuera de lunes a viernes de 9:00 a 19:00 (hora de `America/Santiago`) muestra "Te responderemos el próximo día hábil desde las 9:00"; por ahora no considera feriados | Media |
| RF-09 | Producto agotado | Un producto agotado se muestra con la palabra "Agotado" y sin botón de cotizar | Media |
| RF-10 | Despacho, pagos e instalación | Página que explica en palabras simples la cobertura, los envíos a regiones, los medios de pago y la instalación | Alta |
| RF-11 | Preguntas frecuentes | Sección de preguntas frecuentes en el inicio, en formato acordeón, con links al detalle en Envíos e instalación; página propia solo si superan las 12 preguntas | Media |
| RF-12 | Contacto | WhatsApp, llamada telefónica al mismo número, horario y zona de cobertura; links a redes solo si el dueño las crea más adelante | Alta |
| RF-13 | Registro de clics | Cada clic en un botón de WhatsApp se guarda con el producto y la fecha | Media |
| RF-14 | Tema de colores | El sitio se muestra con el tema elegido por el dueño en el panel | Media |

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-26 | Variantes de producto | Si un producto tiene versiones (largo, modelo), la ficha permite elegirla y muestra sus precios; el mensaje de WhatsApp incluye la variante | Alta |
| RF-28 | Manual de instalación | La ficha ofrece descargar el manual de instalación en PDF para clientes de regiones | Media |

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-30 | Reseñas | Sección de reseñas de clientes en el inicio; se oculta mientras no haya reseñas cargadas | Media |

## 4. Requerimientos funcionales: panel del dueño

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-15 | Iniciar sesión | El dueño entra al panel en `/admin` con correo y contraseña; la ruta no aparece en el menú público | Alta |
| RF-16 | Recuperar contraseña | El dueño puede restablecer su contraseña por correo | Alta |
| RF-17 | Cerrar sesión | Botón visible para salir del panel | Alta |
| RF-18 | Crear producto | Ingresar nombre, descripción, material, medidas, categoría, dónde se usa (WC, ducha, tina), agotado y destacado; los precios van en sus variantes (RF-27) | Alta |
| RF-19 | Editar producto | Modificar cualquier dato de un producto, incluidos los dos precios | Alta |
| RF-20 | Ocultar o eliminar producto | Ocultar un producto de la página sin borrarlo, o borrarlo con confirmación que dice qué se borra (se borran también sus fotos y su manual del Storage) | Alta |
| RF-21 | Subir fotos | Subir fotos por producto en espacios con nombre claro y vista previa de dónde aparecen ("Foto principal", "Fotos adicionales"); elegir la principal, ordenar las adicionales con botones subir y bajar, y reemplazar una foto sin perder su lugar. Detalle en RF-34 | Alta |
| RF-22 | Marcar agotado | Activar o desactivar "Agotado" en un producto | Media |
| RF-23 | Marcar destacado | Elegir qué productos aparecen en la página de inicio | Media |
| RF-24 | Ver clics de WhatsApp | Ver cuántos clics de cotización tuvo cada producto, por mes | Media |
| RF-25 | Elegir tema de colores | Sección "Apariencia" para elegir entre 4 temas probados (Cálido, Calma, Fresco, Energía) y guardarlo | Media |

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-27 | Administrar variantes | Crear, editar y borrar variantes de un producto, cada una con su nombre, sus dos precios y la carga máxima en kg (opcional, dato del fabricante). Un producto sin versiones tiene una sola variante | Alta |
| RF-29 | Subir manual PDF | Subir o reemplazar el manual de instalación de cada producto | Media |

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-31 | Administrar reseñas | Agregar, editar, ocultar y borrar reseñas (nombre o iniciales del cliente, comuna y texto), solo con permiso del cliente | Media |

**Requerimiento nuevo (01/12): textos y fotos editables por el dueño.** Detalle de pantallas en [Panel del dueño](05_panel_admin.md).

| ID | Requerimiento | Descripción | Prioridad |
| --- | --- | --- | --- |
| RF-32 | Editar textos de la página | El dueño edita los textos que cambian con el negocio: título y subtítulo del inicio, la línea de confianza, los 3 pasos de "Cómo funciona", los textos de Envíos e instalación, las condiciones de la garantía y los textos de Contacto. Cada texto se edita en un formulario con el nombre de la sección, dónde aparece, un límite de caracteres y un botón "Ver en la página". Solo texto plano, sin HTML; se respetan los saltos de línea. Si un texto no existe en la base, se usa el texto por defecto del código | Alta |
| RF-33 | Administrar preguntas frecuentes | Agregar, editar, ocultar, ordenar (botones subir y bajar) y borrar las preguntas frecuentes del inicio | Media |
| RF-34 | Fotos con descripción y control de formato | Cada foto pide una descripción corta obligatoria (texto alternativo). Antes de subir: solo JPG, PNG o WebP; si pesa más de 5 MB o es muy grande, se achica en el navegador; si su proporción no es la esperada, se avisa y se muestra cómo se va a recortar. Al borrar o reemplazar una foto, se borra también del Storage | Alta |
| RF-35 | Fotos de la página | El dueño cambia la foto grande del inicio y las fotos de los banners de Productos, Envíos y Contacto, cada una con su descripción y vista previa | Media |
| RF-36 | Editar horario de atención | El dueño elige los días y las horas de atención; con eso se arman los textos de horario y se calcula el aviso fuera de horario (RF-08) | Media |
| RF-37 | Avisos claros en el panel | Mensaje después de cada acción ("Producto guardado. Ya se ve en la página"), errores en palabras simples sin códigos técnicos, confirmación antes de borrar diciendo qué se borra, y aviso al salir de un formulario con cambios sin guardar | Alta |

**No editable desde el panel:** el número de WhatsApp, que sigue fijo en el código por seguridad.

## 5. Requerimientos no funcionales

| ID | Categoría | Requerimiento | Prioridad |
| --- | --- | --- | --- |
| RNF-01 | Accesibilidad | Texto normal de 18 px como mínimo; títulos de 28 a 32 px (el título principal llega a 44 px en computador); tipografía Atkinson Hyperlegible | Alta |
| RNF-02 | Accesibilidad | Contraste mínimo de 4,5:1 entre texto y fondo en todos los temas | Alta |
| RNF-03 | Accesibilidad | Botones de al menos 48 px de alto, con texto y no solo ícono. Única excepción (decidida el 01/12): las flechas de la fila de productos, de 56 px, con nombre para lectores de pantalla | Alta |
| RNF-04 | Accesibilidad | El color nunca es la única señal (ej. "Agotado" escrito con palabras) | Alta |
| RNF-05 | Accesibilidad | El diseño no se rompe al agrandar el texto con el zoom del navegador | Alta |
| RNF-06 | Usabilidad | Lenguaje simple, sin tecnicismos; pocas opciones por pantalla y sin animaciones que distraigan; se trata al visitante de usted | Alta |
| RNF-07 | Usabilidad | Cotizar un producto toma como máximo 2 toques desde su ficha | Alta |
| RNF-08 | Usabilidad | El panel del dueño se puede usar sin conocimientos técnicos | Alta |
| RNF-09 | Diseño | El botón de WhatsApp es siempre verde (#157347), en todos los temas | Media |
| RNF-10 | Compatibilidad | Pensado primero para celular; funciona en celulares de gama baja y en computador | Alta |
| RNF-11 | Rendimiento | Imágenes optimizadas; la página carga rápido incluso con mala señal | Alta |
| RNF-12 | Seguridad | Solo el dueño puede modificar datos (reglas RLS en Supabase); cualquiera puede leer productos | Alta |
| RNF-13 | Seguridad | Contraseñas gestionadas por Supabase Auth, nunca guardadas en texto plano; claves en variables de entorno, fuera de GitHub | Alta |
| RNF-14 | Seguridad | Todo el sitio funciona con HTTPS | Alta |
| RNF-15 | Privacidad | No se piden ni guardan datos personales de los visitantes; los clics se registran sin identificar a la persona. Para limitar clics (RNF-26) solo se guarda un hash de IP + navegador con una sal que cambia cada día, que no permite recuperar la IP y se borra a las 24 horas | Alta |
| RNF-16 | SEO | Cada página tiene título y descripción propios; vista previa al compartir (Open Graph) | Media |
| RNF-17 | Mantenibilidad | Código en TypeScript, repositorio en GitHub con README; agregar un producto no requiere cambiar código; agregar un tema es solo sumar un grupo de colores | Media |
| RNF-18 | Disponibilidad | Hosting en Vercel y base de datos en Supabase, en planes gratuitos al inicio | Media |
| RNF-19 | Legal | Precios con IVA incluido; condiciones de garantía, despacho e instalación visibles (Ley del Consumidor); se muestra quién vende con el nombre del dueño, sin RUT (vende como persona natural y publicarlo expone sus datos) | Alta |

**Seguridad**

| ID | Requerimiento | Prioridad |
| --- | --- | --- |
| RNF-20 | El registro público de cuentas está desactivado; solo existe la cuenta del dueño | Alta |
| RNF-21 | Todas las tablas tienen RLS activado; escribir requiere estar en la tabla `admins` | Alta |
| RNF-22 | La clave secreta de Supabase (*secret key*, antes llamada service\_role) nunca llega al navegador | Alta |
| RNF-23 | Las rutas y acciones del panel verifican que el usuario sea admin en el servidor, no solo en `proxy.ts` (antes middleware) | Alta |
| RNF-24 | Todo dato que entra al servidor se valida (tipos, largos, precios positivos, tipo y tamaño de fotos de hasta 5 MB) | Alta |
| RNF-25 | El sitio envía cabeceras de seguridad (HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) con nota A en securityheaders.com. La CSP es estática, sin *nonce*, para no perder ISR: se prioriza la velocidad y la disponibilidad (RNF-11, RNF-29), aceptando `'unsafe-inline'` en scripts | Media |
| RNF-26 | El registro de clics está limitado por visitante para evitar inflado por bots: el visitante se reconoce por un hash de IP + navegador con sal diaria (ver RNF-15), y el clic se registra en segundo plano, sin atrasar la apertura de WhatsApp | Media |
| RNF-27 | Las cuentas de GitHub, Vercel, Supabase y del dueño tienen 2FA | Alta |
| RNF-28 | Hay un respaldo semanal de la base de datos y copia de las fotos originales | Media |
| RNF-29 | El sitio público sigue funcionando aunque la base de datos no responda (páginas con ISR) | Media |
| RNF-30 | Las dependencias se revisan con Dependabot y `npm audit` antes de cada publicación | Media |
| RNF-31 | Los textos editables son solo texto plano con límite de caracteres, validados con Zod en el servidor; nunca se interpretan como HTML (sin `dangerouslySetInnerHTML`) | Alta |
| RNF-32 | Cada cambio guardado en el panel se refleja en la página pública al guardar (revalidación de las páginas afectadas) | Alta |
| RNF-33 | El panel cumple las mismas reglas de accesibilidad que la página pública (18 px, botones de 48 px, contraste 4,5:1, trato de usted) y funciona en celular y computador | Alta |

Los controles concretos de cada requerimiento están en la sección 6 de [Diseño y arquitectura técnica](02_diseno_y_arquitectura.md).

## 6. Restricciones y supuestos

**Restricciones**

- Stack: Next.js + TypeScript + Tailwind CSS + Supabase (base de datos, login y fotos) + Vercel (hosting)
- Dominio `tecnihome.cl`, registrado en NIC Chile a nombre del dueño
- Sin pasarela de pago: toda venta se cierra por WhatsApp
- Plazo: construcción del 30 de noviembre al 3 de diciembre de 2026; el 4 de diciembre queda de colchón

**Supuestos**

- El dueño atiende el WhatsApp +56 9 7381 2422 en horario de 9:00 a 19:00
- El dueño entrega fotos buenas de los productos y el logo durante la semana
- El lanzamiento parte con 3 productos; el dueño agrega más desde el panel
- Mientras no lleguen los datos reales, se desarrolla con productos de ejemplo

## 7. Pendientes por confirmar con el cliente

Los datos que faltan del dueño y su seguimiento están en [Plan de trabajo y pendientes](03_plan_y_pendientes.md), sección 1. Cuando lleguen las respuestas, se actualizan los requerimientos que correspondan (sobre todo RF-02, RF-03, RF-04, RF-10 y RNF-19).
