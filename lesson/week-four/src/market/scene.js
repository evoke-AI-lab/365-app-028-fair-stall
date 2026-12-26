import { box, line, shape, dot, text, rand } from '../shared/art.js'
import { tx } from '../shared/ui.js'
import { EVENT, CLOSE } from './model.js'
import sky from '../../art/court.webp'
import kiosk from '../../art/kiosk.webp'
import toys from '../../art/charms.webp'
import crowd from '../../art/crowd.webp'
const navy = '#201632',
  cream = '#fff5ce'
const label = (c, v, x, y, size, fill = cream, max = 300) => text(c, v, x, y, size, fill, 790, 'center', max)
function loadArt(url) {
  const image = new Image()
  image.src = url
  return image
}
const backdrop = loadArt(sky),
  stall = loadArt(kiosk),
  souvenirs = loadArt(toys),
  cast = loadArt(crowd)
const available = (a) => a.complete && a.naturalWidth > 0
export const worldReady = Promise.all(
  [backdrop, stall, souvenirs, cast].map((a) => a.decode().catch(() => null)),
)
const charmParts = [
  [73, 0, 694, 851],
  [790, 115, 984, 730],
]
const faces = [
  [54, 0, 338, 510],
  [416, 0, 304, 510],
  [768, 0, 353, 510],
  [1176, 0, 329, 510],
  [46, 511, 326, 513],
  [414, 511, 309, 513],
  [735, 511, 399, 513],
  [1151, 511, 346, 513],
]
function oval(c, x, y, w, h, fill) {
  c.beginPath()
  c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
  c.fillStyle = fill
  c.fill()
}
function glow(c, x, y, r, col = '#ffb253') {
  const g = c.createRadialGradient(x, y, r * 0.06, x, y, r)
  g.addColorStop(0, col + '8e')
  g.addColorStop(0.4, col + '36')
  g.addColorStop(1, col + '00')
  dot(c, x, y, r, g)
}
export function toy(c, k, x, y, size) {
  if (!available(souvenirs)) return
  const [sx, sy, sw, sh] = charmParts[k],
    h = k ? size * 0.79 : size * 1.02,
    w = (h * sw) / sh
  c.drawImage(souvenirs, sx, sy, sw, sh, x - w / 2, y - h / 2 - (k ? 0 : h * 0.04), w, h)
}
// Each piece is a complete drawn figure. Project the moving tokens onto the floor
// from the queue order. The hand-painted art itself is never stretched or morphed.
function figure(c, index, x, foot, h, seller = false) {
  if (!available(cast)) return
  const [sx, sy, sw, sh] = faces[index]
  const w = (h * sw) / sh
  c.save()
  if (seller) {
    c.beginPath()
    c.rect(x - w / 2, foot - h - 1, w, Math.floor(h * 0.686))
    c.clip()
  }
  c.drawImage(cast, sx, sy, sw, sh, x - w / 2, foot - h, w, h)
  c.restore()
}
function customer(c, x, y, style, id, t, moving, kind, lost, retreat = false) {
  const h = 100 + (y - 460) * 0.185,
    step = t * 7 + id * 1.3
  const lift = moving ? Math.abs(Math.sin(step)) * 5 : 0
  oval(c, x, y, h * 0.38, h * 0.081, '#1c0e3360')
  oval(c, x, y, h * 0.22, h * 0.042, '#170c3244')
  figure(c, 3 + (style % 5), x, y - lift, h)
  if (lost) {
    box(c, x + 12, y - h - 6, 30, 30, 15, '#742a32', cream, 1.5)
    label(c, '×', x + 27, y - h + 10, 26)
  } else if (kind !== undefined && kind >= 0 && retreat) {
    oval(c, x + 20, y - h * 0.31, 21, 9, '#492c2b34')
    toy(c, kind, x + 22, y - h * 0.4 - lift, 45)
  }
}
function market(c, t, wet) {
  if (available(backdrop)) c.drawImage(backdrop, 37, 0, 1462, 1024, 0, 0, 1000, 700)
  if (wet) box(c, 0, 0, 1000, 700, 0, '#182b5e58')
  for (let j = 0; j < 15; j++) {
    const x = 86 + j * 59,
      y = 28 - Math.abs(x - 500) * 0.058
    glow(c, x, y, 19 + 4 * Math.sin(t * 2 + j))
  }
  if (!wet)
    for (let i = 0; i < 24; i++) {
      const x = (i * 53.7 + Math.sin(t * 0.63 + i * 4) * 5) % 1000,
        y = (i * 37.1 + Math.cos(t * 0.86 + i * 1.1) * 7 + 20) % 642
      dot(c, x, y, 0.8 + (i % 4) * 0.46, '#ffde9d88')
    }
}
function wood(c, x, y, w, h, light, dark) {
  const shade = c.createLinearGradient(x, y, x, y + h)
  shade.addColorStop(0, light)
  shade.addColorStop(1, dark)
  box(c, x, y, w, h, 6, shade, '#71362e', 1.3)
}
function rack(c, j, quantity, prime, price) {
  const x = j ? 585 : 415
  const y = prime ? 321 : 309
  oval(c, x, y, 78, 12, '#53172488')
  wood(c, x - 67, y - 38, 134, 47, '#e79046', '#8c4323')
  for (let n = 0; n < Math.min(quantity, 6); n++) {
    const bx = x + ((n % 3) - 1) * 41
    const by = y - 22 - Math.floor(n / 3) * 32
    toy(c, j, bx, by, 49)
  }
  wood(c, x - 72, y - 5, 144, 20, '#ffd481', '#d17339')
  for (const sign of [-1, 1]) dot(c, x + sign * 63, y + 5, 2.6, '#9e542a')
  if (!quantity) label(c, tx("k37a1d87cb68e"), x, y - 19, 19)
  const ticket = prime ? '#fff2bd' : '#4c1c2d'
  box(c, x - 67, 352, 134, 51, 12, ticket, prime ? '#ffbd4a' : '#fbd88c', prime ? 4 : 2)
  toy(c, j, x - 40, 378, 37)
  label(c, '$' + price, x + 16, 379, 31, prime ? '#5c1c19' : cream, 80)
}
function rainCover(c) {
  const g = c.createLinearGradient(0, 407, 0, 455)
  g.addColorStop(0, '#62ddd6ee')
  g.addColorStop(1, '#105967d4')
  shape(
    c,
    [
      [139, 417],
      [861, 417],
      [913, 457],
      [87, 457],
    ],
    g,
    '#c8eff2',
    2,
  )
  for (let j = 0; j < 9; j++)
    line(
      c,
      [
        [139 + j * 90, 419],
        [87 + j * 103.25, 457],
      ],
      '#e7ffff6d',
      2,
    )
  for (const x of [93, 907]) {
    line(
      c,
      [
        [x, 454],
        [x, 622],
      ],
      '#24495a',
      7,
    )
    line(
      c,
      [
        [x, 454],
        [x, 622],
      ],
      '#bdffed',
      3,
    )
    oval(c, x, 622, 11, 5, '#192337')
  }
  box(c, 380, 423, 240, 31, 12, '#113c47')
  label(c, tx("k04db54f55a42"), 500, 439, 19)
}
function front(c, f, p, t, preview) {
  const shadow = c.createRadialGradient(500, 439, 14, 500, 439, 430)
  shadow.addColorStop(0, '#0e1029b5')
  shadow.addColorStop(1, '#170b3400')
  oval(c, 500, 452, 441, 40, shadow)
  if (available(stall)) c.drawImage(stall, 83, 56, 834, 417)
  // The blank plaque stays bilingual and all price tags track current decisions.
  c.save()
  c.shadowColor = '#8b210e'
  c.shadowBlur = 3
  c.shadowOffsetY = 2
  label(c, tx("kfdd80cd1a146"), 500, 114, 37, '#ffe598', 278)
  c.restore()
  for (let j = 0; j < 10; j++)
    glow(c, 262 + j * 53.1, 190 + 3 * Math.sin(j * 2), 15 + Math.sin(t * 2 + j) * 3)
  const worker = preview ? p.worker : f.worker
  const shelf = preview ? p.stock.map((v, i) => Math.min(i === p.front ? 6 : 3, v)) : f.shelf
  const price = preview ? p.price : f.price
  // Fixed cashier and packer, plus the assistant in the selected position.
  const helper = worker === 'pay' ? 230 : worker === 'pack' ? 765 : 500
  for (const [j, x, h] of [
    [0, worker === 'pay' ? 314 : 276, 181],
    [1, worker === 'pack' ? 681 : 720, 177],
    [2, helper, 157],
  ]) {
    const bob = 1.4 * Math.sin(t * 3 + j * 1.52)
    figure(c, j, x, 306 + h * 0.314 + bob, h, true)
  }
  rack(c, 0, shelf[0], p.front === 0, price[0])
  rack(c, 1, shelf[1], p.front === 1, price[1])
  // Tender and parcel count are not inferred from the number of drawn customers.
  const cash = preview ? 0 : f.revenue
  box(c, 220, 281, 100, 46, 7, '#302237', '#e9b574', 3)
  box(c, 228, 287, 84, 24, 4, '#d8f0c4')
  label(c, '$' + cash, 270, 300, 18, navy, 78)
  for (let j = 0; j < 4; j++) box(c, 230 + j * 20, 315, 16, 7, 3, j === 3 ? '#b4896a' : '#ffdfaf')
  for (let j = 0; j < 3; j++) {
    const x = 683 + 31 * j,
      y = 321 - (j % 2) * 11
    wood(c, x, y - 35, 37, 38, '#ffda97', '#e38b41')
    box(c, x + 14, y - 35, 7, 37, 0, '#c73426')
    box(c, x, y - 20, 36, 5, 0, '#ae241c')
  }
  for (const [x, title, count] of [
    [274, tx("k7146011e54c5"), f.till.length],
    [722, tx("k831ba962d65e"), f.pending],
  ]) {
    box(c, x - 64, 359, 128, 55, 10, '#451728dc', '#f4ad51', 2)
    label(c, preview ? title : title + ' ' + count, x, 388, 26, cream, 111)
  }
  if (!f.underCover) {
    const key = p.front
    label(
      c,
      tx("k21828155b67d") + ' · ' + (key ? tx("k6cf06a6b2616") : tx("k85543218c474")),
      500,
      428,
      20,
      '#ffedb2',
      186,
    )
  } else rainCover(c)
}
function positions(game, frame, preview = false) {
  const points = new Map(),
    lookup = (id) => game.tape[id - 1]
  if (preview) {
    for (let k = 0; k < 5; k++) {
      points.set(k + 1, {
        x: 143 + 178 * k,
        y: 566 + [5, 25, -4, 20, 12][k],
        style: [1, 0, 3, 2, 4][k],
      })
    }
    return points
  }
  frame.till.forEach((id, j) =>
    points.set(id, {
      x: 276 - (j % 5) * 52 + Math.floor(j / 5) * 20,
      y: 517 + (j % 5) * 19 + Math.floor(j / 5) * 64,
      style: lookup(id).style,
    }),
  )
  frame.pack.forEach((id, j) =>
    points.set(id, { x: 641 - j * 47, y: 552 + (j % 2) * 32, style: lookup(id).style }),
  )
  frame.busy.forEach(({ id, kind }, j) =>
    points.set(id, { x: 718 + j * 61, y: 524 + j * 25, style: lookup(id).style, kind }),
  )
  for (let n = frame.tick; n < frame.tick + 6; n++)
    for (const a of game.tape.filter((a) => a.at === n)) {
      if (n === frame.tick) continue
      points.set(a.id, {
        x: 229 + (n - frame.tick) * 92 + (a.id % 3) * 18,
        y: 652 + Math.cos(a.id) * 21,
        style: a.style,
      })
    }
  for (const u of game.receipts) {
    if (u.out > frame.tick) continue
    const start = u.reason === 'paid' ? u.ready : u.out
    if (start > frame.tick || frame.tick - start > 4) continue
    const d = frame.tick - start,
      k = u.reason === 'paid'
    points.set(u.id, {
      x: k ? 770 + d * 69 : 140 - d * 65,
      y: k ? 522 + 17 * d : 617 - 7 * d,
      kind: k ? u.kind : -1,
      style: u.style,
      lost: !k,
      retreat: k,
    })
  }
  return points
}
export function drawWorld(c, w, h, game, tick, p, stageTime = 0, preview = false, interactive = false) {
  const current = Math.max(0, Math.min(game.frames.length - 1, tick)),
    frame = game.frames[Math.floor(current)],
    next = game.frames[Math.min(game.frames.length - 1, frame.tick + 1)]
  const d = current - Math.floor(current),
    t = stageTime / 1000
  c.save()
  c.scale(w / 1000, h / 700)
  box(c, 0, 0, 1000, 700, 0, navy)
  c.clip()
  const active = frame.tick >= EVENT,
    wet = p.scene === 1 && active
  market(c, t, wet)
  front(c, frame, p, t, preview)
  if (active && p.scene === 0) {
    c.save()
    c.translate(925, 255)
    c.rotate(0.12)
    box(c, -48, -30, 96, 62, 10, '#ffcf54', cream, 3)
    label(c, '−50%', 0, 1, 28, '#762221')
    c.restore()
  }
  if (wet) {
    const random = rand(185)
    for (let j = 0; j < 130; j++) {
      const x = random() * 1050 - 30 - Math.sin(t) * 10,
        y = (random() * 700 + t * 360) % 700
      if (y < 420 && x > 130 && x < 870) continue
      if (frame.underCover && x > 90 && x < 912 && y < 610) continue
      line(
        c,
        [
          [x, y],
          [x - 5, y + 18],
        ],
        '#bfe7ff88',
        2,
      )
    }
  }
  const coords = positions(game, frame, preview),
    later = positions(game, next, preview)
  const people = []
  for (const [id, here] of coords) {
    const a = later.get(id) ?? here,
      x = here.x + (a.x - here.x) * d,
      y = here.y + (a.y - here.y) * d
    people.push({ id, x, y, here })
  }
  people.sort((a, b) => a.y - b.y)
  for (const { id, x, y, here } of people) {
    const nextPoint = later.get(id)
    const moving = !!nextPoint && (nextPoint.x !== here.x || nextPoint.y !== here.y)
    customer(c, x, y, here.style, id, t, moving, here.kind, here.lost, here.retreat)
  }
  for (let i = 0; i < 4; i++) {
    const e = game.frames[frame.tick - i]?.events?.find((u) => u.amount)
    if (!e || preview) continue
    c.save()
    c.globalAlpha = Math.max(0.1, 1 - (i + d) * 0.2)
    const x = 257 - (i + d) * 15,
      y = 261 - 17 * (i + d)
    box(c, x - 37, y - 16, 77, 34, 17, '#14635b')
    label(c, '+$' + e.amount, x, y, 19, '#edffb8')
    c.restore()
  }
  if (preview) {
    box(c, 172, 612, 656, 57, 30, '#26142ae6', '#ffd8a769', 2)
    label(
      c,
      interactive
        ? tx("kb425776cc175")
        : tx("k940b086bee2f"),
      500,
      641,
      24,
      '#fff1c1',
      625,
    )
  } else if (frame.tick >= CLOSE) {
    box(c, 275, 585, 450, 61, 30, '#1b213fe6')
    label(
      c,
      frame.pending ? tx("k07c250a33c08") : tx("kcf8b33725be9"),
      500,
      616,
      25,
    )
  }
  c.restore()
}
import { scales } from './axes.js'
export { scales }
export function spark(c, w, h, game, to, scale = scales([game], to)) {
  const { frames } = game
  const left = 31,
    right = w - 14,
    bottom = h - 27
  const point = (t, n) => [left + (t * (right - left)) / scale.end, bottom - ((bottom - 16) * n) / scale.top]
  box(c, 0, 0, w, h, 13, '#fff5de')
  for (let j = 0; j <= 3; j++) {
    const n = (j * scale.top) / 3,
      y = point(0, n)[1]
    line(
      c,
      [
        [left, y],
        [right, y],
      ],
      j === 0 ? '#8e60486a' : '#70554230',
      1.3,
    )
    text(c, String(n), left - 9, y, 13, '#714538', 680, 'right')
  }
  text(c, '18:00', left, h - 11, 12, navy, 680)
  for (const [tick, col] of [
    [EVENT, '#994231'],
    [CLOSE, navy],
  ]) {
    const x = point(tick, 0)[0]
    line(
      c,
      [
        [x, 10],
        [x, bottom + 2],
      ],
      col,
      1.5,
      [4, 4],
    )
    const title = tick === EVENT ? tx("k706ce9679804") : tx("k618027275ecd")
    text(c, title, Math.min(right - 35, x), h - 11, 12, col, 690, 'center')
  }
  for (const [get, col] of [
    [(f) => f.till.length, '#c3523a'],
    [(f) => f.pending, '#106e6f'],
  ]) {
    const a = frames.slice(0, to + 1).map((f) => point(f.tick, get(f)))
    line(c, a, col, 2.8)
    dot(c, ...a.at(-1), 4.5, col, 'white', 1)
  }
}
