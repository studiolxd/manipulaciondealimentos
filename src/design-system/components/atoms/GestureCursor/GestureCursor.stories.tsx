import type { Meta, StoryObj } from '@storybook/react-vite'
import { Positioned } from '../../layout/Positioned/Positioned'
import { GestureCursor } from './GestureCursor'

const meta = {
  title: 'Átomos/GestureCursor',
  component: GestureCursor,
  parameters: { stage: true },
  decorators: [
    (Story) => (
      <Positioned center="both">
        <Story />
      </Positioned>
    ),
  ],
} satisfies Meta<typeof GestureCursor>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
