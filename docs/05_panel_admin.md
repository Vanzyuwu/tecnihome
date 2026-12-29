# Panel del dueño (`/admin`): pantallas

Dic 1, 2026 · @Felipe · **Propuesta, pendiente de aprobación**

## Introducción

Este documento muestra cómo se ve y cómo se usa el panel del dueño, pantalla por pantalla, en un celular de 360 px. Completa a [Requerimientos](01_requerimientos.md) (RF-15 a RF-37), [Diseño y arquitectura](02_diseno_y_arquitectura.md) §2, §5 y §6, y [Propuesta UX/UI](04_propuesta_ux.md).

**Quién lo usa:** el dueño. Se maneja bien con la tecnología, pero no es programador. Lo usa en el celular y en el computador, y tiene que poder hacer todo solo.

## 1. Reglas del panel

- **Mismas reglas que la página pública:** texto de 18 px o más, botones de 48 px o más, contraste de 4,5:1, trato de usted, Atkinson Hyperlegible y los componentes de `components/ui`.
- **Una tarea por pantalla.** Nada de tablas anchas: en celular todo se ve como lista.
- **Menú con 5 secciones:** Productos · Textos · Reseñas · Cotizaciones · Apariencia (más "Inicio del panel"). En computador va fijo a la izquierda (la sección actual en azul con texto blanco); en celular, un botón **"Menú"** en la barra superior que abre el menú como cajón lateral. (Se descartó una barra abajo: 5 secciones con texto de 18 px no caben en 360 px.)
- **Estilo (02/12, pedido de Felipe: "se ve antiguo"):** componentes de shadcn/ui adaptados (18 px, 48 px): paneles blancos sobre fondo neutro frío, interruptores, casillas tipo ficha, menú "⋮ Opciones", diálogos de confirmación y avisos flotantes (sonner). Nada de links subrayados como menú.
- **Seguridad (29/12):** sexta sección del menú, para registrar los celulares de la verificación en dos pasos.
- **"Cerrar sesión" siempre visible** arriba a la derecha.
- **Después de cada acción, un aviso en palabras** que se queda unos segundos y se anuncia a lectores de pantalla: "Producto guardado. Ya se ve en la página."
- **Errores sin códigos técnicos:** "No pudimos guardar. Revise su conexión e intente de nuevo." Cada campo con error dice qué corregir ("Escriba un precio mayor a 0").
- **Borrar siempre pide confirmación con el nombre** de lo que se borra. Ocultar se ofrece antes que borrar.
- **Si sale de un formulario con cambios sin guardar:** "Tiene cambios sin guardar. ¿Salir sin guardar?" con "Seguir editando" (principal) y "Salir sin guardar".
- **El verde sigue siendo solo de WhatsApp.** Los botones del panel usan el azul del tema.

## 2. Pantallas (celular, 360 px)

### 2.1 Ingreso `/admin/login` (fuera del proxy)

```
┌──────────────────────────────────┐
│ [logo] Tecnihome                 │
│                                  │
│ Entrar al panel                  │
│                                  │
│ Correo                           │
│ ┌──────────────────────────────┐ │
│ │ dueño@correo.cl              │ │
│ └──────────────────────────────┘ │
│ Contraseña                       │
│ ┌────────────────────┐┌────────┐ │
│ │ ••••••••••         ││Mostrar │ │
│ └────────────────────┘└────────┘ │
│ ┌──────────────────────────────┐ │
│ │           Entrar             │ │
│ └──────────────────────────────┘ │
│ Olvidé mi contraseña             │
└──────────────────────────────────┘
```

Error: "El correo o la contraseña no coinciden. Revise e intente de nuevo." Supabase limita los intentos.

### 2.2 Restablecer contraseña `/admin/restablecer-contrasena` (fuera del proxy)

- **Paso 1:** "Escriba su correo y le mandamos un link para crear una contraseña nueva." → botón **Enviar link** → "Listo. Revise su correo (también la carpeta de spam)." El mensaje es el mismo exista o no la cuenta, para no revelar correos.
- **Paso 2** (al volver desde el correo): "Contraseña nueva" y "Repítala", con la regla a la vista (12 caracteres o más) → **Guardar contraseña** → lleva al inicio del panel.

