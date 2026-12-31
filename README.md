# DS Hakuna Patata

Sistema de diseño de **Hakuna Patata**, construido desde cero.

## Qué es Hakuna Patata

Hakuna Patata es una app para pedir comida y bebida sin hacer cola en entornos muy dinámicos.

- **Los asistentes** consultan la carta, piden y pagan desde el móvil, y reciben un aviso cuando su pedido está listo.
- **Las casetas** buscan vender más y reducir los tiempos de espera.

## Qué es DS Hakuna Patata

Es el sistema de diseño del producto: las decisiones visuales y de interacción de Hakuna Patata convertidas en tokens y componentes reutilizables, para que diseño y código hablen el mismo idioma.

Es un proyecto de exploración y aprendizaje, pensado como muestra. Parte de un producto propio y se desarrolla en paralelo a él.

## Para quién es

- **Diseño:** para construir pantallas coherentes a partir de las mismas piezas.
- **Desarrollo:** para implementar la interfaz con tokens y componentes ya definidos.
- **Quien quiera ver el proceso:** como muestra de cómo se construye un sistema de diseño desde cero.

## Qué vamos a construir

| Capa | Contenido |
|---|---|
| Tokens | Variables creadas en Figma y trasladadas a código |
| Componentes | En React y TypeScript, sin librería de componentes |
| Documentación | Uso de los tokens y componentes |

## Tecnología

| Herramienta | Para qué | Estado |
|---|---|---|
| React con TypeScript | Componentes | Instalado |
| Vite | Arrancar y compilar el proyecto | Instalado |
| Tailwind CSS | Estilos | Instalado |
| Tabler Icons | Iconos | Instalado |
| Storybook | Catálogo de componentes | Instalado |

## Estado

**Fase inicial.**

- [x] Pantallas del producto diseñadas en Figma
- [x] Proyecto base con React, TypeScript y Vite
- [x] Tailwind CSS y Tabler Icons
- [ ] Variables en Figma
- [ ] Tokens en código
- [ ] Componentes en Figma
- [ ] Componentes en React
- [ ] Documentación

## Cómo arrancarlo

```bash
npm ci
npm run dev
```

La app se abre en http://localhost:3000. Si ese puerto está ocupado, avisa y se detiene.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca la app |
| `npm run build` | Compila el proyecto |
| `npm run lint` | Revisa el código |
| `npm run storybook` | Abre el catálogo de componentes en http://localhost:6006 |
| `npm run build-storybook` | Compila el catálogo |
