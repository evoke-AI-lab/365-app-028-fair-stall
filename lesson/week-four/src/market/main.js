// icons: LockKeyhole Store ShoppingBag LineChart ChartNoAxesCombined Users Wallet ReceiptText ClipboardList ShoppingBasket Gauge CircleHelp Box Boxes Armchair CloudRain Clock3 ChevronsRight Banknote Ticket CheckCircle2 ArrowUpRight
import {
  $,
  $$,
  tx,
  en,
  icon,
  btn,
  ib,
  chosen,
  esc,
  select,
  modal,
  listen,
  cleanup,
  resize,
  reduced,
  show,
  page,
  toast,
  run,
} from '../shared/ui.js'
import { fit, poster, text } from '../shared/art.js'
import { csv, confirm } from '../shared/local.js'
import {
  nextLesson,
  create,
  initial,
  clone,
  simulate,
  canOpen,
  clean,
  capacity,
  options,
  roles,
  scenes,
  choices,
  fee,
  cost,
  products,
  EVENT,
  CLOSE,
  startCash,
  delta,
} from './model.js'
import { toy, drawWorld, spark, scales, worldReady } from './scene.js'
let s = initial(),
  game = null,
  clock = 0,
  started = false,
  running = false,
  decisionMade = false,
  incident = false,
  speed = 1,
  planChange = '',
  record = 0
const t = (x) => x[+en()],
  money = (n) => (n < 0 ? '−' : '') + '$' + Math.abs(n),
  letters = ['A', 'B']
const labels = () => ({
  price0: tx("k66174c858665"),
  price1: tx("k4af5108bbef0"),
  stock0: tx("kec8696cf225e"),
  stock1: tx("kf68f2cb94845"),
  worker: tx("k28fbc1206368"),
  front: tx("kb0387998dc79"),
  decision: tx("kea8914efb02b"),
})
const reasons = () => ({
  paid: tx("k07b0784c556b"),
  price: tx("kbeaf53437e2e"),
  stock: tx("kcee16940419c"),
  queue: tx("k58418624df19"),
  closed: tx("k42847d5fd76a"),
})
const rules = () => [tx("k7146011e54c5"), tx("ka97071bfe774"), tx("k3a57bcd735c5"), tx("k2a81b4cd96d1")]
const copy = (p) => clone(p)
const score = (p) => simulate(p).frames.at(-1)
const timestamp = (i) => [18 + Math.floor(i / 60), i % 60].map((x) => String(x).padStart(2, '0')).join(':')
const scene = () => scenes[s.plan.scene]
const ending = () => game.frames.length - 1
const locked = (key) => s.runs.length > 0 && key !== planChange
const data = (p, key) =>
  key === 'worker'
    ? t(roles[options.worker.indexOf(p.worker)])
    : key === 'front'
      ? t(products[p.front])
      : key === 'decision'
        ? t(choices[p.decision])
        : key.startsWith('price')
          ? money(p.price[+key.at(-1)])
          : p.stock[+key.at(-1)]
