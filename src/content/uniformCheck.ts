import type { GenderedText } from '@studiolxd/tramoya'
import type { FigureBox } from '../design-system'
import type { AssetId } from './assets'
import { lockerRoomDavidRightAlt } from './lockerRoom'

// Scenes 28 to 34 of the "Guion" sheet: activity 8 "Revisa tu uniforme e
// higiene" and David's conclusion. Elements and feedback come from the
// "Actividades de aprendizaje" sheet.
//
// Each element has its boxes on the worker picture (420×1000) or on the picture
// of the hands (1200×600). Each box has a layer for each state, as large as the
// box. The worker picture is the figure with a hole in every box; the layers
// come from the picture with the faults and the one corrected in Magnific, and
// fill the hole.

/** A box of the picture with its layer for each state. */
export interface UniformBox extends FigureBox {
  problem: AssetId
  corrected: AssetId
}

export interface UniformElement {
  id: string
  /** Accessible name of what is pressed, e.g. "Oreja". */
  label: string
  /** Where it is; pressing any of its boxes corrects it (e.g. both ears). */
  boxes: UniformBox[]
  feedback: string
}

export interface Worker {
  id: string
  /** Accessible name and description of the worker. */
  label: string
  image: AssetId
  hands: AssetId
  elements: UniformElement[]
  /** Elements checked in the close-up of the hands (the nails). */
  handElements: UniformElement[]
}

