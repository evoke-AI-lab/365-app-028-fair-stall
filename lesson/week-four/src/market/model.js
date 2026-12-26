// Discrete events: arrivals, a queue with patience, packed orders and stock.
// All randomness is in crowd(). The live game and both replays use the same immutable tape.
export const startCash = 300,
  fee = 36,
  cost = [5, 8],
  EVENT = 29,
  CLOSE = 72
export const products = [
  ['柑橘掛飾', 'Orange charm'],
  ['金魚公仔', 'Goldfish plush'],
]
export const scenes = [
  [
    '隔鄰半價',
    'Next stall cuts prices',
    '部分新客改為比較價錢，願付的上限下降。',
    'Some new arrivals compare prices and lower what they are willing to pay.',
  ],
  [
    '突然下雨',
    'Rain starts',
    '客人不願在雨中排隊，除非攤位有遮蔽。',
    'People will wait less in the rain unless they have shelter.',
  ],
  [
    '表演散場',
    'Show ends',
    '觀眾陸續到達。收銀和包貨都可能出現人龍。',
    'The audience arrives in a rush. Watch both queues.',
  ],
]
export const choices = [
  ['維持原狀', 'Hold steady', '維持售價和分工。', 'Keep the prices and roles.'],
  [
    '每件減 3 元',
    'Cut prices by $3',
    '只限新到顧客，已排隊者保留原價。',
    'New arrivals only. Existing orders keep their quoted price.',
  ],
  ['加開收銀位', 'Help the till', '機動同學改為收銀。', 'Reassign the helper to checkout.'],
  ['加開包貨位', 'Help packing', '機動同學改為包貨。', 'Reassign the helper to packing.'],
  [
    '加裝雨棚',
    'Add shelter',
    '即付 24 元，讓雨中的新客願意多等候。',
    'Pay $24 now. New arrivals wait longer in rain.',
  ],
]
export const options = {
  worker: ['pay', 'pack', 'run'],
  front: [0, 1],
  scene: [0, 1, 2],
  decision: [0, 1, 2, 3, 4],
}
export const roles = [
  ['收銀', 'Till'],
  ['包貨', 'Packing'],
  ['補貨', 'Restock'],
]
export const create = () => ({
  seed: 17,
  stock: [18, 14],
  price: [12, 17],
  worker: 'run',
  front: 0,
  scene: 0,
  decision: 0,
})
export const initial = () => ({ plan: create(), runs: [], note: '' })
export const capacity = (p) => startCash - fee - p.stock[0] * cost[0] - p.stock[1] * cost[1]
const int = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi
const pair = (arr, lo, hi) => Array.isArray(arr) && arr.length === 2 && arr.every((v) => int(v, lo, hi))
export const valid = (p) =>
  p &&
  int(p.seed, 1, 99) &&
  pair(p.stock, 0, 40) &&
  pair(p.price, 6, 29) &&
  Object.keys(options).every((key) => options[key].includes(p[key]))
