import {
  IconBell,
  IconBurger,
  IconClock,
  IconCreditCard,
  IconGlass,
  IconMapPin,
  IconPizza,
  IconShoppingCart,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'
// El archivo de Tailwind con sus valores por defecto, leído como texto
import theme from 'tailwindcss/theme.css?raw'
import { Componentes } from './Componentes.tsx'

// Devuelve [nombre, valor] de cada variable que coincide con el patrón
const read = (pattern: RegExp) =>
  Array.from(theme.matchAll(pattern), (m) => [m[1], m[2]] as const)

const colors: Record<string, (readonly [string, string])[]> = {}
for (const [name, value] of read(/--color-([a-z]+-\d+):\s*([^;]+);/g)) {
  const [color, shade] = name.split('-')
  ;(colors[color] ??= []).push([shade, value])
}

const radii = read(/--radius-([a-z0-9]+):\s*([^;]+);/g)
const textSizes = read(/--text-([a-z0-9]+):\s*([^;]+);/g)
const lineHeights = Object.fromEntries(
  read(/--text-([a-z0-9]+)--line-height:\s*([^;]+);/g),
)
const spacingUnit = parseFloat(read(/--(spacing):\s*([^;]+);/g)[0][1])
// Tailwind admite cualquier múltiplo; estos son los pasos más habituales
const spacingSteps = [
  0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28,
  32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96,
]

const icons = {
  IconBurger,
  IconPizza,
  IconGlass,
  IconShoppingCart,
  IconCreditCard,
  IconBell,
  IconClock,
  IconMapPin,
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <Componentes />

      <h1 className="text-3xl font-bold">Tailwind</h1>
      <p className="mt-2">
        Valores que trae Tailwind por defecto. Todavía no son los del design
        system de Hakuna Patata.
      </p>

      <Section title="Color">
        <div className="space-y-3 overflow-x-auto">
          {Object.entries(colors).map(([color, shades]) => (
            <div key={color} className="flex min-w-2xl items-start gap-2">
              <h3 className="w-20 shrink-0 text-sm font-medium">{color}</h3>
              {shades.map(([shade, value]) => (
                <div key={shade} className="flex-1 text-center text-xs">
                  <div
                    className="h-10 rounded-md"
                    style={{ background: value }}
                    title={value}
                  />
                  {shade}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Espaciado">
        <ul className="space-y-1 text-sm">
          {spacingSteps.map((step) => (
            <li key={step} className="flex items-center gap-3">
              <span className="w-8 shrink-0">{step}</span>
              <span className="w-36 shrink-0">
                {step * spacingUnit}rem · {step * spacingUnit * 16}px
              </span>
              <span
                className="h-3 bg-neutral-800"
                style={{ width: `${step * spacingUnit}rem` }}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Radios">
        <div className="flex flex-wrap gap-4 text-center text-sm">
          {radii.map(([name, value]) => (
            <div key={name}>
              <div
                className="size-20 border border-neutral-400 bg-neutral-100"
                style={{ borderRadius: value }}
              />
              {name}
              <br />
              {value}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tamaños de texto">
        <ul className="space-y-2 overflow-x-auto">
          {textSizes.map(([name, value]) => (
            <li key={name} className="flex items-baseline gap-4">
              <span className="w-32 shrink-0 text-sm">
                {name} · {value}
              </span>
              <span
                className="whitespace-nowrap"
                style={{ fontSize: value, lineHeight: lineHeights[name] }}
              >
                Hakuna Patata
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Iconos">
        <ul className="flex flex-wrap gap-6">
          {Object.entries(icons).map(([name, Icon]) => (
            <li key={name} className="flex flex-col items-center gap-2 text-xs">
              <Icon size={32} stroke={1.5} aria-hidden />
              {name}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  )
}
