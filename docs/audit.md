# Auditoría del design system

Foto de `src/components/` en el commit `db27d2e`. Las medidas en px suponen el tamaño de letra base del navegador (16 px).

## 1. Inventario de componentes

| Componente | Variantes | Tamaños | Por defecto | Estados y extras |
|---|---|---|---|---|
| Badge | `color`: `gray`, `green`, `amber`, `red` | `size`: `sm`, `md` | `gray`, `md` | Icono opcional |
| Button | `variant`: `solid`, `outline`, `ghost` | `size`: `sm` (32 px de alto), `md` (40 px), `lg` (48 px) | `solid`, `md` | Hover, foco, desactivado; icono a izquierda y derecha |
| Card | `variant`: `outline`, `elevated` | `padding`: `sm` (12 px), `md` (16 px), `lg` (24 px) | `outline`, `md` | Título y pie opcionales |
| Checkbox | Ninguna | Uno (casilla de 20 px) | Sin marcar | Marcado, foco, desactivado; descripción opcional |
| RadioButton | Ninguna | Uno (círculo de 20 px) | Sin marcar | Marcado, foco, desactivado; descripción opcional |

## 2. Valores de Tailwind por componente

Las clases de esta sección son las escritas en cada componente.

### Colores

| Componente | Colores |
|---|---|
| Badge | `stone-100`, `stone-700`, `green-100`, `green-800`, `amber-100`, `amber-900`, `red-100`, `red-800` |
| Button | `blue-50`, `blue-700`, `blue-800`, `white` |
| Card | `stone-200`, `stone-900`, `white` |
| Checkbox | `blue-700`, `stone-500`, `stone-600`, `white` |
| RadioButton | `blue-700`, `stone-500`, `stone-600` |

### Espaciados y medidas

Un paso de la escala equivale a 4 px (`px-3` = 12 px).

| Componente | Relleno y margen | Separación | Alto, ancho y posición |
|---|---|---|---|
| Badge | `px-2`, `px-2.5`, `py-0.5`, `py-1` | `gap-1` | — |
| Button | `px-3`, `px-4`, `px-6` | `gap-1.5`, `gap-2` | `h-8`, `h-10`, `h-12` |
| Card | `p-3`, `p-4`, `p-6`, `mb-2`, `mt-4` | — | — |
| Checkbox | `mt-0.5` | `gap-3` | `size-5`, `top-0.5`, `left-0.5` |
| RadioButton | `mt-0.5` | `gap-3` | `size-5` |

### Radios

| Componente | Radio |
|---|---|
| Badge | `rounded-full` |
| Button | `rounded-full` |
| Card | `rounded-xl` (12 px) |
| Checkbox | `rounded-sm` (4 px) |
| RadioButton | `rounded-full` |

## 3. Valores escritos a mano

No hay tokens propios: cada componente elige sus valores directamente. No hay ningún color hex ni ningún valor escrito con la unidad `px`.

### Colores de Tailwind

| Archivo y línea | Dónde se aplica | Clases |
|---|---|---|
| `src/components/Badge.tsx:5` | Color `gray` | `bg-stone-100`, `text-stone-700` |
| `src/components/Badge.tsx:6` | Color `green` | `bg-green-100`, `text-green-800` |
| `src/components/Badge.tsx:7` | Color `amber` | `bg-amber-100`, `text-amber-900` |
| `src/components/Badge.tsx:8` | Color `red` | `bg-red-100`, `text-red-800` |
| `src/components/Button.tsx:5` | Variante `solid` | `bg-blue-700`, `text-white`, `hover:bg-blue-800` |
| `src/components/Button.tsx:6` | Variante `outline` | `border-blue-700`, `text-blue-700`, `hover:bg-blue-50` |
| `src/components/Button.tsx:7` | Variante `ghost` | `text-blue-700`, `hover:bg-blue-50` |
| `src/components/Button.tsx:38` | Foco | `outline-blue-700` |
| `src/components/Card.tsx:4` | Variante `outline` | `border-stone-200` |
| `src/components/Card.tsx:32` | Fondo y texto | `bg-white`, `text-stone-900` |
| `src/components/Checkbox.tsx:29` | Borde, marcado y foco | `border-stone-500`, `checked:border-blue-700`, `checked:bg-blue-700`, `outline-blue-700` |
| `src/components/Checkbox.tsx:36` | Icono de marca | `text-white` |
| `src/components/Checkbox.tsx:42` | Descripción | `text-stone-600` |
| `src/components/RadioButton.tsx:27` | Borde, marcado y foco | `border-stone-500`, `checked:border-blue-700`, `outline-blue-700` |
| `src/components/RadioButton.tsx:33` | Descripción | `text-stone-600` |