const disabled = (val) => (val ? 'disabled' : '')
function row(k, v) {
  return `<div class="ledgerRow"><span>${esc(k)}</span><b>${esc(v)}</b></div>`
}
function scenePanel(start) {
  return `<div class="liveCard"><div class="liveTop"><div class="row"><b class="lite"></b><b>${tx("k75d6732bfe04")}</b></div><span id="timeCode">${start ? tx("k85dc77f1fe0c") : timestamp(Math.floor(clock))}</span></div>
 <div class="streetFrame"><canvas id="street" width="1000" height="700" role="img" aria-label="${tx("ke90ffd3b6b2b")}"></canvas>
 ${start && !locked('front') ? products.map((name, i) => `<button type="button" class="shelfTap" data-act="shelf:${i}" aria-label="${tx("keaf1bf986188") + ' · ' + t(name)}" title="${tx("k43c9834e29db") + ' · ' + t(name)}" ${chosen(s.plan.front === i)}></button>`).join('') : ''}</div>
 <div class="tillGrid">${(start ? [tx("k7f7adb134910"), tx("k3e006b3cf9cc"), tx("kffa44022cb39"), tx("k8fd7f818c68e")] : rules()).map((x, i) => `<div><span>${x}</span><b id="till${i}">${start ? [money(startCash), money(fee), money(startCash - fee - capacity(s.plan)), money(capacity(s.plan))][i] : '0'}</b></div>`).join('')}</div></div>`
}
function counter(k, v, low, high) {
  const price = k.startsWith('price')
  const title = price ? tx("kd02c01506a6f") : tx("k132661db12c3")
  const numeric = price ? money(v) : v
  return `<div class="unitsStep"><span>${title}</span><div class="adjust">
 ${ib('adjust:' + k + ':-1', labels()[k] + tx("k5ee6dad051c6"), 'Minus', 'small', disabled(locked(k) || v <= low))}
 ${btn('tune:' + k, String(numeric), '', 'amountEdit', 'aria-label="' + labels()[k] + ' ' + numeric + '" ' + disabled(locked(k)))}
 ${ib('adjust:' + k + ':1', labels()[k] + tx("keba5fb542b1f"), 'Plus', 'small', disabled(locked(k) || v >= high))}</div></div>`
}
function productCard(i) {
  const p = s.plan,
    front = p.front === i
  return `<article class="billItem ${front ? 'firstRack' : ''}">
  <button type="button" class="pickToy" data-act="front:${i}" ${chosen(front)} ${disabled(locked('front'))} aria-label="${t(products[i]) + ' · ' + tx("k43c9834e29db")}">
   <canvas class="productIcon" width="218" height="206" aria-hidden="true"></canvas>
   <span><strong>${t(products[i])}</strong><small>${tx("k0f17530c0058")} ${money(cost[i])}　${tx("k135835bbae8c")} ${money(p.price[i] - cost[i])}</small></span>
   <b>${front ? icon('CircleCheck', 16) : ''}${front ? tx("k21828155b67d") : tx("k24fa243faa3e")}</b>
  </button>
  <div class="steppers">${counter('stock' + i, p.stock[i], 0, 40)}${counter('price' + i, p.price[i], 6, 29)}</div></article>`
}
function tunable(key) {
  const col = key.slice(0, -1),
    i = Number(key.at(-1))
  const price = col === 'price',
    low = price ? 6 : 0,
    high = price ? 29 : 40
  const n = s.plan[col][i]
  modal(
    labels()[key],
    `<div class="stack amountSheet"><output id="tuned" for="scale">${price ? money(n) : n}</output>
 <input type="range" id="scale" min="${low}" max="${high}" step="1" value="${n}" aria-label="${labels()[key]}">
 <div class="row between"><small>${low}</small><small>${high}</small></div>
 <p id="consequence" aria-live="polite"></p><div class="actions">${btn('_close', tx("k1800e4dbf3b7"))}${btn('commit:' + key, tx("k0dc98ff94024"), 'Check', 'solid')}</div></div>`,
  )
  const range = $('#scale')
  const paint = () => {
    const temp = copy(s.plan),
      value = +range.value
    temp[col][i] = value
    $('#tuned').textContent = price ? money(value) : String(value)
    $('#consequence').textContent = price
      ? tx("k9589bc4afe9a") + '  ' + money(value - cost[i])
      : tx("kc2a6ffa62915") + '  ' + money(capacity(temp))
  }
  range.oninput = paint
  paint()
}
function bill() {
  const spent = s.plan.stock.map((n, i) => n * cost[i])
  const balance = capacity(s.plan)
  const pieces = [fee, ...spent, Math.max(0, balance)]
  const labels = [tx("k266df460317e"), tx("kb11b0d0c5be1"), tx("k2f5088087690"), tx("k6b380bc15364")]
  return `<div class="moneyKey">${pieces.map((n, i) => `<span><i aria-hidden="true"></i>${labels[i]}<b>${money(n)}</b></span>`).join('')}</div>
 <div class="spendBar" aria-hidden="true">${pieces.map((v) => `<i style="flex:${v}"></i>`).join('')}${balance < 0 ? `<em style="left:${(100 * startCash) / (startCash - balance)}%"></em>` : ''}</div>
 <div class="totalBar" aria-live="polite">${row(balance < 0 ? tx("kf7c8f3a103b7") : tx("kc2a6ffa62915"), money(Math.abs(balance)))}
 ${!canOpen(s.plan) ? `<p role="alert">${capacity(s.plan) < 0 ? tx("kcf0e1b5ecf7d") : tx("ke03f21e361dc")}</p>` : ''}</div>`
}
function cycle(key, title, list, value) {
  return `<div class="roleOption"><span>${title}</span><div class="seg">${list.map(([k, name]) => btn(key + ':' + k, name, '', '', chosen(k === value) + ' ' + disabled(locked(key)))).join('')}</div></div>`
}
function readyToOpen() {
  return (
    canOpen(s.plan) && (s.runs.length === 0 || (s.runs.length === 1 && delta(s.runs[0], s.plan).length === 1))
  )
}
function shop() {
  const second = s.runs.length === 1
  const ready = readyToOpen()
  return `<div class="titleRow"><div><h2>${second ? tx("k84c95885bd7f") : tx("kdf4e5cebc291")}</h2></div>
 <div class="actions">${second ? btn('restart', tx("k7f1dd06efe74"), 'RefreshCw', 'ghost') : btn('scenario', t(scene()), 'Ticket', 'tinted')}<span class="codeTag">${tx("ka48dc08d517b")} #${s.plan.seed}</span></div></div>
 <div class="marketGrid"><div class="stack">${scenePanel(true)}<div class="contextLine">${icon('Users')}<span>${second ? tx("k7541f200a86a") : tx("kfbde0171df81")}</span></div></div>
 <section class="panel pad stack planBox">
 ${second ? select('singleChange', tx("k003d8cca8ffe"), [['', tx("k17313764e484")], ...Object.entries(labels())], planChange) : ''}
 ${
   second && planChange === 'decision'
     ? `<div class="stack"><p>${tx("k83879edf2ea7")} · ${t(choices[s.runs[0].decision])}</p>${choosePolicy(true)}</div>`
     : `<div class="goodsRack">${productCard(0)}${productCard(1)}</div>
  ${cycle(
    'worker',
    tx("kecece2c12951"),
    options.worker.map((k, i) => [k, t(roles[i])]),
    s.plan.worker,
  )}
 <p class="note shelfHelp">${tx("k567fd231ef84")}</p>`
 }
 ${bill()}
 ${btn('open', second ? tx("kbd6d966aea92") : tx("k80d37ad859d4"), 'Store', 'solid stretch', disabled(!ready))}
 ${second ? btn('back', tx("k9f3a4aee22a3"), 'ArrowLeft', 'ghost') : ''}
 </section></div>`
}
function choosePolicy(second = false) {
  return `<div class="policy">${choices.map((x, j) => `<button type="button" data-act="${second ? 'policy' : 'decide'}:${j}" ${second ? chosen(s.plan.decision === j) : ''} ${disabled(second ? s.runs[0].decision === j : j === 4 && game.frames[EVENT - 1].money < 24)}><b>${t(x)}</b><small>${x[2 + Number(en())]}</small></button>`).join('')}</div>`
}
function live() {
  return `<div class="titleRow"><h2>${tx("k07e97a5ed4ea") + letters[s.runs.length] + tx("k8cbf1823b6d2")} · ${t(scene())}</h2><div class="actions">${btn('pause', running ? tx("k9019de5d4611") : tx("kee46ab7b757d"), running ? 'Pause' : 'Play', 'solid', disabled(incident))}${btn('fast', speed + '×', 'Gauge')}${btn('advance', tx("k46c546443731"), 'ChevronsRight', '', disabled(incident))}</div></div>
 <div class="marketGrid"><div class="stack">${scenePanel(false)}
 <div class="tickStrip"><input type="range" min="0" max="${decisionMade ? ending() : EVENT - 1}" value="${Math.floor(clock)}" id="clock" aria-label="${tx("k8ed634b61461")}" ${disabled(incident)}><div class="row between"><span>18:00</span><span>${timestamp(EVENT)} · ${tx("k4b859ec2799b")}</span><span>${timestamp(CLOSE)} · ${tx("k924f11d72c23")}</span></div></div></div>
 <div class="panel pad stack eventBox">${
   incident
     ? `<div class="over">18:29　/　${tx("k3bfb4dfb6059")}</div><h3>${t(scene())}</h3><p>${scene()[2 + Number(en())]}</p>${choosePolicy()}`
     : `<div class="row between"><h3>${tx("kecf4644a197f")}</h3>${icon('LineChart', 23)}</div>
 <div class="legendLine"><b>● ${tx("kbf78857210f6")}</b><b>● ${tx("k458c632f4d8c")}</b></div><canvas id="lines" width="460" height="152" role="img" title="${tx("k1dcfaa9d647f")}" aria-label="${tx("k82ca945ca8a2")}"></canvas>
 <div id="liveStatus" class="stack"></div><button type="button" class="noticeMarket" data-act="trace" disabled>${icon('ReceiptText', 19)}<span id="latest"></span>${icon('ChevronRight', 18)}</button>
 ${decisionMade ? `<p class="note">${tx("k5304bc6431b1")} · ${t(choices[s.plan.decision])}</p>` : `<p class="note">${tx("k47b322de6406")}</p>`}`
 }</div></div>`
}

