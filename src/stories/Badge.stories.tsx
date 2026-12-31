import { IconClock } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../components'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Preparando' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Badge {...args} color="gray">Recibido</Badge>
      <Badge {...args} color="amber">Preparando</Badge>
      <Badge {...args} color="green">Listo</Badge>
      <Badge {...args} color="red">Agotado</Badge>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} size="sm">Pequeño</Badge>
      <Badge {...args} size="md">Mediano</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { color: 'amber', icon: IconClock },
}
