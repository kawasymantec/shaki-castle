import { jailPoint } from '../src/descent-plan.js'
import assert from 'node:assert/strict'
import {
  Box3,
  DoubleSide,
  FogExp2,
  Frustum,
  Mesh,
  PerspectiveCamera,
  Raycaster,
  Vector3,
  Matrix4,
} from 'three'
import { createQuality } from '../src/quality.js'
import { classifyView } from '../src/visibility.js'
import { hall, worldPoint, passage, localPoint } from '../src/approach-plan.js'
import { door } from '../src/cellar-plan.js'
import { scene, surface, finish, setDetail } from '../src/build.js'
import { trees, palms, pool } from '../src/court-plan.js'
import { courtyardTrees } from '../src/plants.js'
import { balustrade } from '../src/balustrade.js'
import { pierShaft } from '../src/masonry.js'

for (const software of [false, true])
  for (const touch of [false, true]) {
    const quality = createQuality(software, touch)
    const auto = quality('auto'),
      light = quality('light'),
      high = quality('high')
    assert.ok(light.pixels < auto.pixels && auto.pixels < high.pixels)
    assert.ok(light.effects < auto.effects && auto.effects < high.effects)
    assert.ok(high.detail < auto.detail && auto.detail < light.detail)
    assert.equal(auto.msaa, false)
    assert.equal(high.msaa, !software)
    assert.equal(quality('auto'), auto, 'restoring a preset must not depend on interaction history')
    assert.equal(quality('unknown'), auto)
  }
console.log('Fixed device profiles and quality selection passed.')

// Tight bounds around a visible object and one behind the wall. Rotate the
// camera and check that a previous rejection never sticks to the next view.
const camera = new PerspectiveCamera(106, 1.6, 0.05, 320)
camera.layers.enable(2)
const view = new Frustum()
const at = ([x, z], y) => new Vector3(x, y, z)
function batch(center, zone = 'outside') {
  const mesh = new Mesh()
  const layer = zone === 'cellar' ? 4 : 1
  const bounds = new Box3().setFromCenterAndSize(center, new Vector3(0.1, 0.1, 0.1))
  return { mesh, layer, bounds, zone }
}
function check(eye, target, batches, shadows = false) {
  camera.position.copy(eye)
  camera.lookAt(target)
  camera.updateMatrixWorld()
  view.setFromProjectionMatrix(
    new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
  )
  classifyView(batches, camera, view, shadows, localPoint(eye.x, eye.z)[1])
  return batches.map(({ mesh }) => mesh.layers.test(camera.layers))
}
const eye = at(worldPoint(0, hall.z), 1.9)
const through = at(worldPoint(1.4, 6), 1.75)
const side = at(worldPoint(-6, 6), 1.75)
const arch = [batch(through), batch(side)]
assert.deepEqual(check(eye, through, arch), [true, false])
assert.ok(arch[1].mesh.layers.isEnabled(6), 'offscreen court remains available to the reflector')
arch[1].mesh.castShadow = true
assert.deepEqual(check(eye, through, arch, true), [true, true])
assert.deepEqual(check(eye, at(worldPoint(0, hall.z + 2), 1.9), arch), [false, false])
assert.deepEqual(check(eye, through, arch), [true, false])
assert.deepEqual(check(at(worldPoint(0, passage.archDepth - 0.5), 1.6), through, arch), [true, true])
const jail = [
  batch(at(jailPoint(4, door.z), -2.35), 'cellar'),
  batch(at(jailPoint(4, door.z - 4), -2.35), 'cellar'),
]
const toward = at(jailPoint(2, door.z), -2.35)
assert.deepEqual(check(at(jailPoint(0.42, door.z), -2.35), toward, jail), [true, false])
assert.deepEqual(check(at(jailPoint(door.x - 0.395, door.z), -2.35), toward, jail), [true, true])
console.log('Arch, reflection, offscreen shadow casters, door and peephole visibility passed.')

