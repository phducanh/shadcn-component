import type { Preview } from '@storybook/react-vite'

import { AppProviders } from '../src/components/app-providers'
import '../src/index.css'

const preview: Preview = {
  decorators: [
    (Story) => (
      <AppProviders>
        <Story />
      </AppProviders>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['Components', 'Showcase'],
      },
    },
  },
}

export default preview
