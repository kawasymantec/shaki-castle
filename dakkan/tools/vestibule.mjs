import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { FogExp2, Raycaster, Vector3 } from 'three'
import { at, scene, surface, finish, setDetail, heights, inApproach } from '../src/build.js'
import { hall, hallExit, passage, inGateFrame, worldPoint, wicket, forecourt } from '../src/approach-plan.js'
import { approach } from '../src/approach.js'
import { architecture, high, low } from '../src/court.js'
import { buildPassage } from '../src/passage.js'
import { flight, galleryX, halfLength, halfWidth, mouth } from '../src/court-plan.js'
import { passageView } from '../src/navigation.js'
import { gatehouse } from '../src/vestibule.js'

// Build the real indexed geometry with untextured materials for Node.
for (const name of [
  'tile',
  'roof',
  'stone',
  'pave',
  'brick',
  'rubble',
  'wood',
  'door',
  'rock',
  'blocks',
  'shade',
  'gold',
  'iron',
  'lit',
  'glass',
  'flag',
  'wall',
  'clay',
  'kilim',
  'bark',
  'blade',
  'leaf',
])
  surface(name, name === 'tile' ? 4.68 : 1, {})
heights.tile = readFileSync(new URL('../public/art/tile.h', import.meta.url))
assert.equal(heights.tile.length, 256 * 256)
scene.fog = new FogExp2()
architecture()
inGateFrame(at, gatehouse)
inApproach(() => inGateFrame(at, approach))
buildPassage()
finish()
scene.updateMatrixWorld()
for (const mesh of scene.children) {
  for (const [key, attribute] of Object.entries(mesh.geometry?.attributes ?? {}))
    assert.ok(attribute.array.every(Number.isFinite), mesh.name + ' ' + key)
}

// Half of the upward rays scan the junction at the spring of the dome.
// The full mesh can be watertight even if a decimated rim leaves slits.
const masonry = scene.children.filter((mesh) => mesh.name === 'brick')
const [x, z] = worldPoint(0, hall.z)
const ray = new Raycaster(new Vector3(), new Vector3(0, 1, 0))
const angle = Math.PI * (3 - Math.sqrt(5))
for (const level of [0, 1, 2]) {
  setDetail(level)
  for (let k = 0; k < 512; k++) {
    const r = k < 256 ? Math.sqrt(k / 256) * 4.18 : 4.19 + 0.068 * ((k % 11) / 11)
    const a = (k + 0.02) * angle
    ray.ray.origin.set(x + Math.cos(a) * r, low + 0.7, z + Math.sin(a) * r)
    const hit = ray.intersectObjects(masonry)[0]
    assert.ok(hit && hit.point.y > low + 4.95, 'Uncovered vault, detail ' + level + ', ray ' + k)
    if (!k) assert.ok(Math.abs(hit.point.y - low - 9.1) < 0.001, 'Crown above basin')
  }
}
console.log('512 upward rays reached the brick vault at each of three detail levels.')

// Look from the timber threshold directly through the west arcade.
// A central pier or a remnant of the raised gallery would intercept
// these rays even if the navigation mesh allowed walking through it.
for (const level of [0, 1, 2]) {
  setDetail(level)
  // A corner pier is shared by two wings. Check the exposed upper
  // brickwork away from the joins between adjacent triangles.
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const start = new Vector3(sx * (halfWidth + 0.123), high + 0.81, sz * (halfLength - 1.2))
      const probe = new Raycaster(start, new Vector3(0, 0, sz), 0, 1.3)
      const [front, behind] = probe.intersectObjects(masonry)
      assert.ok(front && (!behind || behind.distance - front.distance > 0.001), 'Doubled corner pier')
    }
  // Trace the change from flat timber to curved masonry, including the
  // bend. A ray that escapes to an upper storey indicates a missing face.
  const wood = worldPoint(0.1, (hallExit + passage.archDepth) / 2)
  for (const [px, pz, ceiling] of [
    [...wood, 'door'],
    [mouth.back - 0.26, mouth.center + 0.22, 'brick'],
    [mouth.front - 0.64, mouth.center, 'brick'],
  ]) {
    const vertical = new Raycaster(new Vector3(px, 1.42, pz), new Vector3(0, 1, 0), 0, 2.08)
    const roof = vertical.intersectObjects(scene.children)[0]
    assert.equal(roof?.object.name, ceiling, 'ceiling at ' + px + ', ' + pz)
    vertical.ray.direction.y = -1
    assert.equal(vertical.intersectObjects(scene.children)[0]?.object.name, 'pave')
  }
  for (const height of [0.12, 1.35, 1.82]) {
    const near = height < 1
    const from = near
      ? new Vector3(mouth.back + 0.5, height, mouth.center)
      : new Vector3(passageView.x, height, passageView.z)
    for (const dz of [-0.25, 0, 0.25]) {
      const target = new Vector3(-halfWidth + 0.72, height, (near ? mouth.center : mouth.north + 0.59) + dz)
      const sight = new Raycaster(from, target.clone().sub(from).normalize(), 0, from.distanceTo(target))
      const hit = sight.intersectObjects(scene.children)[0]
      assert.ok(
        !hit,
        'Obstruction at detail ' + level + ': ' + hit?.object.name + ' at ' + hit?.point.toArray(),
      )
    }
  }
}
console.log('Clear passage through the west arch at all three detail levels.')

