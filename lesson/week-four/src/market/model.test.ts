import { test, expect } from 'vitest'
// @ts-expect-error Editable JavaScript for this lesson.
import * as model from './model.js'
const { create, simulate, initial, clone, clean, delta, EVENT, startCash, canOpen } = model
test('a replay shares one crowd, with matched cash and stock ledgers', () => {
  const s = initial()
  const p = clone(s.plan),
    q = { ...p, decision: 1 }
  const a = simulate(p),
    b = simulate(q)
  expect(a.tape).toEqual(b.tape)
  expect(a.frames.slice(0, EVENT)).toEqual(b.frames.slice(0, EVENT))
  expect(delta(p, q)).toEqual(['decision'])
  for (const f of [a.frames.at(-1), b.frames.at(-1)]) {
    expect(f.paid + f.lost).toBe(a.tape.length)
    expect(f.pending).toBe(0)
    expect(f.money + f.remainingValue - startCash).toBe(f.profit)
    expect(f.left[0] + f.sold[0]).toBe(p.stock[0])
  }
})
test('reject impossible budgets and multiple changed variables', () => {
  const s = initial(),
    q = { ...create(), worker: 'pay', decision: 3 }
  expect(canOpen({ ...s.plan, stock: [40, 40] })).toBe(false)
  expect(clean({ ...s, runs: [create(), q] })).toBeNull()
})
