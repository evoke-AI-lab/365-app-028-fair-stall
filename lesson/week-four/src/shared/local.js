import { tx, esc, btn, modal, toast, download } from './ui.js'
import { loadImage, surface } from './art.js'
export const photoInput = '<input type="file" hidden accept="image/png,image/jpeg,image/webp" id="photoFile">'
export async function photo(file) {
  if (!file || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 16 * 1024 * 1024)
    throw Error('type')
  const url = URL.createObjectURL(file)
  try {
    const image = await loadImage(url)
    if (!image.width || !image.height || image.width * image.height > 62000000) throw Error('resolution')
    const ratio = Math.min(1, 1800 / Math.max(image.width, image.height))
    const out = surface(Math.max(1, image.width * ratio), Math.max(1, image.height * ratio))
    const c = out.getContext('2d')
    c.fillStyle = 'white'
    c.fillRect(0, 0, out.width, out.height)
    c.drawImage(image, 0, 0, out.width, out.height)
    return out
  } finally {
    URL.revokeObjectURL(url)
  }
}
export function invalidPhoto() {
  toast(tx("kf0bcefc0174a"))
}
export function asText(name, body) {
  download(new Blob(['\uFEFF' + body], { type: 'text/plain;charset=utf-8' }), name + '.txt')
}
export async function copy(body) {
  try {
    await navigator.clipboard.writeText(body)
    toast(tx("k5fd23ae3cbb7"))
  } catch {
    modal(
      tx("kd6a93761428f"),
      `<textarea id="copyHere" readonly rows="8">${esc(body)}</textarea><p class="note">${tx("k46b85989763b")}</p>`,
    )
    document.querySelector('#copyHere').select()
  }
}
export function confirm(name, body, key, label) {
  modal(
    name,
    `<p>${esc(body)}</p><div class="actions">${btn('_close', tx("k1800e4dbf3b7"))}${btn(key, label, 'Check', 'solid')}</div>`,
  )
}
export function csv(name, rows) {
  const str = (v) => {
    let s = String(v ?? '')
    if (/^\s*[=+\-@\r\n\t]/u.test(s) && typeof v !== 'number') s = "'" + s
    return '"' + s.replaceAll('"', '""') + '"'
  }
  const raw = rows.map((row) => row.map(str).join(',')).join('\r\n')
  download(new Blob(['\uFEFF' + raw], { type: 'text/csv;charset=utf-8' }), name + '.csv')
}
