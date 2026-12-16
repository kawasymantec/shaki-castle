import { test } from './navigation.js'
import { angle, distance, wrap, clear, insideCrate } from './field.js'

const clamp = (n, a, b) => Math.max(a, Math.min(n, b))
const pos = (a) => ({ x: a.x, z: a.z, floor: a.floor })
const facing = (g, a) => Math.abs(wrap(angle(g, a) - g.yaw))
const stepTo = (g, yaw, maxTurn) => (g.yaw += clamp(wrap(yaw - g.yaw), -maxTurn, maxTurn))
const orient = (g, a, dt, fast = false) => stepTo(g, angle(g, a), dt * (fast ? 5.7 : 3.15))
const point = (a, yaw, d) => ({ x: a.x + d * Math.sin(yaw), z: a.z - d * Math.cos(yaw) })
const enter = (g, a) => {
  const h = test(a.x, a.z, g.floor)
  if (h === undefined || insideCrate(a.x, a.z, h) || Math.abs(h - g.a.floor) > 0.62) return false
  a.floor = h
  return true
}
// Walk the actual floor. Short searches use a bounded local route, calculated
// only when a guard leaves the beat, has to go around cover, or goes home.
function segment(g, to) {
  const n = Math.ceil(distance(g, to) / 0.118)
  let a = g
  for (let i = 1; i <= n; i++) {
    const b = { x: g.x + ((to.x - g.x) * i) / n, z: g.z + ((to.z - g.z) * i) / n }
    if (!enter({ a: g.a, floor: a.floor }, b)) return false
    a = b
  }
  return true
}
function path(g, to) {
  if (segment(g, to)) return [to]
  const seen = new Set([0])
  let best = { ...pos(g), a: g.a, i: 0, j: 0, d: distance(g, to), len: 0, cost: 0 },
    open = [best]
  for (let k = 0; open.length && k < 440; k++) {
    let index = 0
    for (let i = 1; i < open.length; i++) if (open[i].cost < open[index].cost) index = i
    const cur = open[index]
    open[index] = open[open.length - 1]
    open.pop()
    if (cur.d < best.d) best = cur
    if (cur.d < 0.45 && segment(cur, to)) {
      best = { ...to, parent: cur }
      break
    }
    for (let dx = -1; dx <= 1; dx++)
      for (let dz = -1; dz <= 1; dz++) {
        const i = cur.i + dx,
          j = cur.j + dz,
          key = i + 256 * j
        if (seen.has(key)) continue
        const q = { x: g.x + 0.3 * i, z: g.z + 0.3 * j, i, j, a: g.a, parent: cur }
        if (!enter(cur, q) || !segment(cur, q)) continue
        seen.add(key)
        q.d = distance(q, to)
        q.len = cur.len + (dx * dz ? 0.4243 : 0.3)
        q.cost = q.len + 1.1 * q.d
        open.push(q)
      }
  }
  const route = []
  for (let u = best; u.parent; u = u.parent) route.push(pos(u))
  return route.reverse()
}
function advance(g, dst, speed, dt, actors) {
  const d = distance(g, dst)
  if (d < 0.026) return true
  orient(g, dst, dt, g.task !== 'patrol')
  if (facing(g, dst) > 0.44) return false
  const step = Math.min(speed * dt, d)
  const a = point(g, angle(g, dst), step)
  if (!enter(g, a)) return false
  if (
    actors.some(
      (t) => distance(t, a) < 0.56 && Math.abs(t.floor - a.floor) < 1.05 && distance(t, a) < distance(t, g),
    )
  )
    return false
  Object.assign(g, a)
  g.stride += step * 5.02
  g.walking = true
  g.pace = speed
  return d - step < 0.016
}
function followPath(g, dt, speed, actors) {
  if (!g.path.length) return true
  if (advance(g, g.path[0], speed, dt, actors)) g.path.shift()
  return !g.path.length
}
export function initializeGuard(g) {
  Object.assign(g, {
    task: 'patrol',
    head: 0,
    pitch: 0,
    path: [],
    home: null,
    mark: null,
    age: 0,
    seen: 0,
    alert: 0,
    stun: 0,
    divert: 0,
    search: 0,
    relayed: false,
    visibleTarget: '',
    intent: '巡回',
    gaze: g.yaw,
    memory: 0,
    probe: null,
    signal: 0,
    cause: '',
    predicted: null,
    focus: 0,
    inspect: 0,
    pathTimer: 0,
    searchYaw: 0,
    contact: null,
    velocity: { x: 0, z: 0 },
    stride: g.stride || 0,
    pace: 0,
  })
}
export function stagger(g) {
  const at = g.home || pos(g)
  initializeGuard(g)
  g.stun = 4.1
  g.task = 'stunned'
  g.intent = '足止め'
  g.walking = false
  g.home = at
}
function remember(g, at, task, seconds) {
  if (!g.home) g.home = pos(g)
  g.mark = pos(at)
  g.task = task
  g.age = 0
  g.look = distance(g, at) > 0.1 ? angle(g, at) : g.gaze
  g.probe = null
  g.inspect = 0
  g.pathTimer = 0
  g.search = seconds
  g.path = []
  if (task !== 'track') g.path = path(g, g.mark)
}
export function distract(g, p) {
  // A bell lands on the far side of the guard. A pillar or a crate
  // can shorten its throw. Keep perception live while investigating.
  const yaw = angle(g, p) + Math.PI
  let at = pos(g)
  for (let i = 1; i <= 12; i++) {
    const q = point(g, yaw + 0.27, i * 0.25)
    if (!enter(g, q)) break
    at = q
  }
  remember(g, at, 'bait', 4.8)
  g.look = yaw + 0.27
  g.divert = g.search
  g.cause = ''
  g.intent = '物音を確認'
}
function investigate(g, at, fromAlly = false) {
  const strong = g.task === 'track' && g.alert > 0.2
  const predicted = strong ? g.predicted : null
  remember(g, at, 'check', fromAlly ? 5.7 : 5.3)
  g.probe = predicted
  g.memory = Math.max(g.memory, strong ? 11 : 6)
  g.search = Math.max(g.search, distance(g, at) / 1.65 + 3.4)
  g.focus = strong ? 1 : 0
  g.divert = 0
  g.intent = fromAlly ? '応援' : '捜索'
  g.alert = Math.max(g.alert, fromAlly ? 0.18 : 0.1)
}
function backToBeat(g) {
  g.task = 'return'
  g.path = path(g, g.home)
  g.intent = '持ち場へ'
  g.age = g.search = g.divert = 0
  g.mark = null
  g.focus = 0
  g.contact = null
  g.probe = null
}
function beat(g, clock, dt, actors) {
  g.intent = g.kind === 2 ? '見張り' : '巡回'
  if (g.kind === 2) {
    stepTo(g, Math.PI + 1.55 * Math.sin((clock + 1.6) * 0.49), dt * 3.1)
  } else if (g.rest > 0) {
    g.rest = Math.max(0, g.rest - dt)
    const dir = angle(g.a, g.b) + (g.dir < 0 ? Math.PI : 0)
    const offset = g.kind === 4 ? (-Math.PI / 2) * g.dir : g.kind === 3 ? 1.62 : Math.sin(g.rest * 2.8) * 0.6
    stepTo(g, dir + (g.rest > (g.kind === 3 ? 0.14 : 0.7) ? offset : 0), dt * 3.1)
  } else {
    const target = g.dir > 0 ? g.b : g.a
    if (advance(g, target, g.speed, dt, actors)) {
      g.dir *= -1
      g.rest = g.wait
    }
  }
  g.pos = distance(g.a, g) / distance(g.a, g.b)
}
const rad = Math.PI / 180
export const outerAngle = (g) => (g.task === 'track' || g.task === 'check' ? 112 : 103) * rad
// One angle/distance curve for both the radar and the simulation.
export function sightRange(g, low, side = 0) {
  const scan = g.task === 'track' || g.task === 'check'
  const far = g.radius * (low ? 0.79 : 1) * (scan ? 1.12 : 1)
  const rim = outerAngle(g)
  if (side <= g.half) return far
  if (side > rim + 1e-6) return 0
  const near = low ? 3.65 : 4.65
  const t = (side - g.half) / (rim - g.half)
  return near + (far - near) * (1 - t * t)
}
export function observe(g, target, low, moving) {
  const d = distance(g, target)
  if (Math.abs(g.floor - target.floor) > 1.25 || d > sightRange(g, false) + 0.18) return
  const theta = angle(g, target),
    side = Math.abs(wrap(theta - g.gaze))
  const close = d < 1.04
  const noise = moving && !low && d < 3.45
  const sees = close || d <= sightRange(g, low, side)
  if (!sees && !noise) return
  let coverage = sees && clear(g, target, low) ? 1 : 0
  // An exposed shoulder can start a check when the centre is behind
  // a column. A fully concealed player cannot be seen through masonry.
  if (sees && !coverage && d > 0.72) {
    for (const s of [-0.155, 0.155]) {
      const a = { x: target.x + Math.cos(theta) * s, z: target.z + Math.sin(theta) * s, floor: target.floor }
      if (clear(g, a, low)) {
        coverage = 0.48
        break
      }
    }
  }
  if (!coverage) return noise && clear(g, target) ? { target, low, d, score: 0 } : undefined
  const edge = !close && side > g.half
  const evidence = close
    ? 4.4
    : d < 2.2
      ? 3.32
      : d < 5.5
        ? 3.32 - (d - 2.2) * 0.59
        : Math.max(0.53, 1.38 - (d - 5.5) * 0.142)
  const score =
    evidence * coverage * (edge ? 0.52 : 1) * (moving && !close ? 1.12 : 1) * (low && !close ? 0.76 : 1)
  return { target, low, d, score, edge, coverage }
}
function alertAllies(g, guards) {
  // One fixed report. A colleague does not know what happens afterwards.
  let sent = false
  for (const other of guards) {
    if (
      other === g ||
      other.stun ||
      other.divert ||
      other.task !== 'patrol' ||
      distance(g, other) > 13.6 ||
      Math.abs(g.floor - other.floor) > 1 ||
      !clear(g, other)
    )
      continue
    investigate(other, g.mark, true)
    other.cause = '仲間の合図'
    sent = true
  }
  g.signal = sent ? 0.95 : 0
  g.relayed = true
}
function contact(g, lead, dt, run, player, guards, actors) {
  const { target, d, low, score, edge, coverage } = lead
  if (g.task !== 'track' || g.contact !== target) {
    const cue = g.task === 'check' && g.age < 1.35 ? g.cause : ''
    remember(g, target, 'track', 4.3)
    g.velocity = { x: 0, z: 0 }
    g.contact = target
    g.cause = cue || (coverage < 1 ? '物陰の人影' : edge ? '視界の端の人影' : '正面の人影')
    g.seen = 0
  }
  if (dt > 0 && g.seen) {
    for (const k of ['x', 'z']) {
      const v = clamp((target[k] - g.mark[k]) / dt, -3.5, 3.5)
      g.velocity[k] += (v - g.velocity[k]) * (1 - Math.exp(-dt * 13))
    }
  }
  g.mark = pos(target)
  g.look = angle(g, target)
  g.seen += dt
  g.divert = 0
  g.visibleTarget = target === player ? '自分' : 'ナギ'
  const speed = Math.hypot(g.velocity.x, g.velocity.z)
  g.predicted = null
  if (speed > 0.48) {
    const candidate = { ...g.mark }
    for (let i = 0.25; i <= 1.8; i += 0.25) {
      const q = { x: g.mark.x + (g.velocity.x * i) / speed, z: g.mark.z + (g.velocity.z * i) / speed }
      if (!enter(g, q)) break
      Object.assign(candidate, q)
    }
    if (distance(candidate, g.mark) > 0.35) g.predicted = candidate
  }
  g.intent = g.alert > 0.44 ? '追跡' : edge ? '振り向く' : '注視'
  g.pitch = Math.atan2(g.floor - target.floor + (low ? 0.69 : 0.04), Math.max(0.7, d))
  const earlier = g.alert
  const boost = g.memory > 0 && g.seen < 0.6 ? 1.28 : 1
  g.alert = Math.min(1, earlier + dt * score * boost * (run.assist ? 0.55 : 1))
  if (run.grace > 0) g.alert = Math.min(g.alert, 0.56)
  if (earlier < 0.32 && g.alert >= 0.32) run.seen++
  if (g.alert > 0.43 && !g.relayed) alertAllies(g, guards)
  if (g.seen > 0.17 && d > 1.1) {
    g.pathTimer -= dt
    if (g.pathTimer <= 0) {
      g.pathTimer = 0.34
      g.path = segment(g, target) ? [] : path(g, target)
    }
    if (g.path.length) followPath(g, dt, 2.18, actors)
    else if (!advance(g, target, g.kind === 2 ? 1.86 : 2.4, dt, actors) && !g.walking)
      orient(g, target, dt, true)
  } else orient(g, target, dt, true)
  if (g.alert >= 1) {
    run.clue =
      {
        視界の端の人影: '視界の端で人影に気づき、振り向いた。',
        物陰の人影: '物陰からはみ出した体の一部に気づいた。',
        足音: '近くの足音に反応して振り向いた。',
        仲間の合図: '仲間の合図で捜索に加わった。',
        正面の人影: '正面から姿が見えていた。',
      }[g.cause] || ''
    run.reason = g.name + 'に' + (target === player ? '見つかった' : 'ナギが見つかった')
    run.mode = 'lost'
  }
}
function search(g, dt, actors) {
  const bait = g.task === 'bait'
  g.search = Math.max(0, g.search - dt)
  g.divert = bait ? g.search : 0
  if (g.age < 0.24) stepTo(g, g.look, 5.7 * dt)
  else if (followPath(g, dt, bait ? 1.39 : 1.88, actors)) {
    if (g.inspect === 0) {
      g.search = Math.max(g.search, bait ? 1.25 : g.focus ? 3.1 : 2.35)
      g.searchYaw = g.look
    }
    g.inspect += dt
    // Check the direction of travel first. Continue only a short
    // distance beyond the last sighting, then look around the corner.
    if (g.probe && g.inspect > 0.27) {
      g.look = angle(g, g.probe)
      g.path = path(g, g.probe)
      g.probe = null
      g.inspect = 0
      g.intent = '進行方向を確認'
    } else {
      const sweep = bait ? 0.76 : 1.36
      stepTo(g, g.searchYaw + Math.sin(g.inspect * 2.64) * sweep, 3.5 * dt)
    }
  }
  if (g.age > 0.98) g.alert = Math.max(bait ? 0 : 0.09, g.alert - (g.focus ? 0.135 : 0.24) * dt)
  if (!g.search) backToBeat(g)
}
export function patrol(g, dt, run, player, nagi, guards, walking) {
  const actors = run.back ? [player, nagi] : [player]
  g.active = actors.some((a) => distance(g, a) < 32)
  g.age += dt
  g.memory = Math.max(0, g.memory - dt)
  g.signal = Math.max(0, g.signal - dt)
  g.walking = false
  g.pace = 0
  g.visibleTarget = ''
  if (g.stun > 0) {
    g.stun = Math.max(0, g.stun - dt)
    if (!g.stun) backToBeat(g)
    return
  }
  let lead
  if (g.active) {
    lead = observe(g, player, run.crouch, walking)
    if (run.back) {
      const friend = observe(g, nagi, nagi.low, nagi.walking)
      if (friend && (!lead || friend.score > lead.score)) lead = friend
    }
  }
  if (lead?.score) {
    contact(g, lead, dt, run, player, guards, actors)
  } else {
    g.pitch *= Math.exp(-dt * 5)
    g.seen = 0
    if (g.task === 'track') investigate(g, g.mark)
    if (
      lead &&
      (g.task !== 'check' || (g.age > 0.7 && distance(g.mark, lead.target) > 1.2)) &&
      (g.task !== 'bait' || lead.d < 2.65)
    ) {
      investigate(g, lead.target)
      g.cause = '足音'
      g.intent = '足音を確認'
    }
    if (g.task === 'check' || g.task === 'bait') search(g, dt, actors)
    else {
      g.alert = Math.max(0, g.alert - dt * 0.42)
      if (g.task === 'return') {
        if (followPath(g, dt, 1.5, actors)) {
          g.task = 'patrol'
          g.home = null
          g.relayed = false
          g.contact = null
          g.cause = ''
        }
      } else beat(g, run.seconds, dt, actors)
    }
  }
  // Look with the eyes and head before the body has finished turning.
  const turning = g.task === 'track' || (g.task === 'check' && g.age < 0.48)
  const time = run.seconds + g.kind * 1.91
  const gazeTarget = turning
    ? clamp(wrap(g.look - g.yaw), -1, 1)
    : g.walking
      ? 0.21 * Math.sin(time * 1.74) + 0.095 * Math.sin(time * 3.32)
      : 0.21 * Math.sin(time * 2.1)
  g.head += (gazeTarget - g.head) * (1 - Math.exp(-dt * (turning ? 17 : 7)))
  g.gaze = g.yaw + g.head
}
