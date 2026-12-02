# Propuesta UX/UI: Tecnihome ayudando con sentido

Nov 30, 2026 · @Felipe · **Aprobada**

## Introducción

Este documento define **cómo se ve y cómo se usa** la página: la dirección visual, cada página sección por sección (con sus textos reales), el recorrido de cotización y los componentes reutilizables. Complementa a [Diseño y arquitectura](02_diseno_y_arquitectura.md), sección 1. Los textos marcados con **TODO** esperan confirmación del dueño y no se dan por definitivos.

**Para quién:** el adulto mayor (65+), que ve menos, toca con menos precisión y se pierde con muchas opciones, y su hijo o hija (35-55), que compara desde el celular y decide rápido si la página le da confianza. Los dos tienen que entender qué se vende, ver el precio y cotizar por WhatsApp en 2 toques.

## 1. Referencias analizadas

| Página | Qué hace bien | Qué hace mal |
| --- | --- | --- |
| [situ.care](https://situ.care/) | Entra por el problema ("¿Qué necesita su familiar?") con precio en cada opción; llamar además de WhatsApp; equipo con nombre y foto; cobertura y preguntas frecuentes | Larguísima; aviso de cookies que tapa la pantalla |
| [mentoracare.cl](https://mentoracare.cl/servicios) | Botón de cotizar por servicio; "Ideal para"; promete un tiempo de respuesta; "Cotizar" siempre visible en celular | Listas técnicas largas; letra chica; texto blanco sobre foto morada |
| [yotecuidosiempre.cl](https://yotecuidosiempre.cl/) | Corta y simple; teléfono arriba; preguntas que responden dudas reales | Sin precios; letra chica; fotos genéricas |
| [theoduloz.cl](https://www.theoduloz.cl/) | Ficha de producto clara (foto sobre blanco, precio grande); frase de trayectoria | Carruseles automáticos; menú escondido con 30 categorías; carrito |

## 2. Dirección visual

- **Personalidad, "el maestro ordenado":** cercano, preciso y sin adornos. La página muestra trabajo bien hecho y precios claros.
- **Lo memorable, en un solo lugar:** la portada pregunta "¿Qué le cuesta más en el baño?", con respuestas grandes para tocar.
- **Color:** base blanca; texto y títulos en azul noche `#1F2A44`; color del tema en fondos de sección, el título principal, links, botones secundarios e íconos; verde `#157347` exclusivo de WhatsApp.
- **Fotos:** reales y con luz natural; personas mayores en situaciones cotidianas; productos sobre muro blanco, todos encuadrados igual. Ninguna imagen se repite en dos secciones. Mientras no lleguen: ilustraciones simples y coherentes sobre fondo neutro.
- **Íconos:** Lucide, de línea, siempre con texto al lado.
- **Identidad:** sin detalle gráfico repetido por ahora (descartada el 01/12 ("la barra de apoyo" no gustó); la identidad queda en la paleta, las ilustraciones y la tipografía, y se puede proponer otro detalle más adelante).
- **Bordes:** botones 12 px, tarjetas 20 px, fotos 24 px. Casi sin sombras: solo la barra fija.
- **Espaciado:** 20 px a los lados en 360 px; 56 px entre secciones en celular, 96 px en computador; máximo 65 caracteres por línea.
- **Tipografía:** Atkinson Hyperlegible, regular y negrita, sin mayúsculas sostenidas. 18 px texto, 20 px destacado, 22 px subtítulo, 28 px título de sección, 32 px título principal (44 px en computador). Negrita solo en títulos, precios y botones. Precios en Figtree, para evitar el cero tachado de Atkinson.
- **Contenedor:** todas las secciones comparten el mismo ancho máximo y el mismo borde izquierdo.
- **Movimiento (Motion, respeta "reducir movimiento"):** solo como respuesta a una acción: abrir el menú, desplegar una respuesta, cambio del total al elegir una opción y un leve hundimiento al tocar botones y tarjetas (150-200 ms). Nada se mueve solo: no hay aparición al hacer scroll, carruseles, partículas, 3D ni texto animado.
- **Tono:** de usted, en español chileno simple.

## 3. Páginas (celular de 360 px)

**En todas las páginas: barra de contacto fija abajo (RF-07).** "Cotizar por WhatsApp" (verde) y "Llamar" (`tel:+56973812422`). En la ficha de producto muestra el precio elegido y "Cotizar por WhatsApp".

### Inicio

1. **Barra superior y encabezado** (estilo mentoracare.cl):
   - Barra superior azul noche: "Instalamos en toda la Región Metropolitana · Enviamos a todo Chile"; en computador, a la derecha, "Lunes a viernes, 9:00 a 19:00" y "Llamar al +56 9 7381 2422" (link `tel:`).
   - Encabezado: logo · Inicio · Productos · Envíos e instalación · Contacto · botón verde "Cotizar" (WhatsApp). Cada link lleva a su propia página; la actual va subrayada, en azul y con `aria-current="page"`.
   - Desde 1280 px el encabezado queda fijo arriba al bajar (la barra superior se va con el scroll) y la barra fija de abajo no se muestra. Bajo 1280 px: botón "Menú" escrito que abre los 4 links grandes, "Cotizar por WhatsApp" y "Llamar al +56 9 7381 2422".
2. **Portada a todo el ancho, con foto grande de fondo:** a la izquierda, sobre azul noche, "Barras de seguridad para el baño, instaladas en su casa" y "Para bañarse y usar el WC sin miedo a caerse. Instalamos en toda la Región Metropolitana y enviamos a todo Chile." Botones **"Cotizar por WhatsApp"** (verde) y **"Llamar"** (borde blanco). Debajo, una línea con checks: 10 años instalando · Garantía de 6 meses · Precios con IVA incluido. La foto ocupa el lado derecho y se funde con un degradado azul noche; en celular queda de fondo bajo un velo al 80 %, para que el texto blanco tenga siempre 4,5:1 o más. Foto provisoria hasta tener una real del dueño. La barra fija aparece recién cuando el botón de WhatsApp sale de la pantalla.
3. **Orientador "¿Qué le cuesta más en el baño?"** (idea de mentoracare.cl, una pregunta por pantalla). "Responda 1 o 2 preguntas y le decimos qué le sirve. Sin compromiso."
   - Pregunta 1 de 2, "¿Dónde necesita apoyo?": En el WC / En la ducha → Barra de seguridad para baño; En la tina → pregunta 2; No estoy seguro → WhatsApp con el mensaje de asesoría.
   - Pregunta 2 de 2, "En la tina, ¿qué le cuesta más?": Pasar la pierna por el borde → Rebaje de tina; Afirmarse al entrar o salir, sin que estorbe → Barra plegable.
   - Resultado: "Le recomendamos" + producto, descripción y dos botones que cotizan directo por WhatsApp ("Cotizar instalado $75.000" verde lleno y "Cotizar solo el producto $35.000" con borde verde); si el producto tiene varios tamaños, "Ver tamaños y cotizar" lleva a la ficha. Además "Ver detalle del producto" y "Volver a empezar".
   - Al cambiar de paso el foco va al título nuevo; el cambio es un fundido corto que respeta "reducir movimiento".
   - Recorrido más corto: "En el WC" + "Cotizar instalado" = 2 toques desde el inicio hasta WhatsApp.
4. **"Todos nuestros productos"**: fila deslizable (inspirada en vitrinas de tiendas) con todos los productos, pensada para cuando haya más. Tarjeta tipo vitrina: ilustración, nombre, descripción y franja de precio ("Instalado desde $75.000" grande, "Solo el producto $35.000"). Nunca se mueve sola: avanza al deslizar o con dos flechas redondas de 56 px, siempre FUERA de las tarjetas: en tablet y computador en un carril a cada lado, a la altura de la ilustración; en celular, debajo, a los lados del indicador. Tienen nombre para lectores de pantalla ("Ver productos anteriores" / "Ver productos siguientes"), se atenúan en cada extremo y solo aparecen si hay más productos de los que caben. Sin barra de scroll visible. Indicador de posición: puntos si hay hasta 6 posiciones; si hay más, el texto "1 de 15" (celular) o "1 a 3 de 15" (computador). Probado con 15 productos de prueba.
5. **¿Por qué instalada y no comprarla en la ferretería?** *Oculta hasta que el dueño confirme los datos.*
6. **Quién va a su casa:** foto, nombre y experiencia del técnico. *Oculta hasta recibir foto y nombre.*
7. **Cómo funciona,** en 3 pasos: escríbanos o llámenos → le confirmamos precio y día → lo instalamos o se lo enviamos.
8. **Reseñas:** oculta mientras no haya (RF-30).
9. **¿Dónde atendemos?** Región Metropolitana (lo instalamos) y regiones (se lo enviamos con manual). "Le respondemos en minutos…" va solo en la barra fija y en el contacto del pie, no aquí.
10. **Preguntas frecuentes:** las 3 más importantes.
11. **Cierre:** "¿No sabe cuál necesita?" con el botón de asesoría.
12. **Pie de página:** horario, teléfono, cobertura, garantía y nombre de quien vende (sin RUT).

### Catálogo `/productos`

Tipo tienda (inspirado en tiendas como Falabella y en el banner de mentoracare.cl):

1. **Banner grande** con foto de fondo bajo un velo azul noche (texto blanco con 4,5:1 o más) y texto centrado: "Productos y precios" + "Barras de seguridad y rebaje de tina, instalados en su casa en la Región Metropolitana o enviados a todo Chile. Todos los precios incluyen IVA." + botón "No sé cuál elegir" (WhatsApp de asesoría). Foto provisoria distinta a la del inicio.
2. **Buscador y filtros** a la izquierda (fijos al bajar en computador): "Buscar producto" (entiende palabras con o sin tilde), "¿Dónde lo necesita?" (En el WC / En la ducha / En la tina), "Ordenar por" (menor precio, mayor precio, nombre) y "Solo productos disponibles". En celular el buscador queda visible y los filtros se abren con el botón "Filtros".
3. **Grilla** con las tarjetas tipo vitrina (1 columna en celular, 2 en tablet, 3 en computador grande) y el conteo "3 productos" (anunciado a lectores de pantalla).
4. **Sin resultados:** "No encontramos productos con esos filtros." con "Limpiar filtros" y "Preguntar por WhatsApp".

### Ficha de producto `/productos/[slug]`

1. "← Volver a productos".
2. Foto principal y miniaturas que se tocan ("Foto 1 de 4"); nunca se mueven solas.
3. Nombre, descripción e "Ideal para".
4. "1. Elija el tamaño" (solo si hay más de una variante; la primera viene marcada).
5. "¿Cómo lo quiere?": **Instalado en su casa** ("Solo Región Metropolitana. Lo instalamos en hasta 10 días hábiles.") o **Solo el producto** ("Se lo enviamos a todo Chile por Starken, con su manual de instalación. El envío se paga aparte.").
6. Total con IVA, "Cotizar por WhatsApp" y "Se abre WhatsApp con su consulta ya escrita. Solo tiene que enviarla." Fuera de horario: "Le responderemos el próximo día hábil desde las 9:00."
7. Detalles: material, medidas, carga máxima (solo si el fabricante la informa), manual PDF.
8. Garantía: "6 meses, para el producto y la instalación." "Visita técnica por fallas fuera de garantía: $60.000." (**TODO** confirmar redacción).
9. Otros productos.

### Despacho e instalación

Página `/despacho-e-instalacion`, con el mismo banner que el catálogo (foto distinta) y más detalle, solo con datos confirmados (lo pendiente va con TODO en el código):

1. **Banner:** "Envíos, instalación y pagos" + bajada + "Cotizar por WhatsApp".
2. **"En esta página":** atajos grandes a cada sección.
3. **En resumen:** Región Metropolitana vs. Regiones (¿lo instalan?, plazo, costo de envío, manual, precio que aplica). En computador es una tabla accesible; en celular, dos tarjetas.
4. **Instalación en la RM:** qué incluye, cómo se coordina (3 pasos) y tipos de muro (TODO confirmar).
5. **Envíos a regiones:** Starken a domicilio (sin retiro), unas 48 horas, envío aparte según ciudad, manual en PDF (también el rebaje de tina).
6. **Cómo pagar:** transferencia, efectivo o link de pago con tarjeta; se paga antes del envío o la instalación; boleta o factura.
7. **Garantía y cambios:** 6 meses, producto e instalación; cambios si llega dañado o no es lo que buscaba; visita técnica por fallas fuera de garantía $60.000 (TODO confirmar redacción).
8. **Quién vende y horario:** persona natural con 10 años de experiencia (nombre pendiente, sin RUT); lunes a viernes de 9:00 a 19:00, sin fines de semana.
9. **Cierre:** "¿Le quedó alguna duda?" con WhatsApp y Llamar.

### Preguntas frecuentes

Sección del inicio (`/#preguntas`), sin página aparte mientras sean menos de 12 preguntas (RF-11). Acordeón con 8 preguntas: cuánto se demoran, si instalan en mi comuna, tipos de muro (TODO confirmar), envíos a regiones, cómo pago, garantía (TODO redacción de la visita técnica), qué pasa si llega dañado o no era lo que buscaba, y si atienden fines de semana. Cada respuesta enlaza a su parte en Envíos e instalación. Los datos estructurados `FAQPage` para Google se evalúan el jueves (requieren una excepción a la regla de no usar `dangerouslySetInnerHTML`).

### Contacto

Página `/contacto`: banner con foto (distinta a las demás) y "Le responde directamente el técnico…"; "¿Cómo prefiere contactarnos?" con dos tarjetas: Por WhatsApp ("Escribir por WhatsApp") y Por teléfono ("Llamar al +56 9 7381 2422"); "Antes de escribirnos": horario (sin fines de semana, respuesta el próximo día hábil fuera de horario), dónde atendemos (link a Envíos), no tenemos local y quién vende (nombre pendiente, sin RUT).

## 4. Recorrido de cotización

Un hijo busca "barra de seguridad baño adulto mayor" y llega a la ficha de la barra de baño:

1. Toca "Instalado en su casa · $75.000" → **toque 1**
2. Toca "Cotizar por WhatsApp" → **toque 2**
3. WhatsApp se abre con el mensaje escrito; lo envía (ya fuera de la página).

**2 toques desde la ficha (RNF-07).** Si llega al inicio, suma 1 toque: la situación que lo describe en "¿Qué le cuesta más en el baño?".

## 5. Componentes

Base (shadcn/ui en `components/ui/`, adaptados): `Button` (variantes whatsapp, primario, contorno, claro, link; tamaños 48 y 56 px), `Card`, `Accordion`, `RadioGroup`.

Públicos: `TituloSeccion`, `BotonWhatsApp`, `BarraContacto` (WhatsApp y Llamar), `Encabezado` con menú, `Orientador`, `FilaProductos`, `TarjetaProducto` (vitrina con franja de precio), `Ilustraciones`, `FichaCotizar` (tamaño, opción, total y cotizar), `PiePagina`. Pendientes para las páginas siguientes: `GaleriaFotos`, `TablaComparacion`, `PresentacionTecnico`, `EtiquetaAgotado`.

**Lighthouse (celular, versión de producción):** 30/11, inicio 94 / 100 y ficha 96 / 100 (rendimiento / accesibilidad); 01/12, con la portada de foto grande, inicio 92 / 100; con el orientador y la fila de productos, inicio 94 / 100. Buenas prácticas y SEO 100 en ambas. Meta: 90 o más.

Panel del dueño: `CampoTexto`, `CampoPrecio`, `Interruptor` (siempre con texto), `SubirArchivo`, `ConfirmarBorrado`, `AvisoGuardado`, `FilaProducto`, `VistaPreviaTema`.

## 6. Panel del dueño

Detalle completo, pantalla por pantalla y con los espacios de fotos, en [Panel del dueño](05_panel_admin.md).

> **Actualización 03/12/2026 · Dirección "Tienda clara".** Felipe pidió subir el nivel visual de las páginas públicas. Se revisaron con la skill web-review y se rediseñaron (encabezado de una barra, portada dividida, franja de confianza, carrusel de productos con tarjetas 4:3, ficha con galería fija y bloques de información, Envíos más corta con índice lateral, Contacto en dos columnas, pie nuevo, ícono y imagen para compartir). El sistema visual quedó en [`DESIGN.md`](../DESIGN.md). Se mantiene el carrusel con flechas del inicio (pedido de Felipe). Lo que aquí se describe de cada sección sigue valiendo en contenido; la forma manda DESIGN.md.