// Test the indexed surfaces actually drawn, including the simplified meshes.
scene.fog = new FogExp2()
surface('bark', 1.9, {})
surface('leaf', 1, { side: DoubleSide })
surface('blade', 1, { side: DoubleSide })
courtyardTrees()
finish()
scene.updateMatrixWorld()
const bark = scene.children.filter((m) => m.name === 'bark')
const fans = scene.children.filter((m) => m.name === 'blade')
const ray = new Raycaster()
ray.layers.set(4)
for (const level of [0, 1, 2]) {
  setDetail(level)
  // The former joint opened towards the north doors at about eye height.
  ray.far = 1
  for (const [x, z] of trees) {
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6
      ray.ray.direction.set(Math.sin(angle), 0, Math.cos(angle))
      for (let y = 0.18; y < 3.6; y += 0.03) {
        ray.ray.origin.set(x, y, z).sub(ray.ray.direction)
        assert.ok(ray.intersectObjects(bark).length, `Open trunk at ${x}, ${y}, ${z}, detail ${level}`)
      }
    }
  }
  // Fronds must remain visible when small blades of grass are omitted.
  ray.far = 6
  ray.ray.direction.set(0, -1, 0)
  for (const [x, z, h] of palms) {
    let hits = 0
    for (let i = 0; i < 24; i++) {
      const angle = (i * Math.PI) / 12
      ray.ray.origin.set(x + 0.82 * Math.sin(angle), h + 3, z + 0.82 * Math.cos(angle))
      if (ray.intersectObjects(fans).length) hits++
    }
    assert.ok(hits >= 12, `Bare palm at ${x}, ${z}, detail ${level}`)
  }
}
console.log('Continuous trunks and both palm crowns passed at all three detail levels.')

// Inspect actual carved surfaces. The same openings must be visible
// from both sides, including in the mobile index buffer.
setDetail(0)
for (const material of ['stone', 'rock', 'rubble']) surface(material, 2, {})
const length = pool.deckX - pool.bridge - 0.24
balustrade(length, 1)
for (let i = 0; i < 20; i++) pierShaft('rubble', i * 2.7, 3.21, 0.76, 1.72, 0.88, 1, 1)
finish()
const panels = scene.children.filter((m) => m.name === 'stone')
const carved = scene.children.filter((m) => ['stone', 'rock', 'rubble'].includes(m.name))
const a = new Vector3(),
  b = new Vector3(),
  c = new Vector3(),
  n = new Vector3(),
  temp = new Vector3()
for (const level of [0, 1, 2]) {
  setDetail(level)
  for (const m of carved) {
    const { position, normal } = m.geometry.attributes
    const indices = m.geometry.index.array
    for (let i = 0; i < indices.length; i += 3) {
      const j = indices[i],
        k = indices[i + 1],
        l = indices[i + 2]
      a.fromBufferAttribute(position, j)
      b.fromBufferAttribute(position, k).sub(a)
      c.fromBufferAttribute(position, l).sub(a)
      n.fromBufferAttribute(normal, j)
        .add(temp.fromBufferAttribute(normal, k))
        .add(temp.fromBufferAttribute(normal, l))
      assert.ok(b.cross(c).dot(n) > 0, 'Folded face in ' + m.name + ' at ' + a.toArray())
    }
  }
  const width = (length / 3 - 0.139) / 2
  const center = width / 2
  for (const sign of [-1, 1]) {
    const probe = new Raycaster(new Vector3(), new Vector3(0, 0, -sign), 0, 0.26)
    const hit = (x, y) => {
      probe.ray.origin.set(center + x, 0.824 + y, sign * 0.13)
      return probe.intersectObjects(panels)[0]
    }
    assert.ok(!hit(0, 0), 'Occluded centre')
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      assert.ok(!hit(width * 0.26 * Math.cos(angle), 0.483 * 0.26 * Math.sin(angle)), 'Blocked petal')
      const mid = angle + Math.PI / 8
      const edge = hit(width * 0.27 * Math.cos(mid), 0.483 * 0.27 * Math.sin(mid))
      assert.ok(edge && edge.point.z * sign > 0.025, 'Missing carved stone face')
    }
    probe.ray.origin.set(center, 0.824, 0)
    probe.ray.direction.set(sign, 0, 0)
    const wall = probe.intersectObjects(panels)[0]
    assert.ok(wall && wall.distance > 0.018 && wall.distance < 0.026, 'Missing inner reveal')
  }
}
console.log('Pier corners, carved rosettes and inner reveals passed at all three detail levels.')
