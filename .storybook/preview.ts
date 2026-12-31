import type { Preview } from '@storybook/react-vite'
// Carga Tailwind para que las historias se vean como en la app
import '../src/index.css'

const preview: Preview = {
  // Crea la página Docs de cada componente
  tags: ['autodocs'],
}

export default preview