function timeline() {
  const plans = s.runs,
    summary = plans.map(score)
  const plan = plans[record],
    g = simulate(plan),
    f = g.frames.at(-1)
  const changed = plans.length === 2 ? delta(...plans)[0] : ''
  return `<div class="titleRow"><div><h2>${plans.length === 2 ? tx("k18a9a0f46395") : tx("kc584ddbd6872")}</h2><p class="note">${t(scene())} · ${tx("ka48dc08d517b")} #${s.plan.seed} · ${g.tape.length} ${tx("kb1a000267902")}</p></div><div class="actions">${btn('pair', plans.length === 1 ? tx("kcc63d021d09f") : tx("k4162e662cdf3"), 'RefreshCw', 'solid')}${btn('restart', tx("k43cd0df36b60"), 'Shuffle')}</div></div>
 ${changed ? `<div class="comparisonMarket"><b>${labels()[changed]}</b><span>${data(plans[0], changed)}　→　${data(plans[1], changed)}</span><strong>${tx("k0910a09b5d7c")} ${money(summary[1].profit - summary[0].profit)}</strong></div>` : ''}
 <div class="statBoards">${plans
   .map(
     (
       v,
       j,
     ) => `<article class="panel pad stack reportBoard"><div class="row between"><h3>${letters[j]}　${t(choices[v.decision])}</h3><b class="profit">${money(summary[j].profit)}</b></div>
 <div class="smallStats">${[tx("k9289627d1dd5"), tx("k2a81b4cd96d1"), tx("k3a57bcd735c5"), tx("ke07659394658")].map((k, i) => `<div><span>${k}</span><strong>${[summary[j].paid, summary[j].lost, money(summary[j].revenue), money(summary[j].money)][i]}</strong></div>`).join('')}</div>
 <canvas class="historyPlot" width="600" height="150" aria-label="${tx("k767661ba4d59")}"></canvas>
 <div class="legendLine"><b>● ${tx("kb88e721b02a3")} ${summary[j].peakTill}</b><b>● ${tx("kcebdd0383a45")} ${summary[j].peakPack}</b></div>
 ${btn('showLedger:' + j, tx("k27a2a84394c4") + ' ' + letters[j] + tx("k79eaaab62bcf"), 'ReceiptText', 'tinted')}${summary[j].unfunded ? `<p>${tx("k3847c681cadb")}</p>` : ''}</article>`,
   )
   .join('')}
 ${plans.length === 1 ? `<aside class="takeHome"><div><div class="over">${tx("kcb850a60ba74")}</div><h3>${tx("kb31fe0625da6")}</h3><p>${tx("kc96f634ed2cb")}</p></div></aside>` : ''}</div>
 <section id="ledger" class="panel pad stack">
 <div class="actions between"><h3>${letters[record]}　${tx("k934ba38bf24b")}</h3><div class="actions">${btn('audit', tx("kdb82f521bf30"), 'ReceiptText', 'solid')}${btn('csv', tx("k25eee04811fe"), 'FileDown')}</div></div>
 <div class="books"><div>${row(tx("ka4a953f56c72"), money(f.revenue))}${row(tx("k442d81a73e98"), money(f.goods))}${row(tx("k2117cfcd51b7"), money(f.margin))}${row(tx("k7bf1a0e89d34"), money(fee + f.extra))}${row(tx("kd181b8c373c8"), money(f.overtime))}${row(tx("ka8b53c8149e7"), money(f.profit))}</div>
 <div>${row(tx("k069f34393e73"), money(startCash))}${row(tx("kf4ad3fac1453"), money(startCash - fee - capacity(plan)))}${row(tx("kb660db195d75"), money(f.revenue))}${row(tx("k46bddf94baac"), money(fee + f.extra + f.overtime))}${row(tx("k139633a6b016"), money(f.money))}${row(tx("k5d44ad2ebd1b"), money(f.remainingValue))}</div>
 <div>${products.map((x, j) => row(t(x) + tx("k40d1aff4056a"), f.left[j])).join('')}${Object.entries(
   f.reasons,
 )
   .map(([k, v]) => row(reasons()[k], v))
   .join('')}</div></div>
 <p class="note">${tx("kae10d2743643")}</p>
 <label class="field"><span>${tx("kffdb24b6a702")}</span><textarea rows="2" id="memo" maxlength="180">${esc(s.note)}</textarea></label>${btn('_export', tx("k39dd45f4d229"), 'FileDown', 'tinted')}</section>`
}
function audit(filter = 'all') {
  const all = s.runs.map((v) =>
      simulate(v)
        .receipts.slice()
        .sort((a, b) => a.id - b.id),
    ),
    rs = all[record],
    other = all[1 - record]
  const diff = (u) => other && (other[u.id - 1].reason !== u.reason || other[u.id - 1].amount !== u.amount)
  const rows = rs.filter((u) => filter === 'all' || (filter === 'changed' ? diff(u) : u.reason === filter))
  modal(
    tx("kbf0fae3a3365") + ' ' + letters[record],
    `<div class="stack">${select('filter', tx("k78bcf3ef9b81"), [['all', tx("k9194dffe6ada")], ...Object.entries(reasons()), ...(other ? [['changed', tx("kf6b141e8101c")]] : [])], filter)}<p class="note">${tx("kd109a8213df0")}</p>
 <div class="transactions">${
   rows
     .map(
       (
         u,
       ) => `<details class="entry"><summary><b>#${u.id}</b><span>${timestamp(u.at)}</span><strong>${t(products[u.kind])}</strong><span>${u.reason === 'paid' ? money(u.amount) : reasons()[u.reason]}</span></summary><div>
 ${row(tx("k4e0547ec3117"), money(u.offer) + ' / ' + money(u.cap))}
 ${row(tx("k32527c6b997f"), u.out - u.at + ' / ' + u.wait)}
 ${row(tx("k0b8d79e89935"), timestamp(u.out))}
 ${u.ready ? row(tx("k45e4849cb2be"), timestamp(u.ready)) : ''}
 ${other ? row(tx("kf5f78cd086fa"), reasons()[other[u.id - 1].reason] + ' · ' + money(other[u.id - 1].amount)) : ''}
 </div></details>`,
     )
     .join('') || tx("k2327d3d8a8f5")
 }</div></div>`,
    true,
  )
  $('#filter').onchange = (e) => audit(e.target.value)
}
function exportRows() {
  csv('DD365-028', [
    [
      'round',
      'seed',
      'scenario',
      'decision',
      'id',
      'arrive',
      'product',
      'quote',
      'max',
      'tolerance',
      'out',
      'collected',
      'result',
      'received',
      'goodsCost',
    ],
    ...s.runs.flatMap((p, i) =>
      simulate(p).receipts.map((u) => [
        letters[i],
        p.seed,
        t(scenes[p.scene]),
        t(choices[p.decision]),
        u.id,
        timestamp(u.at),
        t(products[u.kind]),
        u.offer,
        u.cap,
        u.wait,
        timestamp(u.out),
        u.ready ? timestamp(u.ready) : '',
        reasons()[u.reason],
        u.amount,
        u.amount ? cost[u.kind] : 0,
      ]),
    ),
  ])
}
function render(k) {
  return k === 'open' ? shop() : k === 'live' ? live() : timeline()
}
function launch() {
  if (!readyToOpen()) {
    const hint = $('.totalBar [role="alert"]')
    toast(
      hint?.textContent || tx("k69eefc26b622"),
    )
    const control = hint || $('#singleChange') || $('.planBox')
    control?.scrollIntoView({ block: 'center' })
    return
  }
  game = simulate(s.plan)
  clock = 0
  started = running = true
  decisionMade = s.runs.length > 0
  incident = false
  show('live', true)
}
function finish() {
  started = running = incident = false
  s.runs.push(copy(s.plan))
  record = s.runs.length - 1
  show('ledger', true)
}
function advance(next) {
  const frame = Math.floor(clock)
  advanceSimulation(next)
  // A live run changes even without a click. Persist the same whole frames as the file.
  if (!started || Math.floor(clock) !== frame || incident) window.dispatchEvent(new Event('dd365:work-change'))
}
function advanceSimulation(next) {
  if (!decisionMade && next >= EVENT) {
    incident = true
    running = false
    clock = EVENT - 1
    show('live')
    $('.eventBox').scrollIntoView({ block: 'nearest' })
    return
  }
  if (next >= ending()) {
    clock = ending()
    finish()
    return
  }
  clock = next
}
function drawStats() {
  const f = game.frames[Math.floor(clock)]
  ;[f.till.length, f.pending, money(f.revenue), f.lost].forEach((k, i) => ($('#till' + i).textContent = k))
  $('#timeCode').textContent = timestamp(f.tick)
  $('#clock').value = String(f.tick)
  if (!$('#lines')) return
  const el = $('#lines')
  spark(el.getContext('2d'), el.width, el.height, game, f.tick)
  $('#liveStatus').innerHTML =
    row(tx("ke07659394658"), money(f.money)) +
    row(tx("kf9415ee024bb"), f.left.join(' / ')) +
    row(tx("ke6ad1a606e11"), f.paid + ' / ' + f.arrived) +
    row(tx("kecece2c12951"), t(roles[options.worker.indexOf(f.worker)]))
  const u = game.receipts.filter((x) => x.out <= f.tick).at(-1)
  $('[data-act="trace"]').disabled = !u
  $('#latest').textContent = u
    ? '#' +
      u.id +
      ' · ' +
      t(products[u.kind]) +
      ' · ' +
      (u.amount ? '+' + money(u.amount) : reasons()[u.reason])
    : tx("k52823d5d6d7a")
}
function mount(k) {
  if (k === 'ledger') {
    const games = s.runs.map(simulate)
    const scale = scales(games)
    $$('.historyPlot').forEach((el, i) => {
      const g = games[i]
      spark(el.getContext('2d'), el.width, el.height, g, g.frames.length - 1, scale)
    })
    listen($('#memo'), 'input', (e) => (s.note = e.target.value))
    return
  }
  if (k === 'open') {
    listen($('#singleChange'), 'change', (e) => {
      planChange = e.target.value
      s.plan = copy(s.runs[0])
      show()
    })
  }
  const el = $('#street'),
    preview = k === 'open',
    tape = preview ? simulate(canOpen(s.plan) ? s.plan : create()) : game
  let raf,
    last = performance.now(),
    step = -1,
    prev = 0
  const paint = (ms) => {
    if (!el.isConnected) return
    const f = preview ? 0 : clock
    const ctx = fit(el, el.clientWidth, el.clientHeight, Math.min(2, devicePixelRatio))
    drawWorld(
      ctx,
      el.clientWidth,
      el.clientHeight,
      tape,
      f,
      s.plan,
      reduced() ? 0 : ms,
      preview,
      preview && !locked('front'),
    )
    if (!preview && step !== Math.floor(clock)) {
      step = Math.floor(clock)
      drawStats()
    }
  }
  const frame = (ms) => {
    if (!el.isConnected) return
    if (!preview && running && !$('#sheet').open && !document.hidden)
      advance(clock + Math.max(0, Math.min(0.1, (ms - last) / 1000)) * 3.2 * speed)
    if (!el.isConnected) return
    last = ms
    if ((running || preview) && ms - prev >= (reduced() ? 250 : 38)) {
      paint(ms)
      prev = ms
    }
    if ((preview && !reduced()) || running) raf = requestAnimationFrame(frame)
  }
  let repaint
  resize(el.parentElement, () => {
    if (repaint) cancelAnimationFrame(repaint)
    repaint = requestAnimationFrame(paint)
  })
  paint(performance.now())
  worldReady.then(() => {
    if (!el.isConnected) return
    $$('.productIcon').forEach((can, j) => toy(can.getContext('2d'), j, 109, 107, 179))
    paint(performance.now())
  })
  cleanup(() => cancelAnimationFrame(repaint))
  raf = requestAnimationFrame(frame)
  cleanup(() => cancelAnimationFrame(raf))
  if (!preview) {
    const chart = $('#lines')
    listen(chart, 'pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0) return
      const dial = $('#clock')
      const box = chart.getBoundingClientRect()
      const x = ((e.clientX - box.left) * chart.width) / box.width
      const t = scales([game], Math.floor(clock)).end
      dial.value = Math.round(((x - 31) * t) / (chart.width - 45))
      dial.dispatchEvent(new Event('input', { bubbles: true }))
    })
    listen($('#clock'), 'input', (e) => {
      running = false
      clock = +e.target.value
      paint(performance.now())
      const b = $('[data-act="pause"]')
      b.innerHTML = icon('Play') + tx("kee46ab7b757d")
    })
    listen(document, 'visibilitychange', () => (last = performance.now()))
  }
}

