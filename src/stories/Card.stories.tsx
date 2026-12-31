import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card } from '../components'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: { title: 'Menú del día', children: 'Hamburguesa y bebida.' },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="grid max-w-xl gap-4 sm:grid-cols-2">
      <Card {...args} variant="outline" title="Outline" />
      <Card {...args} variant="elevated" title="Elevated" />
    </div>
  ),
}

export const Espaciado: Story = {
  render: (args) => (
    <div className="max-w-sm space-y-4">
      <Card {...args} padding="sm" title="Pequeño" />
      <Card {...args} padding="md" title="Mediano" />
      <Card {...args} padding="lg" title="Grande" />
    </div>
  ),
}

export const ConPie: Story = {
  name: 'Con pie',
  args: { footer: <Button>Pedir</Button>, className: 'max-w-sm' },
}

export const SoloContenido: Story = {
  name: 'Solo contenido',
  args: { title: undefined, className: 'max-w-sm' },
}
