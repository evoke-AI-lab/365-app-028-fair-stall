import { title, day } from './ui.js'
export const font =
  '"PingFang HK","PingFang TC","Heiti TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif'
export const mono = 'ui-monospace, "SFMono-Regular", Consolas, monospace'
export function surface(w, h) {
  const el = document.createElement('canvas')
  el.width = Math.round(w)
  el.height = Math.round(h)
  return el
}
export function fit(
  canvas,
  w = canvas.clientWidth,
  h = canvas.clientHeight,
  dpr = Math.min(2.5, window.devicePixelRatio || 1),
) {
  const c = canvas.getContext('2d')
  if (!w || !h) return c
  const rw = Math.min(4096, Math.round(w * dpr)),
    rh = Math.min(4096, Math.round(h * dpr))
  if (canvas.width !== rw || canvas.height !== rh) {
    canvas.width = rw
    canvas.height = rh
  }
  c.setTransform(rw / w, 0, 0, rh / h, 0, 0)
  c.clearRect(0, 0, w, h)
  return c
}
export function line(c, pts, col, width = 1, dash = []) {
  if (pts.length < 2) return
  c.beginPath()
  c.moveTo(...pts[0])
  for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i])
  c.lineWidth = width
  c.strokeStyle = col
  c.lineJoin = 'round'
  c.lineCap = 'round'
  if (dash.length) c.setLineDash(dash)
  c.stroke()
  if (dash.length) c.setLineDash([])
}
export function shape(c, pts, fill, edge = '', width = 1) {
  c.beginPath()
  for (let i = 0; i < pts.length; i++) c[i ? 'lineTo' : 'moveTo'](pts[i][0], pts[i][1])
  c.closePath()
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = width
    c.stroke()
  }
}
export function box(c, x, y, w, h, r, fill, edge = '', weight = 1) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = weight
    c.stroke()
  }
}
export function dot(c, x, y, r, fill, edge = '', width = 1) {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = width
    c.stroke()
  }
}
export function text(c, str, x, y, size, color, weight = 600, align = 'left', max = 8000, face = font) {
  c.font = weight + ' ' + size + 'px ' + face
  c.fillStyle = color
  c.textBaseline = 'middle'
  c.textAlign = align
  c.fillText(String(str), x, y, max)
}
export function label(c, str, x, y, bg, fg = '#fff', size = 13, anchor = 'center', padding = 10) {
  c.save()
  c.font = '700 ' + size + 'px ' + font
  const h = size + 13,
    w = c.measureText(str).width + padding * 2
  const left = anchor === 'left' ? x : anchor === 'right' ? x - w : x - w / 2
  box(c, left, y - h / 2, w, h, h / 2, bg)
  text(c, str, left + w / 2, y, size, fg, 700, 'center')
  c.restore()
  return w
}
export const lerp = (a, b, t) => a + (b - a) * t
export function rand(seed = 25) {
  let n = seed >>> 0
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
}
export function lines(c, s, width, size, weight = 500) {
  c.font = weight + ' ' + size + 'px ' + font
  const rows = []
  for (const para of String(s).split('\n')) {
    let row = ''
    for (const part of para.match(/[A-Za-z0-9.°/+_-]+|\s|[^]/gu) || []) {
      if (row && c.measureText(row + part).width > width) {
        rows.push(row.trim())
        row = ''
      }
      if (c.measureText(part).width > width) {
        for (const ch of part) {
          if (c.measureText(row + ch).width > width) {
            rows.push(row)
            row = ''
          }
          row += ch
        }
      } else row += part
    }
    rows.push(row.trim())
  }
  return rows
}
export function picture(c, img, x, y, w, h, r = 16, cover = false, bg = '#e7ecea') {
  c.save()
  box(c, x, y, w, h, r, bg)
  c.clip()
  const a = img.naturalWidth || img.width,
    b = img.naturalHeight || img.height
  const z = (cover ? Math.max : Math.min)(w / a, h / b)
  c.drawImage(img, x + (w - a * z) / 2, y + (h - b * z) / 2, a * z, b * z)
  c.restore()
}
// Student-facing evidence on one sheet. Preserve the geometry of screenshots and maps.
export function poster({
  heading,
  tag = '',
  color = '#08665e',
  ink = '#142f39',
  back = '#f6f4ee',
  art,
  height = 605,
  rows = [],
  notes = [],
  credit = '',
  wide = false,
}) {
  const W = wide ? 1720 : 1300,
    pad = 62,
    body = W - 2 * pad
  const scratch = surface(2, 2).getContext('2d')
  const content = rows
    .filter(Boolean)
    .map(([name, answer]) => [
      lines(scratch, name, body * 0.255, 25, 720),
      lines(scratch, answer, body * 0.7, 26, 530),
    ])
  const rh = content.map(([k, v]) => Math.max(k.length, v.length) * 38 + 28)
  const more = notes.filter(Boolean).flatMap((t) => lines(scratch, t, body - 36, 23, 510))
  const refs = credit ? lines(scratch, credit, body, 19, 550) : []
  const H = Math.round(
    222 +
      (art ? height + 30 : 0) +
      rh.reduce((a, b) => a + b, 0) +
      (more.length ? more.length * 35 + 35 : 0) +
      refs.length * 30 +
      80,
  )
  const can = surface(W, H),
    c = can.getContext('2d')
  c.fillStyle = back
  c.fillRect(0, 0, W, H)
  box(c, pad, 52, 24, 24, 6, color)
  text(c, 'DD365   /   ' + day, pad + 40, 65, 25, ink, 760, 'left', 400, mono)
  text(c, title(), W - pad, 65, 27, color, 730, 'right')
  text(c, heading, pad, 129, 48, ink, 770, 'left', body)
  text(c, tag, pad, 183, 24, color, 630, 'left', body)
  let y = 217
  if (art) {
    c.save()
    box(c, pad, y, body, height, 22, '#fff')
    c.clip()
    c.translate(pad, y)
    if (typeof art === 'function') art(c, body, height)
    else picture(c, art, 0, 0, body, height, 0)
    c.restore()
    y += height + 30
  }
  content.forEach(([name, answer], i) => {
    line(
      c,
      [
        [pad, y],
        [W - pad, y],
      ],
      '#193f452a',
      1.6,
    )
    name.forEach((s, j) => text(c, s, pad, y + 32 + j * 38, 25, color, 720, 'left', body * 0.26))
    answer.forEach((s, j) =>
      text(c, s, pad + body * 0.29, y + 32 + j * 38, 26, ink, 530, 'left', body * 0.71),
    )
    y += rh[i]
  })
  if (more.length) {
    y += 10
    box(c, pad, y, body, more.length * 35 + 24, 10, '#ffffffbd')
    more.forEach((s, i) => text(c, s, pad + 18, y + 30 + i * 35, 23, ink, 510, 'left', body - 36))
    y += more.length * 35 + 25
  }
  refs.forEach((s, i) => text(c, s, pad, y + 38 + i * 30, 19, '#455b60', 550, 'left', body))
  return can
}
export function coords(ev, el) {
  const r = el.getBoundingClientRect()
  return [ev.clientX - r.left, ev.clientY - r.top]
}
export function loadImage(src) {
  const img = new Image()
  return new Promise((yes, no) => {
    img.onload = () => yes(img)
    img.onerror = no
    img.src = src
  })
}