function pair() {
  s.plan = copy(s.runs[0])
  s.runs = s.runs.slice(0, 1)
  planChange = 'decision'
  record = 0
  game = null
  clock = 0
  running = started = decisionMade = incident = false
  show('open', true)
}
function scenario() {
  modal(
    tx("k6b883806b19a"),
    `<div class="stack">
 ${select(
   'event',
   tx("k626ef7831c72"),
   scenes.map((v, i) => [i, t(v)]),
   s.plan.scene,
 )}
 <label class="field"><span>${tx("k2e7e71888de4")}</span><input type="number" inputmode="numeric" min="1" max="99" id="seed" value="${s.plan.seed}"></label><p class="note">${tx("ka963fcc57ca0")}</p><p id="seedError" role="alert"></p>${btn('apply', tx("ka50e3cdf7646"), 'Check', 'solid')}</div>`,
  )
}
function recentPurchase() {
  const u = game.receipts.filter((x) => x.out <= Math.floor(clock)).at(-1)
  if (!u) return
  const detail = u.reason === 'paid' ? tx("k07b0784c556b") : reasons()[u.reason]
  modal(
    tx("kbf9e7e3f4184") + ' #' + u.id + ' · ' + detail,
    `<div class="receiptSlip stack"><div class="row between"><strong>${t(products[u.kind])}</strong><strong>${money(u.amount)}</strong></div>
 ${row(tx("k7ad3cae42252"), timestamp(u.at))}
 ${row(tx("keafda0f94494"), money(u.offer))}
 ${row(tx("kd905c5f51501"), money(u.cap))}
 ${row(tx("k90e28e856be0"), u.out - u.at + ' / ' + u.wait)}
 ${row(tx("k0b8d79e89935"), timestamp(u.out))}
 ${u.reason === 'paid' ? row(tx("k45e4849cb2be"), u.ready <= clock ? timestamp(u.ready) : tx("k851690ad9983")) : ''}
 <p class="note">${tx("k495d851c137a")}</p></div>`,
  )
}
function action(a, n, rest) {
  if (a === 'tune' && !locked(n)) tunable(n)
  if (a === 'commit' && !locked(n)) {
    const v = $('#scale')
    if (v && v.checkValidity()) {
      s.plan[n.slice(0, -1)][+n.at(-1)] = +v.value
      show()
    }
  }
  if (a === 'shelf' && !locked('front')) {
    s.plan.front = +n
    show()
    toast(t(products[+n]) + ' · ' + tx("ka8634ced1943"))
  }
  if (a === 'trace' && game) recentPurchase()
  if (a === 'adjust' && !locked(n)) {
    const key = n.slice(0, -1),
      i = +n.at(-1)
    s.plan[key][i] += +rest[0]
    show()
  }
  if (a === 'worker' || a === 'front' || a === 'policy') {
    const k = a === 'policy' ? 'decision' : a
    if (!locked(k)) {
      s.plan[k] = k === 'worker' ? n : +n
      show()
    }
  }
  if (a === 'scenario') scenario()
  if (a === 'apply') {
    const seed = $('#seed').valueAsNumber
    if (!Number.isInteger(seed) || seed < 1 || seed > 99) {
      $('#seedError').textContent = tx("k08be8e3cf7a5")
      return
    }
    s.plan.seed = seed
    s.plan.scene = +$('#event').value
    show()
  }
  if (a === 'open') launch()
  if (a === 'pause') {
    running = !running
    show()
  }
  if (a === 'fast') {
    speed = speed === 1 ? 2 : speed === 2 ? 4 : 1
    show()
  }
  if (a === 'advance') advance(decisionMade ? ending() : EVENT)
  if (a === 'decide' && incident) {
    s.plan.decision = +n
    game = simulate(s.plan)
    incident = false
    decisionMade = running = true
    clock = EVENT
    show('live', true)
  }
  if (a === 'pair') {
    if (s.runs.length === 2)
      confirm(
        tx("k3cf97fb1a56e"),
        tx("k1ce73f1eaa66"),
        'confirmPair',
        tx("kabe014ab4d1c"),
      )
    else pair()
  }
  if (a === 'confirmPair') pair()
  if (a === 'back') {
    s.plan = copy(s.runs[0])
    planChange = ''
    show('ledger', true)
  }
  if (a === 'audit') audit()
  if (a === 'showLedger') {
    record = +n
    show()
    $('#ledger').scrollIntoView({ block: 'start' })
  }
  if (a === 'csv') exportRows()
  if (a === 'restart')
    confirm(
      tx("kfaef2ac2e811"),
      tx("k153126b903e0"),
      'fresh',
      tx("k03337429f657"),
    )
  if (a === 'fresh') {
    reset()
    show('open', true)
  }
}
function before(k) {
  if (k === page()) return true
  if (started) {
    toast(tx("k60a3f22e72b0"))
    return false
  }
  if (k === 'live') {
    if (page() === 'open') launch()
    else if (page() === 'ledger') action('showLedger', record)
    return false
  }
  if (k === 'ledger' && !s.runs.length) {
    toast(tx("kf8c6b293dd27"))
    return false
  }
  if (k === 'open' && s.runs.length) {
    action('pair')
    return false
  }
  return true
}
function output() {
  const active = started && game,
    has = s.runs.length > 0
  const table = s.runs.map((p, j) => {
    const f = score(p)
    return [
      letters[j] + ' · ' + t(choices[p.decision]),
      tx("k8a9bd6a75a63") +
        money(f.revenue) +
        tx("k5b70bad7a35c") +
        money(f.money) +
        tx("kb069b420d806") +
        money(f.remainingValue) +
        tx("k6cfe897cc45d") +
        money(f.profit) +
        '\n' +
        tx("k15b6f21490cb") +
        f.paid +
        ' / ' +
        f.lost +
        tx("kb805f141fcc2") +
        money(f.overtime),
    ]
  })
  if (s.runs.length === 2) {
    const key = delta(...s.runs)[0]
    table.push([labels()[key], data(s.runs[0], key) + ' → ' + data(s.runs[1], key)])
  }
  if (!has || active)
    table.push([
      tx("k14e9fb7fd2b6"),
      products.map((a, i) => t(a) + ' × ' + s.plan.stock[i] + '　' + money(s.plan.price[i])).join('　'),
    ])
  if (s.note) table.push([tx("k88a289727a88"), s.note])
  const g = game || (canOpen(s.plan) ? simulate(s.plan) : simulate(create()))
  return poster({
    heading: has && !active ? tx("k9adbe484ddc6") : tx("k793418a02201"),
    tag: t(scene()) + '  /  #' + s.plan.seed + '   ·   ' + tx("kd57a40fed256") + ' $300',
    color: '#913835',
    height: 600,
    art(c, w, h) {
      c.save()
      drawWorld(c, w * 0.71, h, g, active ? clock : 0, has && !active ? s.runs[record] : s.plan, 0, !active)
      c.restore()
      const p = has && !active ? s.runs[record] : s.plan
      for (let i = 0; i < 2; i++) {
        const x = w * 0.85,
          y = 112 + i * 248
        toy(c, i, x, y, 144)
        text(c, t(products[i]), x, y + 120, 27, '#702821', 730, 'center', w * 0.26)
        text(c, p.stock[i] + ' × ' + money(p.price[i]), x, y + 161, 25, '#2b3652', 600, 'center')
      }
    },
    rows: table,
    credit: tx("ka102fa37caa5"),
  })
}
function reset() {
  s = initial()
  game = null
  clock = record = 0
  started = running = incident = decisionMade = false
  planChange = ''
  speed = 1
}
function save() {
  return { ...s, live: started ? { at: Math.floor(clock), decided: decisionMade, incident } : null }
}
function validate(v) {
  const state = clean(v)
  if (!state) return null
  const live = v.live
  if (live !== null && live !== undefined) {
    if (
      !canOpen(v.plan) ||
      state.runs.length === 2 ||
      typeof live.decided !== 'boolean' ||
      typeof live.incident !== 'boolean' ||
      !Number.isInteger(live.at) ||
      live.at < 0 ||
      live.at >= simulate(state.plan).frames.length
    )
      return null
    if (
      (live.incident && (live.decided || live.at !== EVENT - 1)) ||
      (!live.decided && live.at >= EVENT) ||
      (state.runs.length === 1 && (!live.decided || delta(state.plan, state.runs[0]).length !== 1))
    )
      return null
  }
  return { state, live }
}
function load({ state, live }) {
  reset()
  s = state
  record = Math.max(0, s.runs.length - 1)
  if (live) {
    game = simulate(s.plan)
    started = true
    clock = live.at
    decisionMade = live.decided
    incident = live.incident
    return 'live'
  }
  if (s.runs.length === 1 && delta(s.plan, s.runs[0]).length === 1) {
    planChange = delta(s.plan, s.runs[0])[0]
    return 'open'
  }
  return s.runs.length ? 'ledger' : 'open'
}
function help() {
  return {
    intro: tx("k6f151fa02069"),
    steps: [
      [
        tx("k6f0183743df1"),
        tx("k46ef3ea2c6a2"),
      ],
      [
        tx("k788b41324dba"),
        tx("k45df9291b3f6"),
      ],
      [
        tx("k618027275ecd"),
        tx("k80d89bc68e0e"),
      ],
    ],
    limit: tx("k36e345025103"),
    sources: [
      ['食環署｜2027 年宵市場與搭建期', 'https://www.fehd.gov.hk/tc_chi/events/cnyf2027/'],
      [
        '香港教育大學｜2025 學生市集案例',
        'https://www.eduhk.hk/zht/press-releases/eduhk-holds-2025-student-fair-eduhk-lunar-new-year-fair-promoting-entrepreneurial-and-innovative-spirit-among-local-students',
      ],
    ],
    credit: tx("k009af7b4d183"),
  }
}
run({
  nextLesson,
  start: 'open',
  icon: 'Store',
  tabs: () => [
    ['open', tx("k433957b37bc2"), started ? 'LockKeyhole' : 'ShoppingBasket'],
    [
      'live',
      page() === 'ledger' ? tx("k277c67bf5b88") : tx("k7ff4b364d946"),
      page() === 'ledger' ? 'ClipboardList' : page() === 'open' && !readyToOpen() ? 'LockKeyhole' : 'Store',
    ],
    ['ledger', tx("k33ad0a11e4ad"), !s.runs.length || started ? 'LockKeyhole' : 'ReceiptText'],
  ],
  render,
  action,
  mount,
  before,
  save,
  validate,
  load,
  reset,
  help,
  output,
})
