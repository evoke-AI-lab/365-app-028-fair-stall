// A single, versioned copy of this activity's editable work. The shared template owns storage and account consent.
import { isSafe, keepWork } from '../lib/kept-work.ts'
import { storageKey } from '../lib/storage.ts'

const FORMAT = 'DD365-028-Kept'
const projects = new Map()
const listeners = new Set()
let work, last, restoring = false, changed = false

// read() is the activity's file validator. Validate all parts before replacing anything on screen.
let pendingStart
export function whenProjectReady(start) {
  if (projects.size) start()
  else pendingStart = start
}
export function keeps(key, project) {
  projects.set(key, project)
  if (!pendingStart) return
  const start = pendingStart
  pendingStart = null
  queueMicrotask(start)
}
function read(text) {
  const data = JSON.parse(text)
  if (data?.format !== FORMAT || data.version !== 1 || !data.work || Object.keys(data.work).length !== projects.size)
    throw Error('Unknown project')
  return [...projects].map(([key, project]) => {
    if (!Object.hasOwn(data.work, key)) throw Error('Missing project')
    return [project, project.read(data.work[key])]
  })
}

function text() {
  const data = Object.fromEntries([...projects].map(([key, project]) => [key, project.data()]))
  const value = JSON.stringify({ format: FORMAT, version: 1, work: data })
  read(value) // Never replace the previous copy with one we cannot open again.
  last = value
  return value
}

// The database checks the version on every write. The notification has no account or project data.
function watchOtherTabs(shelf) {
  let tabs
  try { tabs = new BroadcastChannel(storageKey('work')) } catch { return }
  tabs.onmessage = async () => {
    if (!isKept() || keptState() === 'account') return
    const previous = last
    const there = await shelf.read().catch(() => null)
    if (isKept() && previous === last && there?.text !== previous) keptChanged()
  }
  onKept((state) => {
    if (isSafe(state) || state === 'off' || state === 'left') tabs.postMessage(null)
  })
}

export async function openKept(shelf, fresh = false, account = null) {
  let back = false
  work = keepWork(shelf, text, (state) => listeners.forEach((fn) => fn(state)), fresh ? null : account)
  watchOtherTabs(shelf)
  if (fresh) return false
  await work.open((value, instead) => {
    const parts = read(value)
    if (!instead && (changed || parts.some(([project]) => project.begun?.()))) return false
    restoring = true
    try {
      for (const [project, data] of parts) project.put(data)
      last = value
      back = true
      return true
    } finally {
      restoring = false
    }
  })
  return back
}

export function keptChanged() {
  if (restoring || !work) return
  changed = true
  work?.change()
}
export const keptState = () => work?.state() ?? 'off'
export const isKept = () => isSafe(keptState())
export const keptButtons = () => work?.buttons() ?? []
export const pressKept = (asked) => work?.press(asked)
export const chooseKept = (which) => work?.choose(which)
export const onKept = (fn) => listeners.add(fn)