export const canOpen = (p) => !!valid(p) && p.stock.some((n) => n > 0) && capacity(p) >= 0
export const clone = (p) => ({
  seed: p.seed,
  stock: [...p.stock],
  price: [...p.price],
  worker: p.worker,
  front: p.front,
  scene: p.scene,
  decision: p.decision,
})
export function delta(a, b) {
  const keys = ['worker', 'front', 'decision', 'seed', 'scene'].filter((k) => a[k] !== b[k])
  for (const k of ['stock', 'price']) for (let i = 0; i < 2; i++) if (a[k][i] !== b[k][i]) keys.push(k + i)
  return keys
}
export function clean(s) {
  if (
    !s ||
    !valid(s.plan) ||
    typeof s.note !== 'string' ||
    s.note.length > 180 ||
    !Array.isArray(s.runs) ||
    s.runs.length > 2 ||
    !s.runs.every(canOpen)
  )
    return null
  if (s.runs.length === 2) {
    const d = delta(...s.runs)
    if (d.length !== 1 || ['scene', 'seed'].includes(d[0])) return null
  }
  if (
    s.runs.length &&
    (s.plan.seed !== s.runs[0].seed ||
      s.plan.scene !== s.runs[0].scene ||
      delta(s.plan, s.runs[0]).length > 1)
  )
    return null
  return { plan: clone(s.plan), runs: s.runs.map(clone), note: s.note }
}
export function crowd(seed = 17, scene = 0) {
  let state = 8675309 + seed * 3937
  const rand = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
  const tape = []
  for (let t = 1; t < CLOSE; t++) {
    const wave = scene === 2 && t >= EVENT && t < EVENT + 23
    const arrivals = Number(rand() < (t < 24 ? 0.68 : 0.63)) + Number(rand() < (wave ? 0.84 : 0.13))
    for (let j = 0; j < arrivals; j++) {
      const kind = Number(rand() > 0.55)
      tape.push({
        id: tape.length + 1,
        at: t,
        kind,
        budget: cost[kind] + 4 + Math.floor(rand() * 11) + (kind ? 2 : 0),
        patience: 4 + Math.floor(rand() * 11),
        sensitive: rand() < 0.8,
        slow: Number(rand() < 0.33),
        wrap: seed % 4 === 0 && kind === 1,
        style: Math.floor(rand() * 12),
      })
    }
  }
  return tape
}
export function simulate(p) {
  if (!canOpen(p)) throw Error('Use an affordable plan')
  const tape = crowd(p.seed, p.scene)
  let cursor = 0,
    worker = p.worker,
    extra = 0,
    paid = 0,
    lost = 0,
    revenue = 0,
    goods = 0,
    ended = 0,
    peakTill = 0,
    peakPack = 0,
    underCover = false,
    unfunded = false,
    restocks = 0,
    price = p.price.slice(),
    overtime = 0
  const line = [],
    back = [],
    packers = [],
    stock = p.stock.slice(),
    sold = [0, 0],
    reasons = { stock: 0, price: 0, queue: 0, closed: 0 },
    frames = [],
    receipts = []
  // A helper can either restock, speed one station, or switch at the event.
  const frontSize = (i) => (i === p.front ? 6 : 3)
  const shelf = stock.map((v, i) => Math.min(frontSize(i), v))
  let billNext = [0, 0],
    step = 0,
    events = []
  const lose = (u, reason) => {
    lost++
    reasons[reason]++
    const r = { ...u, out: step, amount: 0, reason }
    receipts.push(r)
    events.push(r)
  }
  const money = () => capacity(p) + revenue - extra - overtime
  for (step = 0; step < 240; step++) {
    events = []
    if (step === EVENT) {
      if (p.decision === 1) price = price.map((k) => k - 3)
      if (p.decision === 2) worker = 'pay'
      if (p.decision === 3) worker = 'pack'
      if (p.decision === 4) {
        if (money() >= 24) {
          underCover = true
          extra = 24
        } else unfunded = true
      }
    }
    const after = step >= EVENT
    for (let i = packers.length - 1; i >= 0; i--) {
      const pack = packers[i]
      if (pack.end <= step) {
        packers.splice(i, 1)
        ended++
      }
    }
    if (step >= CLOSE) while (line.length) lose(line.shift(), 'closed')
    while (cursor < tape.length && tape[cursor].at === step) {
      const row = tape[cursor++],
        i = row.kind
      const u = {
        ...row,
        offer: price[i],
        cap: Math.max(0, row.budget - (after && p.scene === 0 && row.sensitive ? 7 : 0)),
        wait: after && p.scene === 1 && !underCover ? Math.max(0, row.patience - 11) : row.patience,
      }
      if (u.offer > u.cap) lose(u, 'price')
      else if (!stock[i]) lose(u, 'stock')
      else if (
        (after &&
          p.scene === 1 &&
          !underCover &&
          u.sensitive &&
          line.length + back.length + packers.length > 1) ||
        Math.floor((line.length + back.length + packers.length) / 2) > u.wait
      )
        lose(u, 'queue')
      else line.push(u)
    }
    for (let i = line.length - 1; i >= 0; i--) {
      const row = line[i]
      if (!stock[row.kind] || step - row.at > row.wait)
        lose(line.splice(i, 1)[0], !stock[row.kind] ? 'stock' : 'queue')
    }
    for (let j = 0; j < (worker === 'pay' ? 2 : 1); j++) {
      if (!line.length || billNext[j] > step || back.length >= 7) continue
      let u = line.shift()
      if (!stock[u.kind]) {
        lose(u, 'stock')
        continue
      }
      const i = u.kind
      stock[i]--
      sold[i]++
      paid++
      const rec = { ...u, out: step, amount: u.offer, reason: 'paid' }
      goods += cost[i]
      revenue += u.offer
      receipts.push(rec)
      events.push(rec)
      billNext[j] = step + 2 + u.slow + (after && p.scene === 2 && u.slow ? 2 : 0)
      back.push(rec)
    }
    while (packers.length < (worker === 'pack' ? 2 : 1) && back.length) {
      const u = back.shift(),
        i = u.kind
      let refill = 0
      if (shelf[i] <= 0) {
        shelf[i] = Math.min(frontSize(i), p.stock[i] - sold[i] + back.filter((x) => x.kind === i).length + 1)
        refill = worker === 'run' ? 0 : 3
        restocks++
      }
      shelf[i]--
      const duration = 1 + i + (i !== p.front ? 1 : 0) + u.slow + refill + (u.wrap ? 3 : 0)
      const pack = { id: u.id, kind: i, end: step + duration, start: step, refill }
      packers.push(pack)
      u.ready = pack.end
    }
    if (step >= CLOSE && packers.length + back.length) overtime += 1
    const remainingValue = stock[0] * cost[0] + stock[1] * cost[1]
    peakTill = Math.max(peakTill, line.length)
    peakPack = Math.max(peakPack, back.length + packers.length)
    const pending = paid - ended
    frames.push({
      tick: step,
      arrived: cursor,
      paid,
      lost,
      revenue,
      goods,
      remainingValue,
      margin: revenue - goods,
      profit: revenue - goods - fee - extra - overtime,
      money: money(),
      pending,
      peakTill,
      peakPack,
      restocks,
      extra,
      underCover,
      unfunded,
      overtime,
      worker,
      price: [...price],
      left: [...stock],
      sold: [...sold],
      shelf: [...shelf],
      till: line.map((u) => u.id),
      pack: back.map((u) => u.id),
      busy: packers.map((o) => ({ ...o })),
      events: events.map((o) => ({ ...o })),
      reasons: { ...reasons },
    })
    if (step >= CLOSE && !pending) break
  }
  if (frames.at(-1).pending) throw Error('Queue did not drain')
  return { frames, tape, receipts }
}

// A second, unsolved activity for the same classroom. No student data in its URL.
export function nextLesson() {
  const b = initial()
  b.plan.scene = 1
  b.plan.seed = 12
  return b
}
