import { MathUtils } from 'three'
import { angle, wrap } from './field.js'
import { clamp } from './rig.js'

const { smoothstep: rise, damp } = MathUtils
const pulse = (t, a, b, c, d) => rise(t, a, b) * (1 - rise(t, c, d))

// All timings are relative to opening the cell, independent of the frame
// rate, the patrol cycle, and when the player actually looks at Nagi.
export function nagiExpression(g, mission) {
  const t = g.rescuedAt == null ? Infinity : mission.seconds - g.rescuedAt
  const now = mission.seconds
  const danger = Math.max(mission.watch?.visibleTarget ? 0.78 : 0, rise(mission.alert, 0.09, 0.52))
  const safe = 1 - danger
  const notice = pulse(t, 0, 0.16, 0.34, 0.67)
  const exhale = pulse(t, 0.22, 0.58, 0.69, 1.19)
  const catchBreath = pulse(t, 1.54, 1.9, 2.04, 2.52)
  const release = pulse(t, 0.42, 1.06, 2.18, 4.38)
  const warmth = pulse(t, 0.58, 1.22, 2.42, 4.08)
  const nod = pulse(t, 0.62, 1.02, 1.08, 1.68)
  const settled = g.walking ? 0.18 : 0.46 + 0.06 * Math.sin(now * 1.45)
  const calm = mission.back ? 0.035 + (settled - 0.035) * rise(t, 0.42, 1.32) : 0.035
  const cycle = (now + 0.47 * Math.sin(now * 0.48)) % 4.28
  const blink =
    t < 3.5
      ? Math.max(pulse(t, 0.29, 0.382, 0.43, 0.6), pulse(t, 2.63, 2.7, 2.73, 2.86))
      : pulse(cycle, 0.57, 0.65, 0.68, 0.813)
  return {
    smile: (calm + (1 - calm) * release) * safe,
    cheek: (calm * 0.75 + (1 - calm * 0.75) * warmth) * safe,
    brow:
      (mission.back ? 0.16 * (1 - rise(t, 0, 0.22)) : 0.16) +
      0.56 * danger -
      safe * (0.34 * notice + 0.11 * release),
    jaw: safe * (0.25 * notice + 0.85 * exhale + 0.31 * catchBreath) + 0.23 * danger,
    blink,
    nod: safe * (0.119 * nod - 0.039 * notice),
    tilt: safe * 0.066 * warmth,
    breath: safe * (0.62 * notice - 0.84 * exhale + 0.32 * catchBreath),
    glanceDown: safe * pulse(t, 0.26, 0.48, 0.62, 0.89),
    danger,
  }
}

// Aim the eyes before the slower neck. Gaze offsets are measured in mm
// at the cornea. A nearby face needs slightly more convergence.
export function lookAtRescuer(mission, player, gaze) {
  let yaw = 0,
    pitch = 0
  return (g, pose, { bodyYaw, d, bend, walking, dt, fresh }) => {
    const now = mission.seconds
    const target = wrap(angle(g, player) - bodyYaw)
    const eyeHeight = g.floor + 1.553 - 0.418 * bend
    const elevation = Math.atan2(player.floor + 1.64 - mission.eye * 0.69 - eyeHeight, Math.max(d - 0.1, 0.5))
    const engaged = (1 - rise(Math.abs(target), 1.18, 2.4)) * (1 - rise(d, 1.9, 4.8))
    const cycle = (now + 0.35 * Math.sin(now * 0.67)) % 5.64
    const check = pulse(cycle, 0.1, 0.22, 0.73, 0.92) * (1 - pose.cheek) * (1 - pose.danger)
    const scan = 0.24 * check * Math.sin(now * 0.65) + 0.025 * Math.sin(now * 4.19)
    const watcher = mission.watch
    const turn =
      watcher && pose.danger > 0 ? clamp(wrap(angle(g, watcher) - bodyYaw), -0.98, 0.98) * pose.danger : 0
    const focus = engaged * (1 - pose.danger) * (1 - 0.54 * walking)
    const aim = clamp(target, -1.06, 1.06) * focus + scan + turn
    const head = clamp(aim * 0.81 - 0.052 * walking * Math.sin(g.stride), -0.85, 0.85)
    const vertical = clamp(elevation, -0.45, 0.39) * engaged - 0.055 * walking - 0.08 * (1 - engaged)
    const chin = vertical * 0.83 - pose.nod
    yaw = fresh ? head : damp(yaw, head, 6.8, dt)
    pitch = fresh ? chin : damp(pitch, chin, 9, dt)
    const dx = 10.6 * Math.sin(clamp(aim - yaw, -0.49, 0.49))
    const dy = clamp(10.6 * (vertical - pitch) - 1.65 * pose.glanceDown, -2.5, 2.5)
    gaze.set(
      fresh ? dx : damp(gaze.x, dx, 33, dt),
      fresh ? dy : damp(gaze.y, dy, 27, dt),
      (0.36 * focus) / Math.max(d, 0.56),
      pose.blink,
    )
    return { yaw, pitch }
  }
}
