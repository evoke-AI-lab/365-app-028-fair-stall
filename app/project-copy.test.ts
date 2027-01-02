import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import type { Kept, Shelf } from '@/lib/kept-work'

const tick = () => vi.advanceTimersByTimeAsync(1100)
const load = (name: string) => import('../lesson/' + name)
function browser() {
  const disk: { value: Kept | null } = { value: null }
  const shelf: Shelf = {
    async read() { return disk.value },
    async replace(over, next) {
      if (over !== (disk.value?.mark ?? null)) return false
      disk.value = next
      return true
    },
    async clear() { disk.value = null },
    async noteSent() {},
  }
  return { shelf, disk }
}

async function page() {
  vi.resetModules()
  const kept = await load('kept.mjs')
  const model = { left: 1, right: 2 }
  for (const key of ['left', 'right'] as const) {
    kept.keeps(key, {
      data: () => model[key],
      read(n: number) {
        if (!Number.isSafeInteger(n) || n < 0) throw Error('Invalid exercise')
        return n
      },
      put(n: number) {
        model[key] = n
        kept.keptChanged() // rendering restored work is not an edit
      },
    })
  }
  return { ...kept, model }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('BroadcastChannel', undefined)
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('the activity and the template stores', () => {
  it('keeps only on request, restores a later edit and removes just the copy', async () => {
    const { shelf, disk } = browser()
    const a = await page()
    await a.openKept(shelf)
    a.model.left = 3
    a.keptChanged()
    await tick()
    expect(disk.value).toBeNull()
    await a.pressKept('keep')
    a.model.right = 4
    a.keptChanged()
    expect(a.isKept()).toBe(false)
    await tick()
    expect(a.isKept()).toBe(true)
    const b = await page()
    const saved = disk.value
    expect(await b.openKept(shelf)).toBe(true)
    await tick()
    expect(disk.value).toBe(saved)
    expect(b.model).toEqual({ left: 3, right: 4 })
    await b.pressKept('forget')
    expect(disk.value).toBeNull()
    expect(b.model.right).toBe(4)
  })

  it('rejects the whole copy if a single part is invalid, without replacing a good copy', async () => {
    const { shelf, disk } = browser()
    const a = await page()
    await a.openKept(shelf)
    a.model.left = 7
    await a.pressKept('keep')
    const saved = disk.value!
    a.model.right = -1
    a.keptChanged()
    await tick()
    expect(a.keptState()).toBe('failed')
    expect(disk.value).toBe(saved)
    const bad = JSON.parse(saved.text)
    bad.work.right = -1
    disk.value = { ...saved, text: JSON.stringify(bad) }
    const b = await page()
    expect(await b.openKept(shelf)).toBe(false)
    expect(b.keptState()).toBe('unreadable')
    expect(b.model).toEqual({ left: 1, right: 2 })
  })

  it('opens a fresh example without replacing the original in another tab', async () => {
    const { shelf, disk } = browser()
    const a = await page()
    await a.openKept(shelf)
    a.model.left = 5
    await a.pressKept('keep')
    const saved = disk.value
    const next = await page()
    expect(await next.openKept(shelf, true)).toBe(false)
    expect(next.model.left).toBe(1)
    await next.pressKept('keep')
    expect(next.keptState()).toBe('elsewhere')
    expect(disk.value).toBe(saved)
  })

  it('protects work begun while a previous visit is being read', async () => {
    const { shelf, disk } = browser()
    const a = await page()
    await a.openKept(shelf)
    await a.pressKept('keep')
    const saved = disk.value
    const b = await page()
    const opened = b.openKept(shelf)
    b.model.left = 9
    b.keptChanged()
    expect(await opened).toBe(false)
    expect(b.model.left).toBe(9)
    expect(disk.value).toBe(saved)
  })

  it('waits for a lazily opened activity and starts only once with all parts', async () => {
    vi.resetModules()
    const kept = await load('kept.mjs')
    const start = vi.fn()
    kept.whenProjectReady(start)
    expect(start).not.toHaveBeenCalled()
    kept.keeps('map', {})
    kept.keeps('notes', {})
    await Promise.resolve()
    expect(start).toHaveBeenCalledTimes(1)
  })

  it('includes the consent controls and only passes the opaque place to storage', () => {
    const frame = readFileSync('lesson/room/frame.mjs', 'utf8')
    expect(frame).toContain('portalShelf(place)')
    expect(frame).toContain('browserShelf(place)')
    expect(frame).toContain('chooseAccount')
    expect(frame).toContain('keepYes.')
    expect(readFileSync('app/page.tsx', 'utf8')).toContain('placeOf(user)')
  })
})

describe('the original project format', () => {
  it('accepts the same version and activity via files and optional storage', async () => {
    const { projectFile, readProject } = await load('legacy-work.mjs')
    const doc = { format: 'DD365', version: 1, id: 'day', activity: { n: 1 } }
    const validate = (a: { n?: number }) => a?.n === 1 ? a : null
    expect(projectFile('day', { n: 1 })).toEqual(doc)
    expect(readProject(doc, 'day', validate)).toEqual({ n: 1 })
    for (const invalid of [null, { ...doc, version: 2 }, { ...doc, id: 'other' }, { ...doc, activity: {} }]) {
      expect(() => readProject(invalid, 'day', validate)).toThrow()
    }
  })
})