### 2.3 Inicio del panel `/admin`

```
┌──────────────────────────────────┐
│ [logo]  [Ver mi página] [Cerrar sesión]│
│ [Menú del panel: Inicio        ▾]│
├──────────────────────────────────┤
│ Hola, [Nombre]                   │
│ ┌──────────────┐┌──────────────┐ │
│ │ 3 productos  ││ 12 cotizacio-│ │
│ │ a la venta   ││ nes este mes │ │
│ └──────────────┘└──────────────┘ │
│ ┌──────────────────────────────┐ │
│ │ [📦] Productos             > │ │
│ │ Precios, fotos y manuales    │ │
│ ├──────────────────────────────┤ │
│ │ [✎] Textos de la página    > │ │
│ │ Títulos, preguntas, horario  │ │
│ ├──────────────────────────────┤ │
│ │ [★] Reseñas                > │ │
│ ├──────────────────────────────┤ │
│ │ [▤] Cotizaciones           > │ │
│ ├──────────────────────────────┤ │
│ │ [◐] Apariencia             > │ │
│ │ Colores y fotos de la página │ │
│ └──────────────────────────────┘ │
│ Ver mi página ↗                  │
├──────────────────────────────────┤
└──────────────────────────────────┘
```

(Los íconos son de Lucide; los corchetes solo los representan en este dibujo.)

### 2.4 Productos `/admin/productos`

```
┌──────────────────────────────────┐
│ Productos                        │
│ ┌──────────────────────────────┐ │
│ │   + Agregar producto         │ │
│ └──────────────────────────────┘ │
│ Buscar: [_____________________]  │
│ ┌──────────────────────────────┐ │
│ │[foto] Barra de seguridad     │ │
│ │       Instalado desde $75.000│ │
│ │ Visible en la página   (●─ ) │ │
│ │ En el inicio           (●─ ) │ │
│ │ Agotado                ( ─●) │ │
│ │ ┌──────────────────────────┐ │ │
│ │ │        Editar            │ │ │
│ │ └──────────────────────────┘ │ │
│ └──────────────────────────────┘ │
│ (una tarjeta por producto)       │
└──────────────────────────────────┘
```

Los interruptores siempre llevan su texto y se guardan al tocarlos, con aviso "Guardado".

### 2.5 Editar producto `/admin/productos/[id]`

Editor en dos columnas, como los editores de tiendas en línea. **Principal:** Información, ¿Dónde se usa? y Tamaños y precios. **Lateral:** Estado (interruptores), Fotos, Manual y Dibujo provisorio. En celular, todo en una columna. Una **barra de guardar** fija abajo aparece cuando hay cambios ("Descartar" y "Guardar cambios"). Las fotos y el manual de un producto ya creado se guardan solos al subirlos.

**Agregar producto** (`/admin/productos/nuevo`): el mismo editor, **incluidas fotos y manual**: quedan en espera y se suben al tocar "Crear producto"; luego lleva a la edición. Nace **oculto**: un producto solo puede estar "Visible en la página" si tiene foto principal o un dibujo provisorio (lo valida el servidor).

**Bloque 1, Datos:** Nombre (máx. 80) · Descripción (máx. 300, con contador "120 de 300") · Material · Medidas · Ideal para (separado por comas, máx. 6) · ¿Dónde se usa? (WC / Ducha / Tina / **Otro lugar**, que abre un cuadro para escribirlo, máx. 40) · Dibujo provisorio (mientras no haya foto) · Agotado · Destacado en el inicio · Visible en la página.

*Categoría:* por ahora no se muestra (no hay categorías definidas y el catálogo filtra por "¿Dónde se usa?"). Se agrega si el dueño lo pide.

**Bloque 2, Fotos** (la parte más importante; ver §3). Máximo 1 principal + 8 adicionales.

**Bloque 3, Tamaños y precios (variantes):**

```
│ Tamaños y precios                │
│ Si el producto tiene un solo     │
│ tamaño, deje una sola fila.      │
│ ┌──────────────────────────────┐ │
│ │ Nombre del tamaño            │ │
│ │ [ 60 cm                    ] │ │
│ │ Precio solo el producto      │ │
│ │ [$ 35.000                  ] │ │
│ │ Precio instalado             │ │
│ │ [$ 75.000                  ] │ │
│ │ Carga máxima (opcional)      │ │
│ │ [ 120 ] kg  (dato del fabri- │ │
│ │ cante; si no lo sabe, vacío) │ │
│ │ [Subir] [Bajar] [Borrar]     │ │
│ └──────────────────────────────┘ │
│ + Agregar otro tamaño            │
```

