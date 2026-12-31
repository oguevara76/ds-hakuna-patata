import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '../components'

const meta = {
  title: 'Componentes/Checkbox',
  component: Checkbox,
  args: { label: 'Queso' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Estados: Story = {
  render: (args) => (
    <div className="space-y-3">
      <Checkbox {...args} label="Sin marcar" />
      <Checkbox {...args} label="Marcado" defaultChecked />
      <Checkbox {...args} label="Desactivado" disabled />
      <Checkbox {...args} label="Marcado y desactivado" defaultChecked disabled />
    </div>
  ),
}

export const ConDescripcion: Story = {
  name: 'Con descripción',
  args: { description: '+ 1 €' },
}
