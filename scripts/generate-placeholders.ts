// Generates flat geometric PNG placeholders for every asset in the manifest,
// plus a few drawn ones: the kitchen of activity 4 with its 8 details where the
// points are, and the security camera videos of activity 3 (6-second clips,
// with ffmpeg) and their thumbnails. Existing files are kept, so final artwork
// is never overwritten; pass --force to regenerate everything.
//
//   pnpm placeholders [--force]

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { generatePlaceholders, type Placeholder } from '@studiolxd/tramoya/placeholders'
import { assets, type AssetId } from '../src/content/assets.ts'
import { kitchenDetectives } from '../src/content/kitchenDetectives.ts'
import { securityCameras } from '../src/content/securityCameras.ts'
import { videos } from '../src/content/videos.ts'
import { icons, type RasterIconName } from '../src/design-system/icons.manifest.ts'

const publicDir = join(import.meta.dirname, '..', 'public')
const force = process.argv.includes('--force')

// Activity 9: the two layers of each washing gesture, drawn as hand outlines below.
const handPoses = {
  Palms: { label: 'Palmas', top: 'translate(0 -420) rotate(180) scale(0.9)' },
  Back: { label: 'Dorso', top: 'translate(10 -40) scale(-1 1)' },
  BetweenFingers: { label: 'Entre los dedos', top: 'rotate(25) scale(-1 1)' },
  Fingertips: { label: 'Yemas', top: 'translate(0 -150) rotate(180) scale(0.7)' },
  Thumbs: { label: 'Pulgares', top: 'translate(-110 -110) rotate(120) scale(0.7)' },
  Nails: { label: 'Uñas', top: 'translate(0 -130) rotate(180) scale(0.6)' },
  Wrists: { label: 'Muñecas', top: 'translate(20 -30) rotate(-90) scale(0.8)' },
} as const
type HandPose = keyof typeof handPoses
type HandPoseAssetId = `hands${HandPose}Base` | `hands${HandPose}Top`

const handPosePlaceholders = Object.fromEntries(
  Object.entries(handPoses).flatMap(([pose, { label }]) => [
    [`hands${pose}Base`, { shape: 'rounded', color: '#e3b896', label: `${label} · mano de abajo` }],
    [`hands${pose}Top`, { shape: 'rounded', color: '#d49a73', label: `${label} · mano de arriba` }],
  ]),
) as Record<HandPoseAssetId, Placeholder>

