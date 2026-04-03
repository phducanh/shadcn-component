import type { Meta, StoryObj } from '@storybook/react-vite'

import { ShadcnShowcase } from '@/components/shadcn-showcase'

const meta = {
  title: 'Showcase/Combinations',
  component: ShadcnShowcase,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ShadcnShowcase>

export default meta

type Story = StoryObj<typeof meta>

export const Gallery: Story = {}
