import { IconArrowRight, IconShoppingCart } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../components'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Añadir' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button {...args} variant="solid">Solid</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="ghost">Ghost</Button>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

export const ConIconos: Story = {
  name: 'Con iconos',
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button {...args} iconLeft={IconShoppingCart}>Añadir</Button>
      <Button {...args} iconRight={IconArrowRight}>Ver carta</Button>
    </div>
  ),
}

export const Desactivado: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button {...args} variant="solid" disabled>Solid</Button>
      <Button {...args} variant="outline" disabled>Outline</Button>
      <Button {...args} variant="ghost" disabled>Ghost</Button>
    </div>
  ),
}