const placeholders: Record<AssetId | RasterIconName, Placeholder> = {
  ...handPosePlaceholders,
  addressFormBackground: { shape: 'rect', color: '#d9d4c7', label: 'Fondo · Forma de tratamiento' },
  facadeBackground: { shape: 'rect', color: '#e8c9a0', label: 'Fondo · Fachada del restaurante' },
  diningRoomBackground: { shape: 'rect', color: '#c9d8c5', label: 'Fondo · Salón comedor' },
  diningTableBackground: { shape: 'rect', color: '#b9cbd9', label: 'Fondo · Mesa con David (POV)' },
  diningTableTopBackground: { shape: 'rect', color: '#c7b8a3', label: 'Fondo · Mesa vista desde arriba' },
  davidStanding: { shape: 'rounded', color: '#4f7a5a', label: 'David · De pie' },
  davidDiningRoom: { shape: 'rounded', color: '#4f7a5a', label: 'David · Medio cuerpo, salón comedor' },
  davidSeated: { shape: 'rounded', color: '#4f7a5a', label: 'David · Sentado' },
  cardPaper: { shape: 'rounded', color: '#f6f0e3', label: 'Tarjeta en blanco' },
  cardOscar: { shape: 'rounded', color: '#8fa9c9', label: 'Óscar' },
  cardLaura: { shape: 'rounded', color: '#c98fb4', label: 'Laura' },
  cardPablo: { shape: 'rounded', color: '#8fc9b0', label: 'Pablo' },
  cardMarta: { shape: 'rounded', color: '#c9b48f', label: 'Marta' },
  cardMiguel: { shape: 'rounded', color: '#a58fc9', label: 'Miguel' },
  cardJavier: { shape: 'rounded', color: '#8fc0c9', label: 'Javier' },
  cardAna: { shape: 'rounded', color: '#c9998f', label: 'Ana' },
  cardSonia: { shape: 'rounded', color: '#b0c98f', label: 'Sonia' },
  cardCarmen: { shape: 'rounded', color: '#c98fa0', label: 'Carmen' },
  cardSergio: { shape: 'rounded', color: '#9aa3b5', label: 'Sergio' },
  cardElena: { shape: 'rounded', color: '#c9c28f', label: 'Elena' },
  receptionBackground: { shape: 'rect', color: '#d8c3a5', label: 'Fondo · Recepción (tablet en el mostrador)' },
  receptionStandingBackground: { shape: 'rect', color: '#e8d9c4', label: 'Fondo · Recepción con David de pie' },
  tabletFrameImage: { shape: 'rect', color: '#2b2523', label: 'Tablet · Marco sobre el fondo' },
  counterTopBackground: { shape: 'rect', color: '#a87b51', label: 'Fondo · Mostrador de madera desde arriba' },
  lockerRoomBackground: { shape: 'rect', color: '#b8c4cc', label: 'Fondo · Vestuario' },
  lockerRoomDavidRightBackground: { shape: 'rect', color: '#a9b8c2', label: 'Fondo · Vestuario con David de pie a la derecha' },
  lockerRoomDavidPointingBackground: { shape: 'rect', color: '#9fb0bb', label: 'Fondo · Vestuario con David a la izquierda señalando el cartel' },
  lockerRoomDavidLeftBackground: { shape: 'rect', color: '#c3cdd3', label: 'Fondo · Vestuario con David de pie a la izquierda' },
  healthPosterArtwork: { shape: 'rect', color: '#f3ead8', label: 'Cartel de salud · Papel' },
  healthPosterSymptomsIcon: { shape: 'circle', color: '#e8a08f', label: 'Síntomas' },
  healthPosterStepsIcon: { shape: 'circle', color: '#9fc58c', label: 'Avisar' },
  davidHalfBody: { shape: 'rounded', color: '#4f7a5a', label: 'David · De pie, medio cuerpo' },
  kitchenSinkBackground: { shape: 'rect', color: '#dfe6e9', label: 'Fondo · Fregadero de la cocina' },
  washingHands: { shape: 'rounded', color: '#e3b896', label: 'Manos del alumno' },
  soapDispenser: { shape: 'rounded', color: '#8fb8c9', label: 'Jabón' },
  paperTowel: { shape: 'rounded', color: '#f1ece2', label: 'Papel' },
  washSituation1: { shape: 'rounded', color: '#e6dccb', label: 'Situación 1' },
  washSituation2: { shape: 'rounded', color: '#e6dccb', label: 'Situación 2' },
  washSituation3: { shape: 'rounded', color: '#e6dccb', label: 'Situación 3' },
  washSituation4: { shape: 'rounded', color: '#e6dccb', label: 'Situación 4' },
  washSituation5: { shape: 'rounded', color: '#e6dccb', label: 'Situación 5' },
  washSituation6: { shape: 'rounded', color: '#e6dccb', label: 'Situación 6' },
  washSituation7: { shape: 'rounded', color: '#e6dccb', label: 'Situación 7' },
  washSituation8: { shape: 'rounded', color: '#e6dccb', label: 'Situación 8' },
  washSituation9: { shape: 'rounded', color: '#e6dccb', label: 'Situación 9' },
  washSituation10: { shape: 'rounded', color: '#e6dccb', label: 'Situación 10' },
  washSituation11: { shape: 'rounded', color: '#e6dccb', label: 'Situación 11' },
  washSituation12: { shape: 'rounded', color: '#e6dccb', label: 'Situación 12' },
  washSituation13: { shape: 'rounded', color: '#e6dccb', label: 'Situación 13' },
  washSituation14: { shape: 'rounded', color: '#e6dccb', label: 'Situación 14' },
  kitchenCounterBackground: { shape: 'rect', color: '#d5dbde', label: 'Fondo · Encimera con el botiquín' },
  woundedHands: { shape: 'rounded', color: '#e3b896', label: 'Manos con una herida' },
  cottonPad: { shape: 'rounded', color: '#f4f1ea', label: 'Algodón' },
  woundDisinfectant: { shape: 'rounded', color: '#8fb8c9', label: 'Desinfectante' },
  bandage: { shape: 'rounded', color: '#e8c9a0', label: 'Apósito' },
  scissors: { shape: 'rounded', color: '#b8bfc4', label: 'Tijeras' },
  disposableGlove: { shape: 'rounded', color: '#9ec5e0', label: 'Guante' },
  cameraThumbnail1: { shape: 'rect', color: '#2b3a40', label: 'Cámara 1' },
  cameraThumbnail2: { shape: 'rect', color: '#2b3a40', label: 'Cámara 2' },
  cameraThumbnail3: { shape: 'rect', color: '#2b3a40', label: 'Cámara 3' },
  cameraThumbnail4: { shape: 'rect', color: '#2b3a40', label: 'Cámara 4' },
  cameraThumbnail5: { shape: 'rect', color: '#2b3a40', label: 'Cámara 5' },
  cameraThumbnail6: { shape: 'rect', color: '#2b3a40', label: 'Cámara 6' },
  cameraThumbnail7: { shape: 'rect', color: '#2b3a40', label: 'Cámara 7' },
  cameraThumbnail8: { shape: 'rect', color: '#2b3a40', label: 'Cámara 8' },
  kitchenScene: { shape: 'rect', color: '#dfe6e9', label: 'Cocina profesional' },
  kitchenSceneFixed: { shape: 'rect', color: '#e6efe9', label: 'Cocina profesional · reglas cumplidas' },
  worker1: { shape: 'rounded', color: '#9aa3b5', label: 'Trabajador 1' },
  worker1Hands: { shape: 'rect', color: '#c9b48f', label: 'Manos · trabajador 1' },
  worker1EarringProblem: { shape: 'rect', color: '#d64545', label: 'Pendiente' },
  worker1EarringCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Pendiente · corregido' },
  worker1BeardProblem: { shape: 'rect', color: '#d64545', label: 'Barba' },
  worker1BeardCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Barba · corregido' },
  worker1PhoneProblem: { shape: 'rect', color: '#d64545', label: 'Móvil' },
  worker1PhoneCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Móvil · corregido' },
  worker1NailsProblem: { shape: 'rect', color: '#d64545', label: 'Uñas sucias' },
  worker1NailsCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Uñas limpias' },
  worker2: { shape: 'rounded', color: '#9aa3b5', label: 'Trabajador 2' },
  worker2Hands: { shape: 'rect', color: '#c9b48f', label: 'Manos · trabajador 2' },
  worker2WatchProblem: { shape: 'rect', color: '#d64545', label: 'Reloj' },
  worker2WatchCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Reloj · corregido' },
  worker2StainProblem: { shape: 'rect', color: '#d64545', label: 'Mancha' },
  worker2StainCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Mancha · corregido' },
  worker2CapProblem: { shape: 'rect', color: '#d64545', label: 'Gorro' },
  worker2CapCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Gorro · corregido' },
  worker2ShirtProblem: { shape: 'rect', color: '#d64545', label: 'Camiseta' },
  worker2ShirtCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Camiseta · corregido' },
  worker3: { shape: 'rounded', color: '#9aa3b5', label: 'Trabajador 3' },
  worker3Hands: { shape: 'rect', color: '#c9b48f', label: 'Manos · trabajador 3' },
  worker3Earrings1Problem: { shape: 'rect', color: '#d64545', label: 'Pendientes' },
  worker3Earrings1Corrected: { shape: 'rect', color: '#2f9e5b', label: 'Pendientes · corregido' },
  worker3Earrings2Problem: { shape: 'rect', color: '#d64545', label: 'Pendientes' },
  worker3Earrings2Corrected: { shape: 'rect', color: '#2f9e5b', label: 'Pendientes · corregido' },
  worker3BraceletProblem: { shape: 'rect', color: '#d64545', label: 'Pulsera' },
  worker3BraceletCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Pulsera · corregido' },
  worker3CapProblem: { shape: 'rect', color: '#d64545', label: 'Gorro' },
  worker3CapCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Gorro · corregido' },
  worker3NailsProblem: { shape: 'rect', color: '#d64545', label: 'Uñas largas' },
  worker3NailsCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Uñas cortas' },
  worker4: { shape: 'rounded', color: '#9aa3b5', label: 'Trabajador 4' },
  worker4Hands: { shape: 'rect', color: '#c9b48f', label: 'Manos · trabajador 4' },
  worker4Armpits1Problem: { shape: 'rect', color: '#d64545', label: 'Axilas' },
  worker4Armpits1Corrected: { shape: 'rect', color: '#2f9e5b', label: 'Axilas · corregido' },
  worker4Armpits2Problem: { shape: 'rect', color: '#d64545', label: 'Axilas' },
  worker4Armpits2Corrected: { shape: 'rect', color: '#2f9e5b', label: 'Axilas · corregido' },
  worker4Hair1Problem: { shape: 'rect', color: '#d64545', label: 'Pelo' },
  worker4Hair1Corrected: { shape: 'rect', color: '#2f9e5b', label: 'Pelo · corregido' },
  worker4Hair2Problem: { shape: 'rect', color: '#d64545', label: 'Pelo' },
  worker4Hair2Corrected: { shape: 'rect', color: '#2f9e5b', label: 'Pelo · corregido' },
  worker4ShoesProblem: { shape: 'rect', color: '#d64545', label: 'Zapatos' },
  worker4ShoesCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Zapatos · corregido' },
  worker4NailsProblem: { shape: 'rect', color: '#d64545', label: 'Esmalte' },
  worker4NailsCorrected: { shape: 'rect', color: '#2f9e5b', label: 'Sin esmalte' },
  // Design system icons
  next: { shape: 'circle', color: '#c2410c', label: '>' },
  statement: { shape: 'circle', color: '#ffffff', label: 'Enunciado' },
  close: { shape: 'circle', color: '#c2410c', label: 'X' },
  correct: { shape: 'circle', color: '#2f9e5b', label: 'OK' },
  incorrect: { shape: 'circle', color: '#d64545', label: 'NO' },
}

