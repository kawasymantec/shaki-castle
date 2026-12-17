import { both, clamp, sin, cos, PI } from './rig.js'

export const nagiScale = 0.936
export const stridePerMetre = 5.2
// A foot travels backwards in local space for half a cycle while planted.
const stepLength = PI / (2 * stridePerMetre * nagiScale)

// Joint pivots are in the same unscaled space as the tailored clothes.
// The forward knee offset is already part of the rest skeleton.
export function makeNagiPose(b, feet) {
  // Scale the complete head after binding. This keeps the ears, hair,
  // portrait landmarks and animated eyes in the same local coordinates.
  b.head.scale.setScalar(0.92)
  b.head.position.y = b.head.userData.rest.y - b.neck.userData.rest.y - 0.019
  const chest = b.chest.position.y
  const thigh = b.knee1.position,
    shin = b.foot1.position
  const upper = Math.hypot(thigh.y, thigh.z),
    lower = Math.hypot(shin.y, shin.z)
  const hipRest = Math.atan2(-thigh.z, -thigh.y),
    calfRest = Math.atan2(-shin.z, -shin.y)
  const ankle = b.foot1.userData.rest
  const cosine = (a, b, c) => Math.acos(clamp((a * a + b * b - c * c) / (2 * a * b), -1, 1))
  return (g, face, pose, phase, walk, low, turn, pivot, turnCycle) => {
    const idle = 1 - walk,
      swing = sin(g.stride) * walk
    const tension = pose.danger * (1 - low)
    const roll = 0.02 * turn
    const breathe = sin(phase)
    const lean = 0.012 + 0.17 * walk + 0.085 * tension + low * (0.77 - 0.09 * walk)
    const twist = 0.079 * swing - 0.086 * turn
    const footOffset = 0.033 * idle + (0.052 - 0.044 * walk) * turn
    const hipOffset = b.thigh1.position.x * sin(twist)
    // Crossfade the side of support as well as the lift. Independent
    // stride and pivot lifts could take both boots off the ground.
    const lift = 0.131 * cos(g.stride) * walk + 0.046 * sin(turnCycle) * pivot
    // Stand tall with weight on the feet. Only lower the pelvis for a
    // stride, a real crouch, or a change of support, independent of rescue.
    b.hips.position.set(
      0.012 * walk * cos(g.stride) + idle * 0.005 * sin(phase * 0.45),
      b.hips.userData.rest.y -
        0.0025 -
        0.069 * swing * swing -
        0.331 * low -
        0.009 * tension -
        0.007 * Math.abs(turn),
      0.008 + 0.102 * low,
    )
    const maxReach = b.hips.position.z + Math.abs(footOffset - hipOffset + stepLength * swing)
    const maxHeight = ankle.y + Math.sqrt((upper + lower - 0.0015) ** 2 - maxReach ** 2)
    b.hips.position.y = Math.min(b.hips.position.y, maxHeight)
    b.hips.rotation.set(0, twist, 0)
    b.spine.rotation.set(
      0.025 - 0.58 * lean,
      -0.107 * swing - 0.14 * face.yaw,
      -roll + 0.006 * cos(phase * 0.63),
    )
    b.chest.position.y = chest + 0.008 * pose.breath + 0.0018 * breathe
    b.chest.rotation.set(
      -0.022 - 0.41 * lean + 0.004 * breathe,
      -0.134 * swing - 0.16 * face.yaw,
      -0.024 * swing,
    )
    b.neck.rotation.set(0.5 * lean - 0.005 * breathe, -0.26 * face.yaw, roll)
    b.head.rotation.set(
      0.48 * lean + face.pitch - 0.014 + 0.006 * sin(phase * 0.79),
      -0.44 * face.yaw - 0.01 * sin(phase),
      -0.012 * sin(phase * 0.45) + pose.tilt,
    )
    for (const [i, k] of both.entries()) {
      const wave = k * sin(g.stride)
      const passing = k * cos(g.stride)
      const raised = Math.max(0, k * lift)
      const step = passing > 0 ? wave : (2 / PI) * Math.asin(wave)
      // Roll over the ball, then the toe, on push-off. The three distances
      // are from the ankle to the contact patches on the rounded outsole.
      const push =
        walk * (0.19 * clamp((-step - 0.24) / 0.76) ** 2 + 0.62 * low * clamp((0.16 - step) / 1.16))
      const c = cos(push),
        s = sin(push)
      const support = Math.max(ankle.y * c + 0.128 * s, 0.099 * c + 0.159 * s, 0.091 * c + 0.183 * s)
      const forward = footOffset * k + stepLength * step * walk
      const reach = forward + b.hips.position.z - k * hipOffset + 0.102 * s + 0.164 * (1 - c)
      const height = b.hips.position.y - support - raised
      const span = Math.hypot(height, reach)
      const inclination = Math.atan2(reach, height)
      const hip = inclination + cosine(upper, span, lower) - hipRest
      const calf = inclination - cosine(lower, span, upper) - calfRest
      b['thigh' + k].rotation.set(hip, -twist, 0, 'YXZ')
      b['knee' + k].rotation.x = calf - hip
      const swingFoot = raised / 0.131
      b['foot' + k].rotation.set(
        -calf - push + swingFoot * (0.25 * wave - 0.085),
        -k * (0.076 + 0.053 * low),
        0,
      )
      const contact = feet[i]
      contact.position.set(k * ankle.x, 0.006, -forward - 0.127 * s)
      contact.scale.setScalar(1 - 0.68 * swingFoot)
      // Hands hang just outside the jacket hem. Flex the elbows as the
      // stride opens or the player ducks behind low cover.
      const ready = clamp(walk + low + 0.65 * tension)
      b['arm' + k].rotation.set(
        -0.076 - 0.43 * k * swing - 0.28 * ready + 0.91 * lean + 0.018 * k * breathe,
        -k * (0.062 + 0.1 * ready),
        k * (0.016 + 0.079 * ready + 0.055 * low),
      )
      b['elbow' + k].rotation.set(
        0.112 + 0.012 * k * sin(phase * 0.57) + 0.79 * ready + 0.092 * swingFoot,
        0,
        -k * (0.042 + 0.166 * ready),
      )
      b['hand' + k].rotation.set(0.025 + 0.028 * k * breathe, k * (0.1 + 0.064 * ready), -k * 0.025)
    }
  }
}
