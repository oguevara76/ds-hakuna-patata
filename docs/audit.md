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