// Check the indexed surfaces actually seen in each preset. The walk still
// follows its smooth reference plane, even across the joints in the tiles.
const tiles = scene.children.filter((m) => m.name === 'tile')
const stones = scene.children.filter((m) => m.name === 'rock' || m.name === 'blocks')
const down = new Vector3(0, -1, 0)
// The walk height is continuous even if part of the rendered floor is missing.
// Probe both sides of the wicket and the paving under the closed door leaves.
const paving = scene.children.filter((m) => m.name === 'pave' || m.name === 'flag')
const probe = new Raycaster(new Vector3(), down, 0, 0.11)
probe.layers.enable(3)
for (const level of [0, 1, 2]) {
  setDetail(level)
  for (const u of [-2.06, wicket.x - 0.52, wicket.x, wicket.x + 0.52, 0.73, 2.06]) {
    for (let v = wicket.z - 0.395; v < forecourt.top; v += 0.01) {
      const [x, z] = worldPoint(u, v)
      probe.ray.origin.set(x, low + 0.1, z)
      const hits = probe.intersectObjects(paving)
      assert.ok(
        hits.length && Math.abs(hits[0].point.y - low) < 0.001,
        `Missing gate paving at (${u}, ${v.toFixed(3)}), detail ${level}`,
      )
      assert.equal(new Set(hits.map((hit) => hit.object.name)).size, 1, 'Overlapping gate paving')
    }
  }
  for (let i = 0; i < forecourt.count; i++) {
    const y = low - i * forecourt.rise
    for (const u of [-2.46, -1.1, 0, 0.48, 1.8, 2.44]) {
      const [x, z] = worldPoint(u, forecourt.top + (i + 0.5) * forecourt.tread)
      probe.ray.origin.set(x, y + 0.075, z)
      const hit = probe.intersectObjects(stones)[0]
      assert.ok(
        hit?.object.name === 'rock' && Math.abs(hit.point.y - y) < 0.027,
        'Broken entrance tread ' + i,
      )
    }
  }
}
console.log('Continuous paving across the gate and all entrance treads at all three detail levels.')

const tread = (flight.foot - flight.top) / flight.steps
for (const level of [0, 1, 2]) {
  setDetail(level)
  const depths = []
  for (let i = 0; i < 64; i++) {
    const origin = new Vector3(-galleryX + 0.1, low + 0.1, 10.1 - i * 0.093)
    const hit = new Raycaster(origin, down, 0, 0.11).intersectObjects(tiles)[0]
    assert.ok(hit && hit.distance > 0.09, 'Broken or raised west paving')
    depths.push(hit.distance)
  }
  assert.ok(Math.max(...depths) - Math.min(...depths) > 0.002, 'Flat gallery floor')
  let wear = 0
  for (let i = 0; i < flight.steps; i++) {
    const y = (high * (i + 1)) / flight.steps
    const probe = (dx) => {
      const start = new Vector3(flight.x + dx, y + 0.09, flight.foot - (i + 0.46) * tread)
      const hit = new Raycaster(start, down, 0, 0.112).intersectObjects(stones)[0]
      assert.equal(hit?.object.name, 'rock', 'Missing tread ' + i)
      return hit.point.y
    }
    wear += (probe(-0.71) + probe(0.71)) * 0.5 - probe(0)
  }
  assert.ok(wear / flight.steps > 0.003, 'The stair should wear most in the centre')
}
console.log('Gallery relief and all courtyard treads passed at all three detail levels.')
