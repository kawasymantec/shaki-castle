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
  joinNorth,
  landing,
  landingEnd,
  westTop,
  sideRoom,
  levels,
  tunnel,
  elbowX,
  elbowZ,
  jailPoint,
} from '../src/descent-plan.js'
import { door } from '../src/cellar-plan.js'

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
  // Look back at the top riser, where the treads meet flat floor planes.
  for (const [x, z, y, dx, dz] of [
    [westTop, junction, low, 1, 0],
    [landingEnd, junction, low - levels[1], 1, 0],
    [front.x, joinNorth, low, 0, 1],
  ]) {
    assert.ok(
      first(new Vector3(x - dx, y + 0.9, z - dz), new Vector3(x + dx, y - 1.06, z + dz)),
      'Missing riser',
    )
  }
  const approach = [...tunnel, jailPoint(elbowX, door.z)]
  for (const offset of [-0.33, 0, 0.33]) {
    const a = eye(jailPoint(elbowX + offset, elbowZ), jailY)
    assert.ok(!first(a, eye(jailPoint(elbowX + offset, door.z), jailY)), 'Blocked left turn')
    assert.ok(first(a, eye(jailPoint(elbowX + 2, elbowZ), jailY)), 'Missing end wall')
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