const { default: sharp } = await import('sharp')

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > maxChars) {
      lines.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) lines.push(line)
  return lines
}

function textLines(lines: string[], x: number, y: number, size: number, color: string, anchor = 'middle'): string {
  return lines
    .map(
      (line, i) =>
        `<text x="${x}" y="${y + i * size * 1.25}" font-family="Helvetica, Arial, sans-serif" font-size="${size}" fill="${color}" text-anchor="${anchor}">${escapeXml(line)}</text>`,
    )
    .join('')
}

async function drawPng(path: string, width: number, height: number, body: string): Promise<boolean> {
  const file = join(publicDir, path)
  if (existsSync(file) && !force) return false
  mkdirSync(dirname(file), { recursive: true })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`
  await sharp(Buffer.from(svg)).png().toFile(file)
  return true
}

let drawn = 0

// Activity 4: the kitchen, each detail drawn inside the box of its point.
{
  const { path, width, height } = assets.kitchenScene
  const details = kitchenDetectives.rules
    .map(({ spot }) => {
      const label = wrap(spot.label, Math.max(12, Math.floor(spot.width / 13)))
      return `<rect x="${spot.x}" y="${spot.y}" width="${spot.width}" height="${spot.height}" rx="12" fill="#ffffff" stroke="#14262e" stroke-width="4" stroke-dasharray="14 10"/>${textLines(label, spot.x + spot.width / 2, spot.y + 34, 22, '#14262e')}`
    })
    .join('')
  const body = `<rect width="${width}" height="${height}" fill="#dfe6e9"/>${textLines(['Cocina profesional · placeholder'], width / 2, height - 30, 30, '#5b6b73')}${details}`
  if (await drawPng(path, width, height, body)) drawn += 1
}

// Activity 3: a frame per camera (description, REC, time), its thumbnail and a 6-second video.
const frameDir = join(tmpdir(), 'slxd-camera-frames')
mkdirSync(frameDir, { recursive: true })
let ffmpegMissing = false
for (const [index, item] of securityCameras.videos.entries()) {
  const n = index + 1
  const clip = videos[`camera${n}` as keyof typeof videos]
  const thumbnail = assets[`cameraThumbnail${n}` as AssetId]
  const { width, height } = clip
  const frame = `<rect width="${width}" height="${height}" fill="#1d2529"/><circle cx="60" cy="60" r="14" fill="#e03131"/>${textLines([`REC · CÁMARA ${n}`], 90, 72, 34, '#ffffff', 'start')}${textLines([`26/10/2026  09:0${n}:00`], width - 40, height - 40, 30, '#c9d1d5', 'end')}${textLines(wrap(item.description, 52), width / 2, height / 2 - 60, 40, '#ffffff')}`
  const framePath = join(frameDir, `camera-${n}.png`)
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${frame}</svg>`))
    .png()
    .toFile(framePath)

  const thumbnailFile = join(publicDir, thumbnail.path)
  if (!existsSync(thumbnailFile) || force) {
    mkdirSync(dirname(thumbnailFile), { recursive: true })
    await sharp(framePath).resize(thumbnail.width, thumbnail.height).png().toFile(thumbnailFile)
    drawn += 1
  }

  const videoFile = join(publicDir, clip.path)
  if ((existsSync(videoFile) && !force) || ffmpegMissing) continue
  try {
    execFileSync('ffmpeg', [
      '-loglevel', 'error', '-y', '-loop', '1', '-i', framePath, '-t', '6', '-r', '25',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', videoFile,
    ])
    drawn += 1
  } catch {
    ffmpegMissing = true
    console.warn('ffmpeg not found: the camera videos were not created.')
  }
}
rmSync(frameDir, { recursive: true, force: true })

