import assert from 'node:assert/strict'
import { FogExp2, Raycaster, Vector3 } from 'three'
import { scene, surface, inCellar, finish, setDetail, gatePanels, movingPanel } from '../src/build.js'
import { low } from '../src/court.js'
import { descent, stairwell, leaf } from '../src/descent.js'
import { dungeon, doorPanel, jailY, updateGrilles } from '../src/cells.js'
import {
  gate,
  axis,
  junction,
  columns,
  bayCenters,
  galleryBay,
  farWalk,
  foot,
  front,
  depthBelow,
  joinNorth,
  landing,
  landingStart,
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
import { clerestory, door, cells } from '../src/cellar-plan.js'

// Inspect the rendered surfaces independently of the walking boundaries.
for (const name of [
  'wall',
  'flag',
  'sandstone',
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
  'opal',
  'transom',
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
  // Off-centre rays through former coplanar joints. The second surface
  // must stay behind the first, even if both are in the same mesh.
  function singleFace(from, to) {
    ray.set(from, to.clone().sub(from).normalize())
    ray.far = from.distanceTo(to)
    const [a, b] = ray.intersectObjects(scene.children, true)
    assert.ok(
      a && (!b || b.distance - a.distance > 0.001),
      'Overlapping wall faces at ' + from.toArray(),
    )
  }
  for (const dx of [0.173, 0.427]) {
    const a = eye([landingStart + dx, junction], low - levels[1])
    singleFace(a, a.clone().add(new Vector3(0, 0, 1.2)))
  }
  for (const s of [-1, 1]) {
    const pier = axis + s * (galleryBay.pier + 0.108)
    singleFace(eye([pier, columns[0] + 0.86]), eye([pier, columns[0]]))
    const reveal = (dz) => eye(jailPoint(door.x - 0.126, door.z + s * dz), jailY - 0.51)
    singleFace(reveal(0.45), reveal(1.2))
    const x = axis + s * gate.half * 0.28
    assert.equal(first(eye([x, gate.z + 0.7]), eye([x, gate.z - 0.7]))?.object.name, 'door')
    const highEye = (z) => eye([x, z], low + 0.817)
    assert.equal(first(highEye(gate.z + 0.46), highEye(gate.z - 0.46))?.object.name, 'transom')
    for (const z of bayCenters) {
      const stop = eye([axis + s * 2.62, z], low + galleryBay.rise)
      assert.ok(!first(eye([axis, z]), stop), 'Opening under a side arch is blocked')
      const ground = first(stop, stop.clone().add(new Vector3(0, -2, 0)))
      assert.ok(ground && Math.abs(ground.distance - 1.64) < 0.01, 'Wrong height on the raised side gallery')
    }
    for (const z of columns)
      assert.equal(
        first(eye([axis, z], low - 0.42), eye([axis + s * 1.85, z], low - 0.42))?.object.name,
        'rubble',
      )
  }
  for (let i = 0; i < farWalk.steps; i++) {
    const a = eye([farWalk.x, joinNorth - (i + 0.5) * farWalk.tread])
    const tread = first(a, a.clone().add(new Vector3(0, -2, 0)))
    assert.ok(
      tread && Math.abs(1.64 - tread.distance - (i + 1) * farWalk.rise) < 0.01,
      'Missing rising tread',
    )
  }
  const fromBottom = eye([foot + 0.1, junction], jailY)
  assert.ok(!first(fromBottom, eye([westTop, junction])), 'View up the stair is obstructed')
  for (const cell of cells) {
    const { x, z } = cell.opening
    const fromHall = eye(jailPoint(x, z + 2), jailY),
      intoCell = eye(jailPoint(x, z - 1), jailY)
    const slide = (d) => {
      const [px, pz] = jailPoint(x, z + d)
      updateGrilles({ x: px, z: pz })
      scene.updateMatrixWorld()
    }
    slide(2)
    assert.equal(first(fromHall, intoCell)?.object.name, 'iron', 'Grille missing from the hall')
    for (const side of [-0.45, 0.45]) {
      slide(side)
      assert.ok(!first(fromHall, intoCell), 'Sliding grille did not clear the threshold')
    }
    slide(-2)
    assert.equal(first(fromHall, intoCell)?.object.name, 'iron', 'Grille did not close')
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
  'Transom, two leaves, six side bays, eight piers, rising steps, both flights, tunnel and five sliding grilles passed at all three detail levels.',
)
