import { IconArrowRight, IconClock, IconShoppingCart } from '@tabler/icons-react'
import { Badge } from './components/Badge.tsx'
import { Button } from './components/Button.tsx'
import { Card } from './components/Card.tsx'
import { Checkbox } from './components/Checkbox.tsx'
import { RadioButton } from './components/RadioButton.tsx'

// Muestra de los componentes para poder verlos en el navegador
export function Componentes() {
  return (
    <section className="mb-16 space-y-6">
      <h2 className="text-3xl font-bold">Componentes</h2>

      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          <Button size={size} iconLeft={IconShoppingCart}>
            Añadir
          </Button>
          <Button size={size} variant="outline" iconRight={IconArrowRight}>
            Ver carta
          </Button>
          <Button size={size} variant="ghost">
            Cancelar
          </Button>
          <Button size={size} disabled>
            Agotado
          </Button>
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        <Badge>Recibido</Badge>
        <Badge color="amber" icon={IconClock}>
          Preparando
        </Badge>
        <Badge color="green">Listo</Badge>
        <Badge color="red" size="sm">
          Agotado
        </Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="Extras" footer={<Button>Confirmar</Button>}>
          <div className="space-y-3">
            <Checkbox label="Queso" description="+ 1 €" defaultChecked />
            <Checkbox label="Bacon" />
            <Checkbox label="Huevo" description="No disponible" disabled />
          </div>
        </Card>
        <Card variant="elevated" title="Tamaño de la bebida">
          <fieldset className="space-y-3">
            <legend className="sr-only">Tamaño de la bebida</legend>
            <RadioButton name="bebida" label="Pequeña" defaultChecked />
            <RadioButton name="bebida" label="Mediana" />
            <RadioButton name="bebida" label="Grande" disabled />
          </fieldset>
        </Card>
      </div>
    </section>
  )
}
