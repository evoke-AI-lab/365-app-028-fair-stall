import { keeps, keptChanged, keptState } from './kept.mjs'

// The file reader and both optional stores accept the same project. The activity owns validation and rendering.
export function readProject(doc, day, validate) {
  if (doc?.format !== 'DD365' || doc.version !== 1 || doc.id !== day) throw Error('Wrong project')
  const restored = validate(doc.activity)
  if (!restored) throw Error('Invalid activity')
  return restored
}

export const projectFile = (day, activity) => ({ format: 'DD365', version: 1, id: day, activity })

export function watchProject(day, spec, show, home, sheet) {
  const file = () => projectFile(day, spec.save())
  const snapshot = () => JSON.stringify(file())
  let last = snapshot(), edited = false, timer
  function change() {
    const next = snapshot()
    if (last === next) return
    last = next
    edited = true
    keptChanged()
  }
  keeps('activity', {
    data: file,
    read(value) {
      if (new TextEncoder().encode(JSON.stringify(value)).length > 2_500_000) throw Error('Project too large')
      return readProject(value, day, (activity) => spec.validate(activity))
    },
    begun: () => edited || sheet.open || last !== snapshot(),
    put(value) {
      show(spec.load(value) || spec.start)
      last = snapshot()
    },
  })

  // Let the subject finish its event handlers, including a possible replacement of the controls.
  function schedule(event) {
    if (!home.contains(event.target) && !sheet.contains(event.target)) return
    clearTimeout(timer)
    timer = setTimeout(change, 0)
  }
  for (const event of ['click', 'input', 'change', 'keyup', 'pointerup', 'focusout']) {
    document.addEventListener(event, schedule, true)
  }
  window.addEventListener('dd365:work-change', change)
  window.addEventListener('beforeunload', (event) => {
    change()
    if (!edited || !['saving', 'failed', 'elsewhere', 'two'].includes(keptState())) return
    event.preventDefault()
    event.returnValue = true
  })
}
