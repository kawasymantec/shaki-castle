import assert from 'node:assert/strict'
import { FogExp2, Raycaster, Vector3 } from 'three'
import { scene, surface, inCellar, finish, setDetail, gatePanels, movingPanel } from '../src/build.js'
import { low } from '../src/court.js'
import { descent, stairwell, leaf } from '../src/descent.js'
import { dungeon, doorPanel, jailY } from '../src/cells.js'
import {
  gate,
  axis,
  junction,
  columns,
  front,
  depthBelow,
  joinNorth,
  landing,
  landingEnd,
  westTop,
  sideRoom,
  levels,
  tunnel,
  elbow,
  bend,
  passageX,
  passageZ,
  jailPoint,
} from '../src/descent-plan.js'
import { clerestory, door } from '../src/cellar-plan.js'

// Inspect the rendered surfaces independently of the walking boundaries.
for (const name of [
  'wall',
  'flag',
  'rubble',
  'wood',
  'brick',
  'stone',
  'blocks',
  'door',
  'iron',
  'gold',
  'rock',
  'lit',
  'skylight',
  'glass',
  'clay',
  'shade',
])
  surface(name, 1, {})
scene.fog = new FogExp2()
inCellar(stairwell, dungeon, doorPanel, descent, leaf)
finish()
scene.add(...gatePanels, movingPanel)
scene.updateMatrixWorld()
const ray = new Raycaster()
ray.layers.enableAll()
const eye = ([x, z], floor = low) => new Vector3(x, floor + 1.64, z)
for (const level of [0, 1, 2]) {
  setDetail(level)
  function first(a, b) {
    ray.set(a, b.clone().sub(a).normalize())
    ray.far = a.distanceTo(b)
    return ray.intersectObjects(scene.children, true)[0]
  }
  for (const s of [-1, 1]) {
    const x = axis + s * gate.half * 0.5
    assert.equal(first(eye([x, gate.z + 0.7]), eye([x, gate.z - 0.7]))?.object.name, 'door')
    for (const z of columns)
      assert.equal(first(eye([axis, z]), eye([axis + s * 1.85, z]))?.object.name, 'blocks')
  }
  assert.ok(!first(eye([axis, gate.z - 0.23]), eye([axis, junction])))
  assert.ok(!first(eye([landing, junction], low - levels[1]), eye([landing, sideRoom.z], low - levels[1])))
  // The landing stays flush with the two flights. Check clear width on
  // both sides of the opening to the small room.
  for (const dx of [-0.86, 0.86]) {
    const a = eye([landing + dx, junction], low - levels[1])
    for (const s of [-1, 1]) {
      const hit = first(a, a.clone().add(new Vector3(0, 0, s * 1.8)))
      assert.ok(hit && Math.abs(hit.distance - 2.5 / 3) < 0.01, 'Landing flares out from the stair')
      assert.equal(depthBelow(a.x, junction + s * 0.72), undefined)
    }
  }
  // Look back at the top riser, where the treads meet flat floor planes.
  for (const [x, z, y, dx, dz, width] of [
    [westTop, junction, low, 1, 0, (2.5 * 2) / 3],
    [landingEnd, junction, low - levels[1], 1, 0, (2.5 * 2) / 3],
    [front.x, joinNorth, low, 0, 1, (2.2 * 2) / 3],
  ]) {
    assert.ok(
      first(new Vector3(x - dx, y + 0.9, z - dz), new Vector3(x + dx, y - 1.06, z + dz)),
      'Missing riser',
    )
    // Check both side walls midway down, including the walking clearance.
    const mid = new Vector3(x - 2 * dx, y + 0.5, z - 2 * dz)
    for (const s of [-1, 1]) {
      const side = new Vector3(s * dz, 0, s * dx)
      const hit = first(mid, mid.clone().addScaledVector(side, 1.5))
      assert.ok(hit && Math.abs(hit.distance - width / 2) < 0.001, 'Unexpected stair width')
      const depth = (offset) => depthBelow(mid.x + offset * side.x, mid.z + offset * side.z)
      assert.ok(Number.isFinite(depth(width / 2 - 0.24)))
      assert.equal(depth(width / 2 - 0.22), undefined)
    }
  }
  const approach = [...tunnel, jailPoint(passageX, door.z)]
  const [wx, wz] = jailPoint(clerestory.x, clerestory.z - 0.14)
  const sky = new Vector3(wx, jailY + (clerestory.sill + clerestory.top) / 2, wz)
  for (const z of [passageZ, door.z + 4, door.z]) {
    const origin = eye(jailPoint(passageX, z), jailY)
    assert.equal(first(origin, sky)?.object.name, 'skylight', 'Window blocked by arch or sill')
    assert.equal(first(origin, eye([wx, wz], jailY))?.object.name, 'wall', 'Missing wall below window')
  }
  for (const offset of [-0.33, 0, 0.33]) {
    const a = eye(jailPoint(passageX + offset, passageZ), jailY)
    assert.ok(!first(a, eye(jailPoint(passageX + offset, door.z), jailY)), 'Blocked last stretch')
    const start = eye([elbow[0] + offset, elbow[1]], jailY)
    assert.ok(!first(start, eye([bend[0] + offset, bend[1]], jailY)), 'Blocked left turn')
    assert.ok(first(start, eye([elbow[0] - 2, elbow[1]], jailY)), 'Missing end wall')
  }
  for (let i = 1; i < approach.length; i++) {
    const a = eye(approach[i - 1], jailY),
      b = eye(approach[i], jailY)
    assert.ok(!first(a, b), 'Obstruction on the passage centreline')
    for (const h of [1.5, -2])
      assert.ok(first(b, b.clone().add(new Vector3(0, h, 0))), 'Open ceiling or floor')
  }
}
console.log(
  'Two door leaves, eight piers, landings, turning clearance and covered passage passed at all three detail levels.',
)
