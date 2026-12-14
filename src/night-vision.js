import { foot, jailLocal, tunnelAt } from './descent-plan.js'
import { clerestory, passage, roomAt } from './cellar-plan.js'

function smooth(t) {
  const u = Math.max(0, Math.min(1, t))
  return u * u * (3 - 2 * u)
}

// Only the west stair leads to the unlit tunnel. At the far end use
// distance along the final straight, never through the wall of a cell.
function windowDistance({ x, z, floor }) {
  if (floor >= 0 || x > foot) return
  const [u, v] = jailLocal(x, z)
  if (roomAt(u, v) === passage) return v - clerestory.z
  if (tunnelAt(x, z, 0)) return Infinity
}

export function createNightVision() {
  let enabled = false,
    gain = 0,
    elapsed = 0
  const recovery = 0.76
  return {
    night: 0,
    flare: 0,
    // Return true even on the last frame of recovery so stopping under
    // the arch always leaves a clean, normally exposed image.
    update(player, dt, instant = false) {
      const distance = windowDistance(player)
      // Keep the switch latched until the visitor walks back into shadow.
      const dark = distance !== undefined && distance > (enabled || instant ? 6.45 : 8.05)
      if (instant) {
        gain = Number(dark)
        elapsed = 0
      } else if (dark) {
        elapsed = 0
        gain = Math.min(1, gain + dt / 0.26)
      } else if (distance !== undefined && (enabled || elapsed > 0)) {
        elapsed = Math.min(recovery, elapsed + dt)
        gain = Math.max(0, Math.min(1, (0.43 - elapsed) / 0.28))
        if (elapsed === recovery) elapsed = 0
      } else {
        elapsed = 0
        gain = Math.max(0, gain - dt / 0.22)
      }
      enabled = dark
      const night = smooth(gain)
      const flare = smooth(elapsed / 0.25) * (1 - smooth((elapsed - 0.25) / (recovery - 0.25)))
      const changed = night !== this.night || flare !== this.flare
      this.night = night
      this.flare = flare
      return changed
    },
  }
}
