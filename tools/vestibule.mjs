import assert from 'node:assert/strict'
import { FogExp2, Raycaster, Vector3 } from 'three'
import { at, scene, surface, finish, setDetail } from '../src/build.js'
import { hall, inGateFrame, worldPoint } from '../src/approach-plan.js'
import { low } from '../src/court.js'
import { gatehouse } from '../src/vestibule.js'

// Build the real indexed geometry with untextured materials for Node.
for (const name of [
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
])
  surface(name, 1, {})
scene.fog = new FogExp2()
inGateFrame(at, gatehouse)
finish()
scene.updateMatrixWorld()
for (const mesh of scene.children) {
  for (const [key, attribute] of Object.entries(mesh.geometry?.attributes ?? {}))
    assert.ok(attribute.array.every(Number.isFinite), mesh.name + ' ' + key)
}

// Half of the upward rays scan the junction at the spring of the dome.
// The full mesh can be watertight even if a decimated rim leaves slits.
const masonry = scene.children.find((mesh) => mesh.name === 'brick')
const [x, z] = worldPoint(0, hall.z)
const ray = new Raycaster(new Vector3(), new Vector3(0, 1, 0))
const angle = Math.PI * (3 - Math.sqrt(5))
for (const level of [0, 1, 2]) {
  setDetail(level)
  for (let k = 0; k < 512; k++) {
    const r = k < 256 ? Math.sqrt(k / 256) * 4.18 : 4.19 + 0.068 * ((k % 11) / 11)
    const a = (k + 0.02) * angle
    ray.ray.origin.set(x + Math.cos(a) * r, low + 0.7, z + Math.sin(a) * r)
    const hit = ray.intersectObject(masonry)[0]
    assert.ok(hit && hit.point.y > low + 4.95, 'Uncovered vault, detail ' + level + ', ray ' + k)
    if (!k) assert.ok(Math.abs(hit.point.y - low - 9.1) < 0.001, 'Crown above basin')
  }
}
console.log('512 upward rays reached the brick vault at each of three detail levels.')
