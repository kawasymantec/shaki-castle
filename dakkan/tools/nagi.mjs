import assert from 'node:assert/strict'
import { Object3D, Vector3 } from 'three'
import { both, tailor } from '../src/rig.js'
import { uniform } from '../src/wardrobe.js'
import { head } from '../src/heads.js'
import { makeNagiPose, nagiScale, stridePerMetre } from '../src/nagi-pose.js'

const r = tailor(true)
uniform(r, 5)
head(r, 5)
const mesh = r.mesh([])
const b = r.rig
const feet = both.map(() => new Object3D())
const animate = makeNagiPose(b, feet)
const p = mesh.geometry.attributes.position
// Sample actual skinned vertices, including the rounded toe and heel.
// A correctly placed ankle alone doesn't guarantee a level sole.
const sole = []
for (let i = 0; i < p.count; i++) if (p.getY(i) < 0.021) sole.push(i)
assert.ok(sole.length > 0)
const v = new Vector3()
function pose(stride = 0, walk = 0, low = 0, turn = 0) {
  animate(
    { stride },
    { yaw: 0, pitch: 0 },
    { danger: 0, tilt: 0, breath: 0 },
    1,
    walk,
    low,
    turn,
    Math.abs(turn) * (1 - walk),
    stride + 0.25,
  )
  mesh.updateMatrixWorld(true)
}
const position = (name) => b[name].getWorldPosition(new Vector3())
const bottom = (ids) => Math.min(...ids.map((i) => mesh.getVertexPosition(i, v).y))
pose()
const neck = position('neck')
const hips = position('hips')
assert.ok(Math.abs(neck.z - hips.z) < 0.035)
// Project the clothed silhouette to the scale of the front view in
// nagi.webp. Check visible landmarks rather than invisible bone lengths.
const bind = mesh.geometry.attributes.skinIndex
const sleeve = []
let height = 0,
  inseam = Infinity
for (let i = 0; i < p.count; i++) {
  const joint = mesh.skeleton.bones[bind.getX(i)].name
  const point = mesh.getVertexPosition(i, v)
  if (joint === 'chest') height = Math.max(height, point.y)
  if (/^(arm|hand|elbow)/.test(joint)) sleeve.push(point.clone())
  if (joint.startsWith('thigh') && Math.abs(p.getX(i)) < 1e-5) inseam = Math.min(inseam, point.y)
}
const pixels = 1233 / (height - bottom(sole))
const within = (metres, target, tolerance) => assert.ok(Math.abs(metres * pixels - target) < tolerance)
within(inseam, 1242 - 551, 15)
within(position('foot1').x - position('foot-1').x, 176, 10)
within(position('knee1').y, 1242 - 809, 18)
for (const k of both) {
  const wrist = position('hand' + k)
  const foot = position('foot' + k)
  const knee = position('knee' + k)
  assert.ok(wrist.y < hips.y && Math.abs(wrist.z) < 0.1)
  const arm = sleeve.filter((q) => q.x * k > 0).map((q) => q.y)
  const tip = Math.min(...arm)
  within(height - tip, 640 - 9, 14)
  within(Math.max(...arm) - tip, 640 - 98, 16)
  assert.ok(knee.z < foot.z && Math.abs(knee.z - foot.z) < 0.09)
  const boot = sole.filter((i) => p.getX(i) * k > 0)
  const toe = bottom(boot.filter((i) => p.getZ(i) < -0.176))
  const ball = bottom(boot.filter((i) => p.getZ(i) < -0.085 && p.getZ(i) > -0.13))
  const heel = bottom(boot.filter((i) => p.getZ(i) > 0.05))
  assert.ok(toe > ball + 0.006 && toe < ball + 0.02)
  assert.ok(Math.abs(heel - ball) < 0.001)
}
pose(0, 0, 1)
assert.ok(position('neck').y < neck.y - 0.35)

// Fully planted portion of a stride: world-space root motion cancels
// local travel of the supporting boot.
for (const k of both) {
  const z = []
  for (const stride of [0.16, 0.58, 1.14]) {
    pose(stride + (k * Math.PI) / 2, 1)
    z.push(position('foot' + k).z * nagiScale - stride / stridePerMetre)
  }
  assert.ok(Math.max(...z) - Math.min(...z) < 1e-5)
}
let samples = 0
for (const low of [0, 0.45, 1])
  for (const walk of [0, 0.2, 0.5, 0.85, 1])
    for (const turn of [-1, 0, 1])
      for (let i = 0; i < 64; i++) {
        pose((i * Math.PI) / 32, walk, low, turn)
        const min = bottom(sole)
        assert.ok(
          min >= -0.0001 && min < 0.002,
          `support at ${min}m for low=${low} walk=${walk} turn=${turn} frame=${i}`,
        )
        samples++
      }
mesh.geometry.dispose()
mesh.skeleton.dispose()
console.log(`OK: Nagi stance, toe clearance, planted stride and boot contact across ${samples} poses`)
