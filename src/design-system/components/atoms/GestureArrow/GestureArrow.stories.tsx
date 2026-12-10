import type { Meta, StoryObj } from '@storybook/react-vite'
import { Positioned } from '../../layout/Positioned/Positioned'
import { GestureArrow } from './GestureArrow'

const meta = {
  title: 'Átomos/GestureArrow',
  component: GestureArrow,
  parameters: { stage: true },
  args: { motion: 'circle' },
  decorators: [
    (Story) => (
      <Positioned center="both">
        <Story />
      </Positioned>
    ),
  ],
} satisfies Meta<typeof GestureArrow>

export default meta
type Story = StoryObj<typeof meta>

export const Circle: Story = {}
export const Vertical: Story = { args: { motion: 'vertical' } }
export const Horizontal: Story = { args: { motion: 'horizontal' } }
