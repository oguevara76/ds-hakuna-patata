import { useSyncExternalStore, type ComponentType } from 'react'
import { Tailwind } from './Tailwind.tsx'

// Cada archivo de src/screens/ aparece solo en el menú: antes.tsx → #/antes
const files = import.meta.glob<{ default: ComponentType }>('./screens/*.tsx', {
  eager: true,
})

const pages: Record<string, ComponentType> = { tailwind: Tailwind }
for (const [path, file] of Object.entries(files)) {
  const name = path.replace('./screens/', '').replace('.tsx', '')
  pages[name] = file.default
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const current = hash.replace('#/', '') || 'tailwind'
  const Page = Object.hasOwn(pages, current) ? pages[current] : undefined

  return (
    <div className="flex h-dvh flex-col">
      <nav
        aria-label="Páginas"
        className="flex shrink-0 gap-2 overflow-x-auto border-b border-stone-200 px-4 py-2"
      >
        {Object.keys(pages).map((name) => (
          <a
            key={name}
            href={`#/${name}`}
            aria-current={name === current ? 'page' : undefined}
            className="rounded-full px-4 py-2 text-sm font-medium text-stone-700 capitalize hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-blue-700 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700"
          >
            {name}
          </a>
        ))}
      </nav>
      <div key={current} className="min-h-0 flex-1 overflow-y-auto">
        {Page ? (
          <Page />
        ) : (
          <p className="p-6">Esta página no existe. Elige otra en el menú.</p>
        )}
      </div>
    </div>
  )
}