// Activity 9: a hand outline per layer, on a transparent background, so the top
// hand is seen moving over the one underneath.
function hand(fill: string): string {
  const part = (x: number, y: number, w: number, h: number, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" ${extra}/>`
  return `<g fill="${fill}" stroke="#6b4428" stroke-width="5">${part(-150, -150, 34, 120, 'transform="rotate(-35 -75 -60)"')}${part(-72, -300, 34, 160)}${part(-36, -322, 34, 180)}${part(2, -305, 34, 165)}${part(38, -270, 34, 130)}<rect x="-80" y="-180" width="160" height="200" rx="50"/></g>`
}
for (const [pose, { label, top }] of Object.entries(handPoses)) {
  for (const layer of ['Base', 'Top'] as const) {
    const { path, width, height } = assets[`hands${pose}${layer}` as AssetId]
    const drawing =
      layer === 'Base'
        ? `<g transform="translate(${width / 2} ${height})">${hand('#e3b896')}</g>`
        : `<g transform="translate(${width / 2} ${height})"><g transform="${top}">${hand('#d49a73')}</g></g>`
    const caption = textLines([`${label} · mano de ${layer === 'Base' ? 'abajo' : 'arriba'}`], layer === 'Base' ? 20 : width - 20, 40, 24, '#5b6b73', layer === 'Base' ? 'start' : 'end')
    if (await drawPng(path, width, height, drawing + caption)) drawn += 1
  }
}

const created = await generatePlaceholders({
  publicDir,
  assets: { ...assets, ...icons },
  placeholders,
  force,
})
console.log(`${created + drawn} placeholder(s) created`)