Validación: precios enteros mayores a 0 y precio instalado mayor o igual al precio solo.

**"Se hace a medida, con visita" (29/12):** interruptor sobre los tamaños. Encendido, cada tamaño pide solo un **Valor referencial** (vacío = "A cotizar") y aparece "El valor es por…" (ej. metro lineal).

**Bloque 4, Manual de instalación:** "Manual actual: manual-barra.pdf (1,2 MB)" con **Ver** · **Reemplazar** · **Quitar**. Solo PDF de hasta 10 MB.

**Bloque 5, Zona de peligro** (separado y al final): **Borrar producto** → "¿Borrar 'Barra de seguridad para baño'? Se borran también sus 4 fotos y su manual. Esto no se puede deshacer. Si solo quiere sacarlo de la página, use 'Visible en la página'." → botones **No borrar** (principal) y **Sí, borrar**.

### 2.6 Textos `/admin/textos`

```
┌──────────────────────────────────┐
│ Textos de la página              │
│ Cambie lo que dice su página.    │
│ El número de WhatsApp no se      │
│ puede cambiar aquí.              │
│ Inicio                           │
│ ┌──────────────────────────────┐ │
│ │ Portada                    > │ │
│ │ Título grande y texto de abajo│ │
│ ├──────────────────────────────┤ │
│ │ Cómo funciona (3 pasos)    > │ │
│ ├──────────────────────────────┤ │
│ │ Preguntas frecuentes (8)   > │ │
│ └──────────────────────────────┘ │
│ Envíos e instalación             │
│ │ Textos de la página        > │ │
│ │ Garantía y cambios         > │ │
│ Contacto                         │
│ │ Textos de la página        > │ │
│ Horario de atención              │
│ │ Lunes a viernes, 9 a 19 h  > │ │
└──────────────────────────────────┘
```

**Editar una sección** (ejemplo: Portada):

```
│ ← Textos                         │
│ Portada del inicio               │
│ [Ver en la página ↗]             │
│                                  │
│ Título grande del inicio         │
│ Aparece arriba de todo, en       │
│ letras grandes.                  │
│ ┌──────────────────────────────┐ │
│ │Barras de seguridad para el   │ │
│ │baño, instaladas en su casa   │ │
│ └──────────────────────────────┘ │
│ 55 de 70 letras                  │
│                                  │
│ Texto bajo el título             │
│ ┌──────────────────────────────┐ │
│ │Para bañarse y usar el WC...  │ │
│ └──────────────────────────────┘ │
│ 120 de 200 letras                │
│ [Volver al texto original]       │
│ ┌──────────────────────────────┐ │
│ │       Guardar cambios        │ │
│ └──────────────────────────────┘ │
```

- El contador cambia de color y dice "Se pasó por 5 letras" si excede el límite; no deja guardar.
- **"Volver al texto original"** restaura el texto por defecto (con confirmación).
- **Preguntas frecuentes:** lista con menú "⋮ Opciones" (**Editar / Mover hacia arriba / Mover hacia abajo / Ocultar / Borrar**) y **+ Agregar pregunta** (pregunta máx. 120, respuesta máx. 600, y un link opcional a la parte de Envíos que la explica). Las 8 preguntas del inicio se cargan con la migración `20261203000000_textos_y_preguntas.sql`. Si no queda ninguna visible, la sección no aparece.
- **Horario:** casillas para los días (lunes a domingo) y dos selectores de hora cada media hora (inicio y término). Al lado, la vista previa: "Así se verá: Lunes a viernes, de 9:00 a 19:00". Se usa en el encabezado, pie, barra de contacto, Contacto (el banner agrega "Atendemos …" después de su texto), Envíos y el aviso "fuera de horario" de la ficha.
- **Textos en lista** (`garantia.cubre`, `garantia.cambios`): un punto por línea; la página los muestra como viñetas.

### 2.7 Reseñas `/admin/resenas`

