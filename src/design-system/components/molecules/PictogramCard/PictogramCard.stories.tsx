import type { Meta, StoryObj } from '@storybook/react-vite'
import { fixtures } from '../../../docs/fixtures'
import { Positioned } from '../../layout/Positioned/Positioned'
import { PictogramCard } from './PictogramCard'

const meta = {
  title: 'Moléculas/PictogramCard',
  component: PictogramCard,
  parameters: { stage: true },
  args: {
    pictogram: fixtures.pictogram,
    label: 'Situación',
    text: 'Acabas de cobrar con dinero en efectivo.',
  },
  decorators: [
    (Story) => (
      <Positioned top={150} center="x" width={640}>
        <Story />
      </Positioned>
    ),
  ],
} satisfies Meta<typeof PictogramCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
