import { initializeGuard, patrol, distract, stagger } from './patrol.js'
import { stridePerMetre } from './nagi-pose.js'
import { player as p, move, doorState, byDoor, toggleDoor, teleport, floorHeight } from './navigation.js'
import { path, worldPoint } from './approach-plan.js'
import { watchDoor, byWatchDoor, toggleWatchDoor } from './watch-plan.js'
import {
  axis,
  junction,
  gate,
  gateSide,
  doubleDoor,
  toggleGate,
  jailAngle,
  jailPoint,
  jailLocal,
  passageX,
  foot,
  elbow,
} from './descent-plan.js'
import { jailY, door, cells, prisonRoom } from './cellar-plan.js'
import { under, beam, insideCrate, clear, angle, distance } from './field.js'
const pt = ([x, z]) => ({ x, z, floor: floorHeight(x, z) })
const jail = (u, v) => pt(jailPoint(u, v))
const front = cells[3].opening
const rescuePoint = jail(front.x, -45.76),
  friendStart = jail(front.x, -47.2)
const well = pt(worldPoint(2.02, 45.91))
export const route = [
  well,
  ...path.slice(1).map(pt),
  jail(3.5, -43.2),
  jail(10.8, -43.2),
  jail(front.x, -43.2),
  rescuePoint,
]
const locations = [
  '井戸前',
  '城門前',
  '門前の石段',
  'くぐり戸',
  '八角堂',
  '水鉢の左',
  '水鉢の左',
  '石のアーチ',
  '中庭へ',
  '中庭へ',
  '西回廊',
  '西回廊',
  '北西の角',
  '北回廊',
  '両開き扉',
  '北の扉',
  '柱廊の分岐',
  '左階段',
  '踊り場',
  '階段の下',
  'アーチ窓',
  ...Array(9).fill('地下通路'),
  '牢の入口',
  '看守の机',
  '格子の前',
  '四番の牢',
  'ナギ',
]
export const guards = [],
  items = [],
  nagi = {}
export const run = { mode: 'start', assist: false }
let trail = [],
  save,
  stamp = 0