Recordatorio fijo arriba: **"Publique solo reseñas que el cliente le autorizó."** (más: nombre o iniciales, nunca dirección ni teléfono). Lista con nombre o iniciales, comuna, el comienzo del texto e interruptor **"Visible en el inicio"**, y menú "⋮ Opciones" con **Editar** y **Borrar** (con confirmación). **+ Agregar reseña** abre un formulario de 3 campos: nombre o iniciales (máx. 40), comuna (máx. 40) y texto (máx. 400).

### 2.8 Cotizaciones `/admin/cotizaciones`

Selector de mes (por defecto, el actual). En celular, una lista: "Barra de seguridad para baño — 8 cotizaciones (5 instalado, 3 solo producto)", ordenada de mayor a menor, con una barra horizontal simple. Al final, las de "No sé cuál necesito" y las generales. En computador, una tabla simple con las mismas columnas.

### 2.9 Apariencia `/admin/apariencia`

- **Colores de la página:** las 4 tarjetas de tema con una mini vista previa real (un trozo de portada con sus colores y el botón verde). Se elige uno y se toca **Usar estos colores** → "Listo. Su página ya usa el tema Calma."
- **Fotos de la página:** 4 espacios con nombre, vista previa y descripción, igual que los de producto (§3): "Foto grande del inicio", "Foto del banner de Productos", "Foto del banner de Envíos" y "Foto del banner de Contacto".
- *Implementación (03/12):* el tema se aplica en el contenedor de la parte pública (`data-tema`), así el panel conserva siempre sus colores de base y las vistas previas del panel muestran cada tema real. Cada espacio de foto dice si muestra "Su foto" o la "Foto provisoria"; "Volver a la provisoria" borra la foto subida. Las fotos de página se guardan en `fotos/paginas/<uuid>.webp`, redibujadas a WebP igual que las de producto.

## 3. Espacios de fotos (cómo se ven)

Cada espacio tiene **nombre, dónde aparece y una vista previa con el recorte real**:

```
│ Foto principal                   │
│ Se ve en el catálogo, en el      │
│ inicio y arriba en la ficha.     │
│ ┌──────────────────────────────┐ │
│ │                              │ │
│ │     [ foto actual, 4:3 ]     │ │
│ │                              │ │
│ └──────────────────────────────┘ │
│ Así se ve en el catálogo:        │
│ ┌─────────────┐                  │
│ │[mini tarjeta│                  │
│ │ con la foto]│                  │
│ └─────────────┘                  │
│ Descripción de la foto *         │
│ ┌──────────────────────────────┐ │
│ │Barra de 60 cm instalada junto│ │
│ │al WC                         │ │
│ └──────────────────────────────┘ │
│ Sirve a quienes no ven la foto.  │
│ [Reemplazar foto]                │
├──────────────────────────────────┤
│ Fotos adicionales (3 de 8)       │
│ Se ven en la galería de la ficha.│
│ ┌────┐ 1. Vista de frente        │
│ │foto│ [Subir][Bajar]            │
│ └────┘ [Usar como principal]     │
│        [Reemplazar] [Borrar]     │
│ ┌────┐ 2. ...                    │
│ └────┘                           │
│ + Agregar foto adicional         │
```

**Al elegir una foto, antes de subirla:**
1. **Tipo:** si no es JPG, PNG o WebP: "Este archivo no es una foto que podamos usar. Elija una foto JPG, PNG o WebP."
2. **Tamaño:** **toda** foto se redibuja en el navegador a WebP de 2000 px de lado como máximo (sin instalar nada). Si era más grande o pesaba más de 5 MB se avisa: "Achicamos su foto para que cargue rápido. Se ve igual." Redibujarla además borra los datos ocultos de la cámara, como la ubicación GPS de la casa del cliente.
3. **Proporción:** si no es la esperada (4:3 para productos; 3:2 para el inicio y los banners), se muestra la foto con el área que se va a ver marcada: "Su foto es más alta que el espacio. Se verá la parte marcada; lo de afuera se recorta." Opciones: **Usar así** o **Elegir otra foto**.
4. **Descripción obligatoria:** no deja guardar sin ella (máx. 150 letras), con un ejemplo a la vista.
5. **Subiendo:** barra de progreso con texto ("Subiendo foto… 60 %").

