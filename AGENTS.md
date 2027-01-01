# AGENTS.md

Manual para trabajar en este repositorio. Léelo antes de cada tarea.

## Qué es

DS Hakuna Patata es mi sistema de diseño para Hakuna Patata, la app de pedido de comida y bebida.

## Tecnología

- React con TypeScript y Vite.
- Tailwind para los estilos.
- Tabler Icons para los iconos.
- Ninguna librería de componentes: los componentes los creamos desde cero.

## Componentes

- Cada componente va en su propio archivo dentro de `src/components/`.
- Todo componente nuevo se añade a `src/components/index.ts`.
- Fuera de esa carpeta, los componentes se importan desde `index.ts`.
- Todo componente nuevo lleva su historia en `src/stories/` y su fila en `docs/componentes.md`.

## Pantallas

- Cada pantalla va en su propio archivo dentro de `src/screens/`, con `export default`.
- Aparece sola en el menú de la app, con su nombre de archivo como dirección: `antes.tsx` se abre en `#/antes`.

## Cómo trabajamos

- En español.
- Siempre en una rama con PR, nunca directamente en `main`.
- Los cambios se explican sin jerga.
- Si cambia `package.json`, `package-lock.json` se actualiza en la misma PR.