const pose = (a) => ({ x: a.x, z: a.z, floor: a.floor, yaw: a.yaw, low: a.low })
function createGuards() {
  guards.length = 0
  function add(name, a, b, pos, speed, wait, radius, fov, kind) {
    const g = {
      name,
      a,
      b,
      pos,
      dir: 1,
      speed,
      wait,
      radius,
      half: (fov * Math.PI) / 360,
      kind,
      yaw: angle(a, b),
      rest: 0,
      stride: 0,
      walking: false,
    }
    Object.assign(g, { x: a.x + (b.x - a.x) * pos, z: a.z + (b.z - a.z) * pos, floor: a.floor })
    initializeGuard(g)
    guards.push(g)
  }
  add('西の巡回兵', pt([-11.82, 11.4]), pt([-11.82, -14.8]), 0.2, 1.3, 2.1, 12.6, 114, 0)
  add('中庭の遊撃兵', pt([8.26, -14.45]), pt([8.26, 13.5]), 0.38, 1.94, 0.8, 15, 120, 1)
  add('北扉の番兵', pt([5.94, -19.32]), pt([6.94, -19.32]), 0, 0, 0, 13.2, 116, 2)
  add('柱廊の巡回兵', pt([axis, -25.2]), pt([axis, -31.75]), 0.76, 1.05, 2.4, 10.2, 120, 3)
  add('看守', jail(5, -43.14), jail(17.98, -43.14), 0.8, 1.03, 3.1, 11.8, 118, 4)
  if (run.back)
    for (const g of guards)
      if (g.speed) {
        g.dir = -1
        g.yaw += Math.PI
        g.gaze = g.yaw
      }
}
export function tell(text, sec = 3) {
  run.notice = text
  run.ttl = sec
}
// The saved pose is a nearby hiding place, independent of where the
// checkpoint was triggered. Low cover only works if both actors crouch.
function snap(id, at, next, label, low = false) {
  if (id <= run.check) return
  run.check = id
  save = {
    id,
    at,
    next,
    label,
    low,
    back: run.back,
    charge: run.charge,
    bells: run.bells,
    used: items.map((i) => i.used),
  }
  if (id) tell('記録　' + label, 2)
}
function restore() {
  const { at, next, back, id, low } = save
  const below = id === 4 || id === 5 || id === 6
  teleport({
    ...at,
    level: below ? 0 : id === 2 || id === 3 || id === 7 ? 5 : 1,
    yaw: angle(at, next),
    pitch: -0.062,
  })
  if (id === 5 || id === 6) {
    doorState.open = true
    doorState.progress = 1
  }
  if (back) {
    doubleDoor.open = true
    doubleDoor.progress = 1
  }
  Object.assign(run, {
    mode: 'play',
    back,
    crouch: low,
    eye: Number(low),
    bells: save.bells,
    charge: save.charge,
    check: id,
    hold: false,
    ttl: 0,
    clue: '',
    near: null,
    watch: null,
    alert: 0,
    grace: id ? 1.65 : 0,
    instant: true,
  })
  Object.assign(nagi, back ? pose(p) : friendStart, {
    rescuedAt: null,
    yaw: -jailAngle + Math.PI,
    low: back && low,
    stride: 0,
    walking: false,
  })
  trail = []
  items.forEach((x, i) => (x.used = save.used[i]))
  createGuards()
  stamp = 0
}
export function reset() {
  Object.assign(run, {
    reason: '',
    lowGate: false,
    mode: 'start',
    check: -1,
    seconds: 0,
    back: false,
    charge: 1,
    bells: 0,
    escapes: 0,
    retries: 0,
    diversions: 0,
    seen: 0,
  })
  items.splice(
    0,
    items.length,
    { ...pt([-11.83, 14.96]), used: false },
    { ...pt([axis, -23.42]), used: false },
  )
  snap(0, route[2], route[3], '城門前')
  restore()
  run.mode = 'start'
}
export function restart() {
  run.retries++
  restore()
  tell(save.label + 'から再開')
}
export function checkpoint() {
  return save.label
}
export function crouch() {
  if (under(p.x, p.z, 0.08) && run.crouch) {
    tell('梁を抜けるまでは低い姿勢で', 1.6)
    return
  }
  run.crouch = !run.crouch
}
export function wait() {
  if (!run.back) return
  run.hold = !run.hold
  tell(run.hold ? 'ナギがここで待つ' : 'ナギが合流する', 1.7)
}
export function lure() {
  if (!run.bells) {
    tell('小鈴を持っていない', 1.7)
    return
  }
  const g = guards
    .filter(
      (g) =>
        !g.stun &&
        !g.divert &&
        g.alert < 0.48 &&
        distance(p, g) < 12 &&
        Math.abs(g.floor - p.floor) < 1.15 &&
        clear(p, g),
    )
    .sort((a, b) => distance(p, a) - distance(p, b))[0]
  if (!g) {
    tell('近くに誘える相手がいない', 1.8)
    return
  }
  distract(g, p)
  run.bells--
  run.diversions++
  tell(g.name + 'の近くで小鈴が鳴った', 2)
}
function allowed(x, z, y) {
  if (insideCrate(x, z, y)) return false
  for (const g of guards) {
    if (g.stun || Math.abs(g.floor - y) > 1) continue
    const d = Math.hypot(x - g.x, z - g.z)
    if (d < 0.57 && d < distance(p, g)) return false
  }
  if (under(x, z) && !run.crouch) return false
  if (!run.back && y < -3.6 && x < -22) {
    const [u, v] = jailLocal(x, z)
    if (Math.abs(u - front.x) < 1.2 && v < front.z + 0.27) return false
  }
  return true
}
export function motion(dx, dz) {
  move(dx, dz, allowed)
}
function action() {
  const near = guards.find(
    (g) => g.alert > 0.02 && distance(p, g) < 2.12 && !g.stun && clear(p, g, run.crouch),
  )
  if (near && run.charge) return ['escape', '押し返す', near]
  if (!run.back && distance(p, rescuePoint) < 1.68 && Math.abs(jailLocal(p.x, p.z)[0] - front.x) < 1.35)
    return ['save', 'ナギを救出']
  if (!doubleDoor.open && gateSide(p) && p.z > gate.z) return ['gate', '北の扉を開く']
  if (!doorState.open && byDoor() && p.floor < -3.5) return ['door', '牢の扉を開く']
  if (!watchDoor.open && byWatchDoor(p)) return ['watch', '監視室を開く']
  return null
}
export function interact() {
  const a = action()
  if (!a) return
  switch (a[0]) {
    case 'gate':
      if (!toggleGate(p)) tell('扉から半歩離れる', 1)
      break
    case 'door':
      if (!toggleDoor()) tell('扉から半歩離れる', 1)
      break
    case 'watch':
      if (!toggleWatchDoor(p)) tell('扉から半歩離れる', 1)
      break
    case 'escape':
      stagger(a[2])
      run.charge = 0
      run.escapes++
      tell('道が空いた。今のうちに移動', 2.2)
      break
    case 'save':
      run.back = true
      run.charge = 1
      run.hold = false
      Object.assign(nagi, friendStart, { yaw: Math.PI - jailAngle, low: false, rescuedAt: run.seconds })
      trail = [{ ...jail(front.x, -46.4), low: false }, pose(p)]
      // Face the clear lane along the grilles, tucked behind the low cargo.
      snap(5, rescuePoint, jail(3.04, -45.76), '四番の牢', true)
      tell('ナギを救出。二人で井戸へ戻る', 4)
  }
}
export function guide(a = p) {
  let least = 1e9,
    idx = 0,
    progress = 0
  for (let i = 0; i < route.length - 1; i++) {
    const s = route[i],
      e = route[i + 1],
      dx = e.x - s.x,
      dz = e.z - s.z
    const f = Math.min(1, Math.max(0, ((a.x - s.x) * dx + (a.z - s.z) * dz) / (dx * dx + dz * dz)))
    const dist = Math.hypot(a.x - s.x - f * dx, a.z - s.z - f * dz)
    if (dist < least) {
      least = dist
      idx = i
      progress = i + f
    }
  }
  const inc = run.back ? -1 : 1
  let j = run.back ? idx : idx + 1
  while (route[j + inc] && distance(a, route[j]) < 1.08) j += inc
  if (a.z > -21.3 && a.x > -10.8 && a.x < 14 && a.z < 18.2) {
    j = run.back ? 11 : 13
    if (a.z < -18) {
      if (run.back) j = 12
      else if (Math.abs(a.x - axis) < 1.42) j = 15
    }
  }
  return { progress, target: route[j], name: locations[j], id: j }
}
export function goal() {
  if (!run.back)
    return run.check >= 4
      ? '四番の牢でナギを救出'
      : run.check === 3
        ? '地下通路から牢へ'
        : run.check === 2
          ? '柱廊の先を左へ'
          : run.check === 1
            ? '北回廊の扉へ'
            : '大門から城内へ'
  return run.check < 6
    ? 'ナギと牢を出る'
    : run.check === 6
      ? '通路を戻り階段へ'
      : run.check === 7
        ? '北の扉から中庭へ'
        : run.check === 8
          ? '南西の大門へ'
          : '井戸で合流'
}
function milestones() {
  const x = p.x,
    z = p.z
  if (!run.back) {
    if (x > -13.05 && z > 0) snap(1, route[10], route[11], '西回廊入口')
    // Just inside the double door, behind the first stone pier.
    if (doubleDoor.open && z < -23 && x > 0)
      snap(2, pt([axis - 1.8, -23.24]), pt([axis, -23.5]), '北の扉', true)
    if (x < foot + 0.34 && p.floor < -3.4) snap(3, route[19], route[20], '階段下')
    if (distance(p, route[30]) < 3.2) snap(4, route[30], route[31], '牢の入口')
  } else {
    if (
      prisonRoom(p.x, p.z) &&
      distance(p, route[30]) < 3.2 &&
      jailLocal(p.x, p.z)[0] < 1.41 &&
      distance(p, nagi) < 3.2
    )
      snap(6, jail(passageX, door.z + 1.7), route[29], '地下通路')
    if (x > foot - 0.27 && x < foot + 3 && Math.abs(z - junction) < 1 && distance(p, nagi) < 3.2)
      snap(7, route[19], route[18], '帰りの階段')
    // Clear the open doorway's sightline and face west behind the crates.
    if (x > 0 && z > -22 && z < -18 && distance(p, nagi) < 3.2)
      snap(8, pt([-1.22, route[12].z]), route[12], '北回廊', true)
    if (distance(p, route[11]) < 4.3 && distance(p, nagi) < 3.2) snap(9, route[10], route[9], '西回廊出口')
    if (distance(p, well) < 1.42 && distance(nagi, well) < 2.12) run.mode = 'won'
  }
}