**Reemplazar** sube la foto nueva **en el mismo lugar** (misma posición y misma marca de principal) y borra la anterior del Storage. **Borrar** pide confirmación ("¿Borrar esta foto? Se quita de la página y no se puede deshacer.") y la borra también del Storage. **Usar como principal** cambia cuál es la principal; la anterior pasa a ser la primera adicional. Un producto no puede quedar sin foto principal mientras esté visible en la página: si se borra la principal, la primera adicional pasa a principal.

## 4. Textos editables (lista)

Fuente única en `lib/textos.ts`: clave, nombre en el panel, dónde aparece, límite y texto por defecto. Solo texto plano; los saltos de línea se respetan.

| Página | Clave | Nombre en el panel | Límite |
| --- | --- | --- | --- |
| Inicio | `inicio.titulo` | Título grande del inicio | 70 |
| Inicio | `inicio.subtitulo` | Texto bajo el título | 200 |
| Inicio | `inicio.confianza_1` a `_3` | Líneas con ✓ bajo el botón | 40 c/u |
| Inicio | `pasos.1.titulo` a `pasos.3.titulo` | Título de cada paso de "Cómo funciona" | 45 c/u |
| Inicio | `pasos.1.texto` a `pasos.3.texto` | Texto de cada paso | 180 c/u |
| Envíos | `envios.bajada` | Texto del banner | 220 |
| Envíos | `envios.instalacion` | Texto de "Instalación en la RM" | 300 |
| Envíos | `envios.regiones` | Texto de "Envíos a regiones" | 300 |
| Envíos | `envios.pagos` | Texto de "Cómo pagar" | 300 |
| Envíos | `garantia.duracion` | Duración de la garantía (ej. "6 meses") | 20 |
| Envíos | `garantia.cubre` | Qué cubre la garantía | 300 |
| Envíos | `garantia.cambios` | Cuándo se cambia un producto | 300 |
| Envíos | `garantia.visita_tecnica` | Visita técnica fuera de garantía | 200 |
| Contacto | `contacto.bajada` | Texto del banner de Contacto | 200 |
| Todas | `atencion.respuesta` | Frase sobre el tiempo de respuesta | 80 |

Preguntas frecuentes: tabla `preguntas_frecuentes`. Horario: `configuracion` (días y horas). Los precios y los datos de productos se editan en Productos, no aquí. No editable: el número de WhatsApp.

## 5. Seguridad del panel

- `proxy.ts` protege `/admin/*` salvo login y restablecer contraseña (refresca la sesión y redirige al login si no hay sesión).
- **Además**, cada página y cada server action del panel llama a `requireAdmin()`: `supabase.auth.getUser()` + existencia en la tabla `admins`. Si falla, no hace nada y responde "No tiene permiso para hacer esto".
- Todo lo que entra se valida con Zod (largos, precios enteros > 0, tipo y peso de archivos, claves de texto de la lista fija).
- RLS en todas las tablas nuevas (`fotos_producto`, `textos`, `preguntas_frecuentes`): lectura pública, escritura solo admin.
- Storage: escritura solo admin; bucket `fotos` (JPG/PNG/WebP, 5 MB) y bucket `manuales` (PDF, 10 MB), con los límites puestos también en el bucket.
- Después de guardar: `revalidatePath` de las páginas afectadas (RNF-32).
- Nada de `dangerouslySetInnerHTML`: los textos se muestran como texto (los saltos de línea con `white-space: pre-line`).

## 6. Orden de construcción

1. **Login y protección:** login, restablecer contraseña, `proxy.ts`, `requireAdmin()`, inicio del panel con menú y cerrar sesión. *Requiere antes: proyecto de Supabase creado, registro público desactivado, cuenta del dueño, migraciones con todas las tablas y la fila del dueño en `admins`.*
2. **Productos con variantes y fotos:** lista, editar, variantes, espacios de fotos, manual y borrar. La página pública pasa a leer de Supabase (con los datos de ejemplo cargados como semilla).
3. **Textos:** `lib/textos.ts`, tabla `textos`, preguntas frecuentes y horario; las páginas leen de la base con texto por defecto.
4. **Reseñas, cotizaciones y apariencia.**

Un commit por parte y push al terminar cada una.
