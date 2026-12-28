import { CLOSE } from './model.js'
// Closing time and units share a scale between both ledgers. A live graph
// derives its y axis solely from elapsed events, never from future orders.
export function scales(games, through = Infinity) {
  let maxCount = 6,
    end = CLOSE
  for (const game of games) {
    for (const f of game.frames) {
      if (f.tick > through) break
      maxCount = Math.max(maxCount, f.pending, f.till.length)
      end = Math.max(end, f.tick)
    }
  }
  return { top: Math.ceil(maxCount / 3) * 3, end }
}
