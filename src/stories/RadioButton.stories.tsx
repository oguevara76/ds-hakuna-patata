import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioButton } from '../components'

const meta = {
  title: 'Componentes/RadioButton',
  component: RadioButton,
  args: { label: 'Mediana' },
} satisfies Meta<typeof RadioButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Estados: Story = {
  render: (args) => (
    <div className="space-y-3">
      <RadioButton {...args} name="a" label="Sin marcar" />
      <RadioButton {...args} name="b" label="Marcado" defaultChecked />
      <RadioButton {...args} name="c" label="Desactivado" disabled />
      <RadioButton {...args} name="d" label="Marcado y desactivado" defaultChecked disabled />
    </div>
  ),
}

export const Grupo: Story = {
  render: (args) => (
    <fieldset className="space-y-3">
      <legend className="mb-2 font-semibold">Tamaño de la bebida</legend>
      <RadioButton {...args} name="bebida" label="Pequeña" defaultChecked />
      <RadioButton {...args} name="bebida" label="Mediana" />
      <RadioButton {...args} name="bebida" label="Grande" />
    </fieldset>
  ),
}

export const ConDescripcion: Story = {
  name: 'Con descripción',
  args: { description: '50 cl' },
}
