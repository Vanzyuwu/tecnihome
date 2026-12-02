# DESIGN.md · Tecnihome ayudando con sentido

Dirección **"Tienda clara"** (03/12/2026, elegida por Felipe): una tienda en
línea moderna y sobria, con los productos al frente, pensada para adultos
mayores y sus familias. Complementa a `docs/02` §1 y `docs/04`; si chocan,
mandan los docs.

## Principios
1. **Productos al frente.** El inicio muestra los productos en grilla, con precio visible, apenas pasa la portada.
2. **Una idea por sección, con su propia forma.** Nada de repetir "título + cajitas" en todas: portada dividida, franja de confianza, grilla, pasos, dos columnas para preguntas.
3. **Confianza en datos, no en adjetivos.** Plazos, garantía, cobertura y precios con IVA, siempre visibles. Nada inventado.
4. **Mismo lenguaje que el panel.** Paneles blancos con sombra suave sobre fondo gris frío.

## Color
| Rol | Token | Uso |
|---|---|---|
| Fondo | `--color-fondo` #fff | Página |
| Bloques | `--color-panel` #f2f4f7 | Franjas grises (pasos, preguntas, pie de ficha) |
| Texto | `--color-texto` #1f2a44 | Títulos y texto (14,3:1) |
| Secundario | `--muted-foreground` #3d4a63 | Bajadas y ayudas (9:1) |
| Tema (`--primary`) | `--color-titulo` | Links, botones secundarios, íconos, precio |
| Tema suave | `--color-seccion` | Franja de confianza y fondos de íconos |
| WhatsApp | `--color-whatsapp` #157347 | **Solo** botones de WhatsApp |

Los 4 temas (`data-tema` en el contenedor público) cambian solo los colores del tema.

## Tipografía
- **Atkinson Hyperlegible** para todo; **dígitos 0-9 de Figtree** (sin cero tachado) vía `unicode-range`; precios grandes en Figtree 700 (`.precio`).
- Escala: portada `titulo-hero` 36→56 px · sección `titulo-seccion` 30→40 px · tarjeta `titulo-3` 22 px · texto 18 px (mínimo) · bajadas 20 px.

## Forma y espacio
- Contenedor 76rem. Secciones con 64 px (celular) a 96 px (computador) de aire vertical.
- Bordes: botones 12 px, tarjetas 20 px, fotos 24 px.
- Sombras: `sombra-tarjeta` en reposo, `sombra-elevada` al pasar el mouse (con un leve levante de 2 px).
- Fotos: productos 4:3; portada y banners 3:2 (mismas proporciones que recorta el panel).

## Componentes
- **Encabezado:** una sola barra blanca, fija arriba en computador: logo, menú, teléfono y "Cotizar" (verde).
- **Encabezado de página:** título y bajada a la izquierda, foto 3:2 a la derecha (sin velos sobre el texto).
- **Tarjeta de producto:** foto 4:3, nombre, descripción corta y franja de precio ("Instalado desde" grande).
- **Franja de confianza:** 4 ítems con ícono y texto corto.
- **Botones:** verde = WhatsApp; azul del tema = acción principal no-WhatsApp; borde = secundaria.
- Movimiento: 150–200 ms, solo para estados (hover, abrir/cerrar). Respeta "reducir movimiento".