function follow(dt, walked) {
  if (!run.back) return
  const last = trail.at(-1) ?? nagi
  if (distance(last, p) > 0.079 || last.low !== run.crouch) trail.push({ ...pose(p), low: run.crouch })
  nagi.walking = false
  if (run.hold) return
  const gap = distance(p, nagi),
    followNow = gap > 1.24 || trail.length > 18 || (!walked && stamp > 0.6 && gap > 0.93)
  if (!followNow) {
    nagi.low = run.crouch || under(nagi.x, nagi.z)
    return
  }
  let budget = dt * (gap > 2.8 ? 4.4 : 3.36)
  while (trail.length && budget > 0) {
    const dst = trail[0],
      d = distance(nagi, dst)
    if (d > 0.001) {
      const f = Math.min(budget / d, 1)
      nagi.yaw = angle(nagi, dst)
      nagi.low = dst.low || under(nagi.x, nagi.z)
      for (const k of ['x', 'z', 'floor']) nagi[k] += (dst[k] - nagi[k]) * f
      nagi.stride += Math.min(budget, d) * stridePerMetre
      nagi.walking = true
    }
    if (d <= budget) trail.shift()
    budget -= d
    if (trail.length < 12 && distance(p, nagi) < 0.87) break
  }
}
export function tick(dt, walked) {
  if (run.mode !== 'play') return
  run.seconds += dt
  run.ttl -= dt
  run.grace = Math.max(0, run.grace - dt)
  stamp = walked > 0 ? 0 : stamp + dt
  run.eye += ((run.crouch ? 1 : 0) - run.eye) * (1 - Math.exp(-dt * 15))
  follow(dt, walked)
  for (const i of items)
    if (!i.used && distance(p, i) < 1.12) {
      run.bells++
      i.used = true
      tell('小鈴を拾った　·　近くの敵の気を引ける')
    }
  run.watch = null
  run.alert = 0
  for (const g of guards) {
    patrol(g, dt, run, p, nagi, guards, walked > dt * 0.42)
    if (g.alert > run.alert) {
      run.alert = g.alert
      run.watch = g
    }
    if (run.mode === 'lost') break
  }
  if (run.mode !== 'play') return
  milestones()
  run.near = action()
  run.lowGate = distance(beam, p) < 2.55
}
reset()
