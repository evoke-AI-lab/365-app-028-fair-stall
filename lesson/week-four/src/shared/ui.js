import { projectFile, readProject, watchProject } from '../../../legacy-work.mjs'
import { classroomTexts } from '../../../../lib/i18n.ts'
// icons: Menu X ChevronRight FileDown FolderOpen Download BookOpen Languages Maximize Minimize Printer RotateCcw Share2 Image Check CheckCheck ArrowLeft ArrowRight CircleHelp Info ChevronDown ChevronLeft Plus Minus Play Pause Save Trash2 Undo2 Redo2 RefreshCw NotebookPen CircleCheck CircleAlert Eye EyeOff Shuffle ZoomIn ZoomOut Expand Move MoveHorizontal MousePointer2 CircleDot SlidersHorizontal
export const $ = (s, p = document) => p.querySelector(s)
export const $$ = (s, p = document) => Array.from(p.querySelectorAll(s))
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
export const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (j) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[j],
  )
export const day = __DAY__
// A link from the bilingual classroom pack may request English. The portal keeps
// its own locale. Fragments stay in the browser and contain no work or identity.
const offlineEnglish =
  !document.querySelector('[data-dd365-shell]') &&
  new URLSearchParams(location.hash.slice(1)).get('lang') === 'en'
let locale = offlineEnglish || document.documentElement.lang === 'en' ? 'en' : 'zh-HK'
export const en = () => locale === 'en'
export function tx(chinese, english) {
  return classroomTexts[chinese]?.[locale] ?? (en() ? english : chinese)
}
export const title = () => __TITLE__[locale]
export const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches
export const short = () => innerWidth < 720
export function icon(symbol, size = 19) {
  if (!symbol) return ''
  const art = __ICONS__[symbol]
  if (!art) throw Error('Add ' + symbol + ' to icons')
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`
}
export function btn(a, text, symbol = '', cls = '', attrs = '') {
  return `<button type="button" data-act="${esc(a)}" class="${cls}" ${attrs}>${icon(symbol)}${text ? '<span>' + esc(text) + '</span>' : ''}</button>`
}
export const ib = (a, text, symbol, cls = '', attrs = '') =>
  btn(a, '', symbol, 'square ' + cls, `aria-label="${esc(text)}" title="${esc(text)}" ${attrs}`)
export const chosen = (yes) => 'aria-pressed="' + !!yes + '"'
export function select(id, text, options, val, cls = '') {
  return `<label class="field ${cls}"><span>${esc(text)}</span><select id="${id}">${options.map(([value, name]) => `<option value="${esc(value)}" ${value == val ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></label>`
}
export function segments(key, items, value, name = '') {
  return `<div class="seg" role="group" aria-label="${esc(name || items[0][1])}">${items.map(([k, l, i]) => btn(key + ':' + k, l, i, '', chosen(String(k) === String(value)))).join('')}</div>`
}
const sheet = $('#sheet'),
  home = $('#studio')
let spec,
  abort,
  selected,
  cleanups = [],
  timer
export const page = () => selected
export function cleanup(fn) {
  cleanups.push(fn)
  return fn
}
export function listen(el, event, fn, options = {}) {
  if (el) el.addEventListener(event, fn, { ...options, signal: abort.signal })
}
export function resize(el, fn) {
  const ro = new ResizeObserver(() => {
    if (el?.isConnected) fn()
  })
  ro.observe(el)
  cleanup(() => ro.disconnect())
  fn()
}
export function toast(msg) {
  const box = $('#toast')
  box.hidden = false
  box.textContent = msg
  clearTimeout(timer)
  timer = setTimeout(() => (box.hidden = true), 3300)
}
export const dismiss = () => sheet.close()
export function modal(name, html, wide = false) {
  sheet.className = wide ? 'wide' : ''
  sheet.setAttribute('aria-labelledby', 'dialogHeading')
  sheet.innerHTML = `<div class="modalTop"><h2 id="dialogHeading">${esc(name)}</h2>${ib('_close', tx("k66e559ab12b0"), 'X', 'glass')}</div><div class="modalBody">${html}</div>`
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
  const el = $('[data-first]', sheet)
  if (el) el.focus({ preventScroll: true })
}
export function download(blob, name) {
  const a = document.createElement('a')
  const url = URL.createObjectURL(blob)
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
export function saveState() {
  const file = JSON.stringify(projectFile(day, spec.save()))
  download(new Blob([file], { type: 'application/json' }), 'DD365-' + day + '.dd365')
  toast(tx("kdbf2f1a0fb32"))
}
async function openFile(file) {
  if (!file) return
  try {
    if (file.size > 2_500_000) throw Error()
    const doc = JSON.parse(await file.text())
    const restored = readProject(doc, day, (activity) => spec.validate(activity))
    modal(
      tx("k5902114c52bf"),
      `<p>${tx("k636f4f38bd61")}</p><div class="actions">${btn('_save', tx("k97dd8d6de73f"), 'Download')}${btn('_close', tx("k1800e4dbf3b7"))}<button id="confirmLoad" class="solid" type="button">${tx("k454e67ce328c")}</button></div>`,
    )
    $('#confirmLoad').onclick = () => {
      dismiss()
      show(spec.load(restored) || spec.start)
      window.dispatchEvent(new Event('dd365:work-change'))
      toast(tx("k4caa36f5d05c"))
    }
  } catch {
    toast(
      tx("kdf10c5d6c7b4"),
    )
  }
}
function menu() {
  modal(
    tx("kc65c933569a5"),
    `<div class="listmenu">
   ${btn('_export', spec.outputLabel?.() || tx("k559de1991d13"), 'Image')}
   ${btn('_save', tx("k89fa1b6c7de2"), 'FileDown')}
   ${btn('_open', tx("kade0b2af36a6"), 'FolderOpen')}
   ${btn('_help', tx("k9901af49ec96"), 'BookOpen')}
   ${btn('_lang', en() ? '繁體中文' : 'English', 'Languages')}
   ${document.fullscreenEnabled ? btn('_full', document.fullscreenElement ? tx("k8ab674115cc3") : tx("kf46fc0c3957d"), document.fullscreenElement ? 'Minimize' : 'Maximize') : ''}
   ${btn('_reset', tx("kf5acf9a9eed1"), 'RotateCcw')}
   </div><input id="workfile" type="file" accept=".dd365,application/json" hidden>
   <p class="note">${tx("ka09f973fdea4")}</p>`,
  )
  $('#workfile').onchange = (e) => openFile(e.target.files[0])
}
function help() {
  const { intro, steps, limit, sources, extra = '', credit = '' } = spec.help()
  modal(
    tx("k8f3710caaef7"),
    `<article class="teacher">
 <div class="over">DD365 &nbsp; / &nbsp; ${day} &nbsp; · &nbsp; ${esc(title())}</div>
 <p class="lede">${esc(intro)}</p><ol>${steps.map(([t, s]) => `<li><b>${esc(t)}</b><p>${esc(s)}</p></li>`).join('')}</ol>
 ${extra}<aside class="warning">${icon('Info')}<span>${esc(limit)}</span></aside>
 <h3>${tx("k1017c63cd0b2")}</h3><ul>${sources.map(([t, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a></li>`).join('')}</ul>
 <p class="note">${esc(credit)}</p></article>`,
    true,
  )
}
export async function output() {
  if (sheet.open) dismiss()
  try {
    const card = await spec.output()
    if (!card) return
    const image = await new Promise((yes, no) =>
      card.toBlob((b) => (b ? yes(b) : no(new Error())), 'image/png'),
    )
    const name = 'DD365-' + day + '-' + title() + '.png'
    const url = URL.createObjectURL(image)
    const f = new File([image], name, { type: image.type })
    let sharing = false
    try {
      sharing = !!navigator.canShare?.({ files: [f] })
    } catch {}
    modal(
      spec.outputLabel?.() || tx("kfede16efe167"),
      `<div class="proofActions"><button type="button" class="solid" id="downloadPic">${icon('Download')}${tx("k46f9544fda95")}</button><button type="button" id="printPic">${icon('Printer')}${tx("k62ad7f590e2b")}</button>${sharing ? '<button id="sharePic" type="button">' + icon('Share2') + tx("k52e42641d4e4") + '</button>' : ''}${btn('_save', tx("k1ab23415058a"), 'Save')}</div>
      <img id="proofPic" src="${url}" alt="${esc(title())}"><p class="note">${tx("kf380772ecfb4")}</p>`,
      true,
    )
    sheet.addEventListener('close', () => URL.revokeObjectURL(url), { once: true })
    $('#downloadPic').onclick = () => download(image, name)
    $('#printPic').onclick = async () => {
      const copy = document.createElement('img')
      copy.src = url
      $('#paper').replaceChildren(copy)
      try {
        await copy.decode()
      } catch {}
      window.print()
    }
    if (sharing)
      $('#sharePic').onclick = () =>
        navigator.share({ files: [f], title: title() }).catch((e) => {
          if (e.name !== 'AbortError') toast(tx("kab10523f10ed"))
        })
  } catch (e) {
    console.error(e)
    toast(tx("kfd22e67bd4fb"))
  }
}
export function show(key = selected, top = false) {
  if (sheet.open) dismiss()
  const was = document.activeElement
  const ref = was?.dataset.act,
    id = was?.id
  if (abort) abort.abort()
  for (const dispose of cleanups.splice(0)) dispose()
  abort = new AbortController()
  selected = key
  const host = home.closest('[data-dd365-work]') || home
  host.lang = locale
  sheet.lang = locale
  if (host === home) {
    document.documentElement.lang = locale
    document.title = title() + ' · DD365 ' + day
  }
  const tabs = spec.tabs()
  const helpText = tx("kef8921a9b938")
  home.innerHTML = `<header class="studioHead">
    <div class="signature"><span class="sign">${icon(spec.icon, 25)}</span><div><h1>${esc(title())}</h1><span>DD365 <i></i> ${day}</span></div></div>
    <nav aria-label="${tx("kabe77e262114")}">${tabs.map(([value, text, glyph]) => btn('_tab:' + value, text, glyph, '', value === key ? 'aria-current="page"' : '')).join('')}</nav>
    <div class="options">${btn('_help', helpText, 'BookOpen', 'outline help', `aria-label="${helpText}" title="${helpText}"`)}${btn('_export', tx("k003afa5c8d12"), 'Download', 'solid export')}${ib('_menu', tx("kdc927c5c41c8"), 'Menu', 'ghost')}</div>
  </header><main id="workspace">${spec.render(key)}</main>`
  spec.mount?.(key)
  if (top) window.scrollTo(0, 0)
  else {
    const focus = ref
      ? $$('[data-act]', home).find((x) => x.dataset.act === ref)
      : id
        ? document.getElementById(id)
        : null
    if (focus && !focus.disabled) focus.focus({ preventScroll: true })
  }
}
function action(e) {
  const b = e.target.closest('button[data-act]')
  if (!b || b.disabled || (!home.contains(b) && !sheet.contains(b))) return
  const [a, arg, ...rest] = b.dataset.act.split(':')
  switch (a) {
    case '_menu':
      menu()
      break
    case '_close':
      dismiss()
      break
    case '_help':
      help()
      break
    case '_tab':
      if (spec.before?.(arg) !== false) show(arg, true)
      break
    case '_export':
      output()
      break
    case '_save':
      saveState()
      break
    case '_open':
      $('#workfile')?.click()
      break
    case '_lang':
      locale = en() ? 'zh-HK' : 'en'
      show()
      break
    case '_full':
      dismiss()
      ;(document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => toast(tx("k8955ba2df942")))
      break
    case '_reset':
      modal(
        tx("ke9a6c94317f8"),
        `<p>${tx("kfe2b2612ed6d")}</p><div class="actions">${btn('_close', tx("k1800e4dbf3b7"))}${btn('_clear', tx("kf5acf9a9eed1"), 'RotateCcw', 'solid')}</div>`,
      )
      break
    case '_clear':
      spec.reset()
      show(spec.start, true)
      break
    default:
      spec.action(a, arg, rest, b, e)
  }
}
export function run(activity) {
  spec = activity
  document.addEventListener('click', action)
  sheet.addEventListener('click', (e) => {
    if (e.target !== sheet) return
    const r = sheet.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss()
  })
  // Only a fixed preset is addressable. A URL can never inject a saved project.
  if (spec.nextLesson && new URLSearchParams(location.hash.slice(1)).get('task') === '2') {
    const extra = spec.validate(spec.nextLesson())
    if (extra) {
      show(spec.load(extra) || spec.start)
      return
    }
  }
  show(spec.start)
  watchProject(day, spec, show, home, sheet)
}
