// Builds the two layers of a washing gesture from two separate hand images on white.
// node compose.cjs <left.png> <right.png> <dx> <dy> <outBase.png> <outTop.png> <preview.png>
// dx, dy: where the right hand goes over the left one (game pixels at 2x); the pair is then centred.
const sharp = require(process.cwd() + '/node_modules/sharp')
const [left, right, DX, DY, outBase, outTop, preview] = process.argv.slice(2)
const W = 1480, H = 880, P = 400, EXT = 240 // P: room on each side; EXT: forearm below the top layer
const WW = W + 2 * P, HH = H + EXT

async function cutout(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const w = info.width, h = info.height
  const white = (i) => data[i * 3] > 238 && data[i * 3 + 1] > 238 && data[i * 3 + 2] > 238
  const bg = new Uint8Array(w * h), q = []
  for (let x = 0; x < w; x++) q.push(x, (h - 1) * w + x)
  for (let y = 0; y < h; y++) q.push(y * w, y * w + w - 1)
  while (q.length) { const i = q.pop(); if (bg[i] || !white(i)) continue; bg[i] = 1; const x = i % w, y = (i / w) | 0
    if (x > 0) q.push(i - 1); if (x < w - 1) q.push(i + 1); if (y > 0) q.push(i - w); if (y < h - 1) q.push(i + w) }
  const out = Buffer.alloc(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    out[i * 4] = data[i * 3]; out[i * 4 + 1] = data[i * 3 + 1]; out[i * 4 + 2] = data[i * 3 + 2]
    let a = bg[i] ? 0 : 255
    if (!bg[i]) { const x = i % w, y = (i / w) | 0
      const nb = (x > 0 && bg[i - 1]) || (x < w - 1 && bg[i + 1]) || (y > 0 && bg[i - w]) || (y < h - 1 && bg[i + w])
      if (nb) { const m = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]); a = Math.max(0, Math.min(255, Math.round((255 - m) / 40 * 255))) } }
    out[i * 4 + 3] = a
  }
  // scale to the game height and centre it in a wide, tall canvas
  const s = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).resize({ height: H }).raw().toBuffer({ resolveWithObject: true })
  const sw = s.info.width, ox = Math.round((WW - sw) / 2)
  const buf = Buffer.alloc(WW * HH * 4)
  for (let y = 0; y < H; y++) s.data.copy(buf, (y * WW + ox) * 4, y * sw * 4, (y + 1) * sw * 4)
  extendForearm(buf, ox, ox + sw - 1)
  return buf
}

const A = (buf, x, y) => buf[(y * WW + x) * 4 + 3]

// The forearm leaves the picture through an edge (left, right or bottom): carry it on
// past that edge along its own direction, so it is never seen cut when the hands move.
function extendForearm(buf, x0, x1) {
  // its direction: the middle of the arm on two rows near the bottom
  const mid = (y) => { let a = -1, b = -1; for (let x = x0; x <= x1; x++) if (A(buf, x, y) > 128) { if (a < 0) a = x; b = x } return a < 0 ? null : [a, b] }
  const r1 = mid(H - 1), r0 = mid(H - 160)
  if (!r1 || !r0) return
  // the side of the arm that does not touch an edge gives the slope
  const useLeft = r1[0] > x0 + 2 && r0[0] > x0 + 2
  const slope = useLeft ? (r1[0] - r0[0]) / 159 : (r1[1] - r0[1]) / 159 // x per row, going down
  // every transparent pixel beyond the source's edges or bottom takes the colour found by
  // walking back up the arm, until it meets the source
  for (let y = 0; y < HH; y++) for (let x = 0; x < WW; x++) {
    if (x >= x0 && x <= x1 && y < H) continue
    let sx = x, sy = y, found = -1
    for (let k = 0; k < 2000; k++) {
      sy -= 1; sx -= slope
      const ix = Math.round(sx)
      if (sy < 0) break
      if (ix >= x0 && ix <= x1 && sy < H) { found = (sy * WW + ix) * 4; break }
    }
    if (found >= 0 && buf[found + 3] > 0 && touchesEdge(buf, Math.round(sx), sy, x0, x1)) buf.copy(buf, (y * WW + x) * 4, found, found + 4)
  }
}
// only the arm that reaches an edge of the source is carried on
function touchesEdge(buf, x, y, x0, x1) { return y >= H - 3 || x <= x0 + 2 || x >= x1 - 2 }

;(async () => {
  const base = await cutout(left)
  const top = await cutout(right)
  // centre the hands (the upper part, without the forearms) horizontally in the visible window
  const span = (buf, off) => { let a = WW, b = -1; for (let y = 0; y < H * 0.6; y++) for (let x = 0; x < WW; x++) { const X = x - off; if (X < 0 || X >= WW) continue; if (A(buf, X, y) > 128) { a = Math.min(a, x); b = Math.max(b, x) } } return [a, b] }
  const dx = Number(DX), dy = Number(DY)
  const [a1, b1] = span(base, 0), [a2, b2] = span(top, dx)
  const shift = Math.round(P + W / 2 - (Math.min(a1, a2) + Math.max(b1, b2)) / 2)
  console.log('centre shift', shift, 'base', a1, b1, 'top', a2, b2, 'P', P, 'WW', WW)
  const raw = (buf) => sharp(buf, { raw: { width: WW, height: HH, channels: 4 } })
  // the visible window starts at P - shift
  await raw(base).extract({ left: P - shift, top: 0, width: W, height: H }).png().toFile(outBase)
  const topPlaced = await sharp({ create: { width: WW + 2 * P, height: HH + 400, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: await raw(top).png().toBuffer(), left: P + dx, top: 200 + dy }]).png().toBuffer()
  await sharp(topPlaced).extract({ left: 2 * P - shift, top: 200, width: W, height: HH }).png().toFile(outTop)
  await sharp({ create: { width: W, height: H, channels: 4, background: '#5b7a8a' } })
    .composite([{ input: outBase }, { input: await sharp(outTop).extract({ left: 0, top: 0, width: W, height: H }).toBuffer() }])
    .png().toFile(preview)
})()