### Medidas en números (píxeles sin unidad)

| Archivo y línea | Valor |
|---|---|
| `src/components/Badge.tsx:12` | Icono de 12 px |
| `src/components/Badge.tsx:13` | Icono de 14 px |
| `src/components/Button.tsx:11` | Icono de 16 px |
| `src/components/Button.tsx:12` | Icono de 18 px |
| `src/components/Button.tsx:13` | Icono de 20 px |
| `src/components/Checkbox.tsx:33` | Icono de 16 px |
| `src/components/Checkbox.tsx:34` | Grosor de trazo 3 |

### Grosores escritos como clase

| Archivo y línea | Clases |
|---|---|
| `src/components/Button.tsx:6` | `border` (1 px) |
| `src/components/Button.tsx:38` | `outline-2`, `outline-offset-2` (2 px) |
| `src/components/Card.tsx:4` | `border` (1 px) |
| `src/components/Checkbox.tsx:29` | `border-2`, `outline-2`, `outline-offset-2` (2 px) |
| `src/components/RadioButton.tsx:27` | `border-2`, `outline-2`, `outline-offset-2` (2 px), `checked:border-6` (6 px) |

## 4. Nombres que un agente no adivinaría

| Componente | Nombre o comportamiento | Lo que un agente podría suponer |
|---|---|---|
| Badge | El color se elige con `color` y nombres de color (`green`, `amber`) | `variant` o `tone`, con `success` o `warning` |
| Badge | Solo hay `sm` y `md` | Que existe `lg`, como en Button |
| Button | `solid`, `outline`, `ghost`; no hay variante de peligro | `primary`, `secondary`, `danger` |
| Button | `iconLeft` e `iconRight` reciben el icono sin montar: `iconLeft={IconBell}` | `icon`, `leftIcon` o `iconLeft={<IconBell />}` |
| Button | `type` es `button` si no se indica | Que envía el formulario, como un botón HTML |
| Card | `outline` y `elevated`; `outline` no se ve igual que en Button | `bordered` o `shadow` |
| Card | El espacio interior es `padding`, no `size` | `size` |
| Card | `title` admite cualquier contenido y siempre se pinta como `h3` | El texto emergente del atributo HTML `title` |
| Card | `footer` es una prop | Componentes aparte como `CardFooter` |
| Checkbox, RadioButton | `label` es obligatorio; no se usa `children` | El texto entre las etiquetas |
| Checkbox, RadioButton | El texto secundario es `description` | `helperText` o `hint` |
| Checkbox, RadioButton | `className` va al contenedor; el resto de props, al `input` | Que `className` estiliza la casilla |
| Checkbox, RadioButton | No hay `size`, `error` ni estado intermedio como props | Que existen |
| RadioButton | Se llama `RadioButton` y no trae grupo: se agrupa con `name` | `Radio` y `RadioGroup` |
| Todos | `className` se añade a las clases propias; no garantiza sustituirlas | Que siempre puede sobrescribir un color o un tamaño |

## 5. Prueba sin reglas

Qué ha salido mal en `src/screens/antes.tsx` (commit `702e833`), una pantalla hecha con los componentes pero sin reglas de uso.

### Valores escritos a mano

No hay ningún color hex ni ningún valor escrito con la unidad `px`.

**Colores de Tailwind**

| Archivo y línea | Dónde se aplica | Clases |
|---|---|---|
| `src/screens/antes.tsx:82` | Icono del estado vacío | `text-blue-700` |
| `src/screens/antes.tsx:86` | Texto del estado vacío | `text-stone-600` |
| `src/screens/antes.tsx:116` | Nombre de quien habla | `text-stone-600` |
| `src/screens/antes.tsx:137` | Línea sobre el campo | `border-stone-200` |
| `src/screens/antes.tsx:148` | Campo para escribir | `border-stone-500`, `placeholder:text-stone-600`, `outline-blue-700` |