// Scenes 28 to 33 (activity 8)
export const uniformCheck = {
  heading: 'Revisión de uniforme e higiene',
  backgroundAlt:
    'El vestuario del personal, con cuatro compañeros de pie, de frente, a punto de empezar su turno.',
  title: 'Antes de comenzar, revisa tu uniforme e higiene',
  statement: [
    'Cuatro compañeros están a punto de empezar su jornada en la cocina. Antes de entrar, hay que revisar que su aspecto sea el adecuado: uniforme completo y limpio, higiene personal correcta y sin objetos que puedan contaminar los alimentos o suponer un riesgo.',
    'Observa bien a cada personaje y pulsa sobre todos los elementos que deban modificarse, retirarse o corregirse. ¡No se te puede escapar ni uno! Cuando los tengas todos, ese trabajador estará listo para empezar.',
  ],
  statementLabel: 'Enunciado de la actividad',
  openStatement: 'Ver el enunciado',
  closeStatement: 'Cerrar el enunciado',
  zoomHands: (worker: string) => `Ver de cerca las manos · ${worker}`,
  handsLabel: (worker: string) => `Manos · ${worker}`,
  /** Centre of the zoom button on the worker picture, at its right side. */
  zoomAt: { x: 345, y: 650 },
  back: 'Volver',
  wrong: 'Ese elemento no supone un problema para la seguridad alimentaria.',
  feedbackContinue: 'Continuar',
  workers: [
    {
      id: 'worker4',
      label: 'Personaje 1: mujer con camisa blanca, pantalón negro, gorro de cocina y zapatos de tacón',
      image: 'worker4',
      hands: 'worker4Hands',
      elements: [
        {
          id: 'hair',
          label: 'Pelo',
          boxes: [
            { x: 116, y: 140, width: 74, height: 186, problem: 'worker4Hair1Problem', corrected: 'worker4Hair1Corrected' },
            { x: 228, y: 140, width: 82, height: 180, problem: 'worker4Hair2Problem', corrected: 'worker4Hair2Corrected' },
          ],
          feedback: '¡Bien! El pelo debe llevarse recogido y cubierto por el gorro para evitar que caiga en los alimentos.',
        },
        {
          id: 'armpits',
          label: 'Axilas',
          boxes: [
            { x: 100, y: 306, width: 60, height: 98, problem: 'worker4Armpits1Problem', corrected: 'worker4Armpits1Corrected' },
            { x: 262, y: 306, width: 62, height: 96, problem: 'worker4Armpits2Problem', corrected: 'worker4Armpits2Corrected' },
          ],
          feedback: '¡Correcto! La higiene corporal es imprescindible. Una ropa limpia no sustituye una higiene personal adecuada.',
        },
        {
          id: 'shoes',
          label: 'Zapatos',
          boxes: [{ x: 104, y: 884, width: 212, height: 96, problem: 'worker4ShoesProblem', corrected: 'worker4ShoesCorrected' }],
          feedback: '¡Muy bien! El calzado debe ser apropiado para trabajar: cerrado, cómodo, antideslizante y seguro.',
        },
      ],
      handElements: [
        {
          id: 'nails',
          label: 'Uñas',
          boxes: [
            { x: 120, y: 40, width: 380, height: 170, problem: 'worker4NailsProblem', corrected: 'worker4NailsCorrected' },
            { x: 700, y: 40, width: 380, height: 170, problem: 'worker4NailsProblem', corrected: 'worker4NailsCorrected' },
          ],
          feedback: '¡Bien visto! El esmalte puede desprenderse y caer en los alimentos. Las uñas deben llevarse sin pintar, cortas y limpias.',
        },
      ],
    },
    {
      id: 'worker2',
      label: 'Personaje 2: hombre con camiseta de tirantes blanca, pantalón negro y zapatos',
      image: 'worker2',
      hands: 'worker2Hands',
      elements: [
        {
          id: 'shirt',
          label: 'Camiseta',
          boxes: [{ x: 42, y: 192, width: 336, height: 410, problem: 'worker2ShirtProblem', corrected: 'worker2ShirtCorrected' }],
          feedback: '¡Correcto! La ropa de calle no sirve como uniforme. Debe usarse la camisa del uniforme, limpia.',
        },
        {
          id: 'watch',
          label: 'Muñeca',
          boxes: [{ x: 46, y: 500, width: 60, height: 62, problem: 'worker2WatchProblem', corrected: 'worker2WatchCorrected' }],
          feedback: '¡Bien! El reloj puede acumular suciedad y microorganismos. Debe retirarse antes de manipular alimentos.',
        },
        {
          id: 'stain',
          label: 'Pantalón',
          boxes: [{ x: 114, y: 622, width: 60, height: 114, problem: 'worker2StainProblem', corrected: 'worker2StainCorrected' }],
          feedback: '¡Muy bien! El uniforme debe estar limpio. Si se mancha, hay que cambiarlo o limpiarlo.',
        },
        {
          id: 'cap',
          label: 'Cabeza',
          boxes: [{ x: 126, y: 28, width: 160, height: 152, problem: 'worker2CapProblem', corrected: 'worker2CapCorrected' }],
          feedback: '¡Correcto! El gorro de cocina es obligatorio para evitar que el pelo caiga en los alimentos.',
        },
      ],
      handElements: [],
    },
    {
      id: 'worker3',
      label: 'Personaje 3: mujer con camisa blanca, pantalón negro largo y zapatos',
      image: 'worker3',
      hands: 'worker3Hands',
      elements: [
        {
          id: 'earrings',
          label: 'Orejas',
          boxes: [
            { x: 138, y: 170, width: 62, height: 62, problem: 'worker3Earrings1Problem', corrected: 'worker3Earrings1Corrected' },
            { x: 226, y: 170, width: 62, height: 62, problem: 'worker3Earrings2Problem', corrected: 'worker3Earrings2Corrected' },
          ],
          feedback: '¡Bien! Los pendientes grandes pueden desprenderse y contaminar los alimentos. Deben retirarse.',
        },
        {
          id: 'bracelet',
          label: 'Muñeca',
          boxes: [{ x: 308, y: 514, width: 62, height: 74, problem: 'worker3BraceletProblem', corrected: 'worker3BraceletCorrected' }],
          feedback: '¡Correcto! Las joyas acumulan suciedad y pueden caerse. No deben llevarse durante la manipulación.',
        },
        {
          id: 'cap',
          label: 'Cabeza',
          boxes: [{ x: 118, y: 16, width: 174, height: 160, problem: 'worker3CapProblem', corrected: 'worker3CapCorrected' }],
          feedback: '¡Correcto! El gorro de cocina es obligatorio para evitar que el pelo caiga en los alimentos.',
        },
      ],
      handElements: [
        {
          id: 'nails',
          label: 'Uñas',
          boxes: [
            { x: 120, y: 40, width: 380, height: 170, problem: 'worker3NailsProblem', corrected: 'worker3NailsCorrected' },
            { x: 700, y: 40, width: 380, height: 170, problem: 'worker3NailsProblem', corrected: 'worker3NailsCorrected' },
          ],
          feedback: '¡Muy bien! Las uñas deben estar cortas y limpias para evitar acumular suciedad y contaminar los alimentos.',
        },
      ],
    },
    {
      id: 'worker1',
      label: 'Personaje 4: hombre con camisa blanca, pantalón negro largo, gorro y zapatos negros',
      image: 'worker1',
      hands: 'worker1Hands',
      elements: [
        {
          id: 'beard',
          label: 'Barba',
          boxes: [{ x: 160, y: 150, width: 100, height: 90, problem: 'worker1BeardProblem', corrected: 'worker1BeardCorrected' }],
          feedback: '¡Bien! La barba puede acumular microorganismos y restos de comida. Debe cubrirse con una redecilla de protección.',
        },
        {
          id: 'phone',
          label: 'Bolsillo',
          boxes: [{ x: 248, y: 286, width: 60, height: 60, problem: 'worker1PhoneProblem', corrected: 'worker1PhoneCorrected' }],
          feedback: '¡Muy bien! El móvil acumula microorganismos y no debe llevarse durante la manipulación de alimentos.',
        },
        {
          id: 'earring',
          label: 'Oreja',
          boxes: [{ x: 222, y: 158, width: 62, height: 62, problem: 'worker1EarringProblem', corrected: 'worker1EarringCorrected' }],
          feedback: '¡Bien visto! Los pendientes grandes pueden caerse y contaminar los alimentos. No deben llevarse durante la jornada.',
        },
      ],
      handElements: [
        {
          id: 'nails',
          label: 'Uñas',
          boxes: [
            { x: 120, y: 40, width: 380, height: 170, problem: 'worker1NailsProblem', corrected: 'worker1NailsCorrected' },
            { x: 700, y: 40, width: 380, height: 170, problem: 'worker1NailsProblem', corrected: 'worker1NailsCorrected' },
          ],
          feedback: '¡Correcto! Las uñas sucias son un foco de contaminación. Hay que mantenerlas cortas y limpias.',
        },
      ],
    },
  ] satisfies Worker[],
}

// Scene 34
export const uniformConclusion = {
  heading: 'Vestuario: conclusión de la revisión',
  backgroundAlt: lockerRoomDavidRightAlt,
  davidAlt: 'David, de pie junto a la puerta.',
  speech: [
    'La ropa de calle no sirve como ropa de trabajo: acumula polvo, suciedad y microorganismos. El uniforme debe estar limpio al empezar la jornada, usarse solo para trabajar, cambiarse si se mancha y guardarse separado de la ropa de calle.',
    'Pero una ropa limpia no sustituye una buena higiene personal. Las dos cosas son necesarias para evitar que los microorganismos pasen de ti a los alimentos.',
    (g) =>
      `Bien. ${g('Ya estás listo para entrar en la cocina', 'Ya estás lista para entrar en la cocina', 'Ya puedes entrar en la cocina')}. Y allí, lo primero que vas a hacer es algo que repetirás cientos de veces al día... aunque no lo parezca. Ven, te lo enseño.`,
  ] satisfies GenderedText[],
  next: 'Seguir a David',
}
