import type { Meta, StoryObj } from '@storybook/react-vite'
import { Positioned } from '../../layout/Positioned/Positioned'
import { Poster } from './Poster'

const meta = {
  title: 'Organismos/Poster',
  component: Poster,
  parameters: { stage: true },
  args: {
    title: 'La salud del manipulador',
    lead: 'Si estás enfermo, puedes contaminar los alimentos.',
    listTitle: 'Avisa si tienes',
    items: [
      'Diarrea',
      'Vómitos',
      'Fiebre',
      'Dolor de garganta con fiebre',
      'Infecciones en la piel',
      'Secreciones de nariz, ojos u oídos',
      'Otros síntomas de infección',
    ],
    stepsTitle: 'Qué hacer',
    steps: ['Informa de inmediato a tu responsable.', 'No lo ocultes ni decidas por tu cuenta.', 'Vuelve a manipular alimentos solo cuando te lo indiquen.'],
    footer: 'Comunicarlo a tiempo protege a los clientes y a tu equipo.',
  },
  decorators: [
    (Story) => (
      <Positioned top={40} center="x" width={780} height={1000}>
        <Story />
      </Positioned>
    ),
  ],
} satisfies Meta<typeof Poster>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithArtwork: Story = {
  args: {
    artwork: { src: 'assets/objects/health-poster.png', width: 780, height: 1000 },
    listIcon: { src: 'assets/objects/health-poster-symptoms.png', width: 256, height: 256 },
    stepsIcon: { src: 'assets/objects/health-poster-steps.png', width: 256, height: 256 },
  },
}