**Medidas, textos y radios**

| Archivo y línea | Dónde se aplica | Valores |
|---|---|---|
| `src/screens/antes.tsx:61` | Ancho de la pantalla | `max-w-2xl` |
| `src/screens/antes.tsx:62` | Cabecera | `gap-3`, `px-4`, `py-3` |
| `src/screens/antes.tsx:63` | Título | `text-xl`, `font-semibold` |
| `src/screens/antes.tsx:75` | Zona de mensajes | `px-4`, `py-4` |
| `src/screens/antes.tsx:77` | Estado vacío | `gap-4` |
| `src/screens/antes.tsx:79` | Icono del estado vacío | Tamaño 48 (px sin unidad) |
| `src/screens/antes.tsx:80` | Icono del estado vacío | Grosor de trazo 1.5 |
| `src/screens/antes.tsx:85` | Título del estado vacío | `text-lg`, `font-semibold` |
| `src/screens/antes.tsx:86` | Texto del estado vacío | `mt-1` |
| `src/screens/antes.tsx:90` | Sugerencias | `gap-2` |
| `src/screens/antes.tsx:106` | Historial | `gap-4` |
| `src/screens/antes.tsx:113` | Ancho del mensaje | `max-w-4/5` |
| `src/screens/antes.tsx:116` | Nombre de quien habla | `mb-1`, `text-sm` |
| `src/screens/antes.tsx:122` | Margen añadido a `Badge` desde fuera | `mb-2` |
| `src/screens/antes.tsx:132` | Margen al bajar al último mensaje | `scroll-mb-4` |
| `src/screens/antes.tsx:137` | Formulario | `gap-2`, `border-t`, `p-4` |
| `src/screens/antes.tsx:148` | Campo para escribir | `h-12`, `px-4`, `rounded-full`, `border`, `outline-2`, `outline-offset-2` |

### Componentes copiados en vez de usados

Ningún componente está copiado entero: `Button`, `Card` y `Badge` se importan. Lo copiado son trozos de sus estilos, casi siempre porque falta un componente.

| Archivo y línea | Qué se ha copiado | De dónde sale | Por qué |
|---|---|---|---|
| `src/screens/antes.tsx:148` | Alto y redondeo del campo (`h-12`, `rounded-full`) | `src/components/Button.tsx:13` y `:38` | No hay componente para escribir texto |
| `src/screens/antes.tsx:148` | Color del borde y foco del campo | `src/components/Checkbox.tsx:29` | No hay componente para escribir texto |
| `src/screens/antes.tsx:85` | Estilo de título (`text-lg font-semibold`) | `src/components/Card.tsx:35` | No hay estilos de texto compartidos |
| `src/screens/antes.tsx:116` | Texto secundario (`text-sm text-stone-600`) | `src/components/Checkbox.tsx:42` | No hay estilos de texto compartidos |

Además, el mensaje (`src/screens/antes.tsx:111` a `:128`) está montado a mano con `Card`, `Badge` y un texto. No copia nada, pero habría que repetirlo en otra pantalla.

### Nombres distintos de los de los componentes

Todas las props usadas de `Button`, `Card` y `Badge` existen y se llaman igual. Las diferencias están en los nombres propios de la pantalla y en el uso de algunas variantes.

| Archivo y línea | En la pantalla | En los componentes |
|---|---|---|
| `src/screens/antes.tsx:7` | `text` para el contenido del mensaje | `children` en `Card` y `Badge` |
| `src/screens/antes.tsx:8` | `status` para el estado del pedido | `Badge` no tiene estados, solo `color` |
| `src/screens/antes.tsx:122` | El color es siempre `green`, sea cual sea `status` | Nada indica qué color corresponde a cada estado |
| `src/screens/antes.tsx:120` | `elevated` significa "usuario" y `outline`, "asistente" | En `Card` solo describen el aspecto: sombra o borde |
| `src/screens/antes.tsx:139` | La etiqueta del campo es un elemento aparte | `label` es una prop en `Checkbox` y `RadioButton` |
| `src/screens/antes.tsx:143` | El identificador está en español (`mensaje`) | Los nombres del código están en inglés |
| `src/screens/antes.tsx:32` | La pantalla se llama `Antes`, pero su título es "Asistente" | Los componentes se llaman como lo que son |
