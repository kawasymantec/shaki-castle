import { Box3, Frustum, Vector3 } from 'three'
import { passage, hallExit, inPassage, wicket } from './approach-plan.js'
import { jailPoint, jailLocal } from './descent-plan.js'
import { door } from './cellar-plan.js'

// Restrict the distant room to rays through its opening. The rectangular
// bounds deliberately include the curved corners and a margin at each jamb.
// Call this only from the front, looking from left to right across the sill.
function opening([x, z], [xx, zz], bottom, top) {
  const corners = [
    new Vector3(x, bottom, z),
    new Vector3(xx, bottom, zz),
    new Vector3(xx, top, zz),
    new Vector3(x, top, z),
  ]
  const box = new Box3().setFromPoints(corners)
  const cone = new Frustum()
  function update(eye, view) {
    if (!view.intersectsBox(box)) return null
    for (let i = 0; i < 4; i++) cone.planes[i].setFromCoplanarPoints(eye, corners[(i + 1) % 4], corners[i])
    cone.planes[4].copy(view.planes[4])
    cone.planes[5].copy(view.planes[5])
    return cone
  }
  return update
}

const [ax, az] = passage.archLeft,
  [bx, bz] = passage.archRight
const arch = opening([ax - 0.12, az - 0.12], [bx + 0.12, bz + 0.12], -0.12, 3.25)
const jail = opening(
  jailPoint(door.x, door.z - door.d / 2 - 0.2),
  jailPoint(door.x, door.z + door.d / 2 + 0.2),
  -4.15,
  -1.34,
)

export function classifyView(batches, camera, frustum, updateShadows, depth) {
  const eye = camera.position
  const inside =
    depth > passage.archDepth + 0.25 &&
    depth < wicket.z - 0.23 &&
    (depth >= hallExit || inPassage(eye.x, eye.z))
  const street = depth > wicket.z + 0.24
  const court = (inside || street) && arch(eye, frustum)
  const corridor = eye.y < 0 && eye.z < 0 && jailLocal(eye.x, eye.z)[0] < door.x - 0.24
  // Use the entire door, including when closed. The peephole looks
  // directly into the same room and must never reveal a culled interior.
  const room = corridor && jail(eye, frustum)
  for (const { mesh, layer, bounds, zone } of batches) {
    if (zone === 'panel' || zone === 'firstLeaf' || zone === 'secondLeaf') continue
    mesh.layers.mask = layer
    if (!mesh.visible || !(camera.layers.mask & layer)) continue
    // The shadow pass uses the main camera's layers. On a refresh keep
    // offscreen casters available to the light's own frustum.
    if (!(updateShadows && mesh.castShadow)) {
      const beyondArch = zone === 'outside' && (inside || (street && bounds.max.y < 7))
      const beyondDoor =
        zone === 'cellar' && corridor && jailLocal(bounds.max.x, bounds.max.z)[0] > door.x + 0.2
      if (
        !frustum.intersectsBox(bounds) ||
        (beyondArch && !court?.intersectsBox(bounds)) ||
        (beyondDoor && !room?.intersectsBox(bounds))
      ) {
        // Only the water camera sees layer six. It has its own frustum.
        if (zone === 'outside' || zone === 'gate' || zone === 'stairwell') mesh.layers.set(6)
        else mesh.layers.disableAll()
        continue
      }
    }
    // Draw nearby opaque walls before expensive alpha-tested clusters.
    mesh.renderOrder =
      mesh.name === 'leaf' ? -1 : -90 + Math.min(88, Math.floor(bounds.distanceToPoint(eye) / 3))
  }
}
