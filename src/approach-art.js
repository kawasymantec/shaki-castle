import {
  halfWidth,
  halfLength,
  mouth,
  galleryX,
  galleryZ,
  pool,
  lawn,
  flight,
  palms,
  trees,
  wings,
  supports,
} from './court-plan.js'
import { descentMarkup } from './descent-art.js'
import { gate, axis, jailOrigin, jailAngle, junction } from './descent-plan.js'
import { planMarkup } from './cellar-art.js'
import { room as watch, counters } from './watch-plan.js'
import {
  path,
  well,
  wicket,
  street,
  forecourt,
  stepEnd,
  basin,
  passagePlan,
  recesses,
  gateAxis,
  hall,
  hallEntry,
  octagon,
  corner,
  worldPoint,
  exteriorPath,
  vestibulePath,
  courtPath,
} from './approach-plan.js'

// Draw the approach aligned with the street. Rotate it into its real position
// on the court plan. Both drawings and the walk share the same waypoints.
export const entranceView = { w: 36, h: 48, cx: 0, cz: 49 }
export const courtView = { w: 45, h: 62, cx: -5.25, cz: 6 }
export const overviewView = { w: 94, h: 124, cx: -15, cz: 6 }
const gateDegrees = (corner.angle * 180) / Math.PI
const gateTransform = `translate(${gateAxis.x} ${gateAxis.z}) rotate(${-gateDegrees}) translate(0 ${-corner.join})`

// Only the close-up of the street is rotated to face the gate.
function northMark(x, z, scale, angle = 0) {
  return `<g transform="translate(${x} ${z}) scale(${scale})" fill="#ffe1aa" stroke="none">
    <circle r="2.06" stroke="#beaa7c" stroke-width=".1" fill="none"/>
    <path transform="rotate(${(angle * 180) / Math.PI})" d="M0 -1.68 L.86 1.32 0 .78 -.86 1.32Z"/>
    <text x="${3.25 * Math.sin(angle)}" y="${0.52 - 3.25 * Math.cos(angle)}" font-size="1.98" font-family="Georgia,serif" text-anchor="middle">N</text>
  </g>`
}

function routeMarkup(points) {
  const [x, z] = points.at(-1)
  return `<g stroke="#ffcd76" stroke-width=".33">
    <polyline points="${points.join(' ')}" stroke-dasharray=".54 .68"/>
    <path d="M-0.75 1L0 0 .75 1" transform="translate(${x} ${z})"/></g>`
}
function hallMarkup() {
  const walls = octagon(hall.apothem)
  const rim = octagon(basin.r * Math.cos(Math.PI / 8))
  return `<path d="M${walls[0]}L${walls.slice(2).reverse().join(' ')} ${walls[1]}" fill="#615843"/>
    <polygon points="${rim.join(' ')}" fill="#325056" stroke-width=".22"/>
    ${rect(wicket.x - wicket.width / 2, hallEntry, wicket.width, wicket.z + 0.32 - hallEntry, '#ba9762')}`
}
function openingMarkup([[x, z], [bx, bz], width, t], index) {
  const angle = (Math.atan2(bz - z, bx - x) * 180) / Math.PI
  let g =
    '<g transform="translate(' +
    (x + (bx - x) * t) +
    ' ' +
    (z + (bz - z) * t) +
    ') rotate(' +
    angle +
    ')" stroke-width=".095">'
  if (index === 0) g += rect(-width / 2, -0.18, width, 0.27, '#ba9762')
  else for (let i = 0; i < 5; i++) g += rect(-width / 2, -0.3 * (i + 1), width, 0.3, '#927b57')
  return g + '</g>'
}
function cornerMarkup() {
  const points = [exteriorPath.at(-1), ...vestibulePath].map(([u, v]) => worldPoint(u, v))
  return (
    `<g transform="${gateTransform}">
    ${hallMarkup()}
    </g>
    <path d="M${passagePlan.join(' ')}" fill="#615843"/>
    ${rect(mouth.front - 0.03, mouth.north, -halfWidth - mouth.front + 0.19, mouth.south - mouth.north, '#615843', 'none')}
    ${recesses.map(openingMarkup).join('')}` + routeMarkup([...points, ...courtPath])
  )
}
export function exteriorMarkup(sheet = false) {
  const { half, tread, count } = forecourt
  const { start, end, half: lane } = street
  let g =
    rect(-10.58, stepEnd, 21.16, start - stepEnd, '#534b38') +
    rect(-lane, start, 2 * lane, end - start, '#534b38') +
    rect(-5.55, wicket.z, 11.1, forecourt.top - wicket.z, '#66593f') +
    (sheet ? '' : hallMarkup())
  for (let i = 0; i < count; i++) g += rect(-half, forecourt.top + i * tread, half * 2, tread, '#8c7958')
  for (const s of [-1, 1]) {
    g += rect(
      s * 6.59 - 3.92,
      forecourt.top,
      7.84,
      stepEnd - forecourt.top,
      s < 0 ? '#48563d' : '#585243',
      '#819367',
    )
    g += rect(s * 8.43 - 2.1, 39.14, 4.2, start - 39.14, '#393529', '#877657')
    for (let j = 0; j < 4; j++)
      g += rect(s * (lane + 2.9) - 2.9, start + 6 * j, 5.8, 5.95, '#393529', '#877657')
  }
  g += rect(well.x - well.w / 2, well.z - well.d / 2, well.w, well.d, '#325056')
  if (sheet) return g + routeMarkup(exteriorPath)
  return (
    g +
    northMark(-12.8, 30.45, 1, corner.angle) +
    `<g fill="#f7e7c6" stroke="none" font-size="1.6">
      <text x="1.4" y="28.1">城内へ</text><text x="3.8" y="34.2">石段</text>
    </g>` +
    routeMarkup([...exteriorPath, [wicket.x, 27.3]])
  )
}

function rect(x, z, w, h, fill = 'none', stroke = '#d8c296') {
  return `<rect x="${+x.toFixed(3)}" y="${+z.toFixed(3)}" width="${+w.toFixed(3)}" height="${+h.toFixed(3)}" fill="${fill}" stroke="${stroke}"/>`
}
export function galleryMarkup(level, overview = false) {
  const hw = halfWidth,
    hl = halfLength
  let g = rect(-hw - 4, -hl - 4, 2 * hw + 8, 2 * hl + 8, '#615843')
  g += rect(-hw, -hl, 2 * hw, 2 * hl, level === 1 ? '#34362e' : '#23231e')
  for (const wing of wings) {
    g +=
      '<g transform="translate(' + wing.x + ' ' + wing.z + ') rotate(' + (-wing.angle * 180) / Math.PI + ')">'
    for (const { x, width, near, far } of supports(wing, level - 1))
      g += rect(x - width / 2, -far, width, far - near, '#ecd6a7', 'none')
    g += '</g>'
  }
  for (const s of [-1, 1]) {
    if (level === 1) {
      const { inner, outer, north, south, bevel } = lawn
      g += `<path transform="scale(${s} 1)" d="M${inner} ${south}V${north + bevel}l${bevel} ${-bevel}H${outer - bevel}l${bevel} ${bevel}V${south}Z" fill="#57714b" stroke="#97a577"/>`
    }
  }
  const dy = (flight.foot - flight.top) / 12
  for (let i = 0; i < 12; i++)
    g += rect(flight.x - flight.half, flight.top + i * dy, flight.half * 2, dy, '#927b57')
  if (level === 1) {
    for (const [x, z] of [...trees, ...palms]) {
      g += `<circle cx="${x}" cy="${z}" r="1.12" fill="#354e34" stroke="#a6b881"/>`
    }
    const { rx, rz, z, deckX, deckZ, bridge, run } = pool
    for (let j = 0; j < 3; j++) {
      const a = rx - j * 0.4,
        b = rz - j * 0.4
      g += rect(-a, z - b, 2 * a, 2 * b, '#345255', '#8bacac')
    }
    g +=
      rect(-bridge, z - rz - run, 2 * bridge, 2 * (rz + run), '#88785e') +
      rect(-rx - run, z - bridge, 2 * (rx + run), 2 * bridge, '#88785e') +
      rect(-deckX, z - deckZ, 2 * deckX, 2 * deckZ, '#b09a73')
    g += rect(axis - gate.half, gate.z - 1.37, 2 * gate.half, 1.5, '#8a7955') + cornerMarkup()
    g += rect(watch.x - watch.half, watch.front, 2 * watch.half, watch.depth, '#415654')
    g += rect(watch.x - watch.opening / 2, watch.front - 0.4, watch.opening, 0.7, '#415654', 'none')
    for (const desk of counters)
      g += rect(
        watch.x - desk.u - desk.w / 2,
        watch.front + desk.d - desk.depth / 2,
        desk.w,
        desk.depth,
        '#a07953',
      )
    if (!overview) g += northMark(-22.42, -15.9, 1.39)
  }
  return g
}

export function overviewMarkup(opened = false, print = false) {
  const [roadX, roadZ] = worldPoint(wicket.x, 55)
  const points = path.map((pair) => pair.map((n) => +n.toFixed(3))).join(' ')
  return `<g transform="${gateTransform}">${exteriorMarkup(true)}</g>
      ${galleryMarkup(1, true)}
      ${descentMarkup(true)}
      <g transform="translate(${jailOrigin.join(' ')}) rotate(${(-jailAngle * 180) / Math.PI})">${planMarkup(false, opened, true)}</g>
      <polyline points="${points}" fill="none" stroke="#41311d" stroke-width="${print ? 0.55 : 1.18}"/>
      <polyline points="${points}" fill="none" stroke="#ffcf82" stroke-width="${print ? 0.33 : 0.77}" stroke-dasharray="${print ? '.54 .68' : '.87 1.21'}"/>
      <g fill="#ffe1a6" stroke="#312a1d" stroke-width=".08">
        <path d="M1 -1.1L-1 0 1 1.1 .6 0Z" transform="translate(-10 ${junction})"/>
        <path d="M-1.1 0L0 -2 1.1 0 0 -.4Z" transform="translate(${axis} -26)"/>
        <path d="M-1.1 0L0 -2 1.1 0 0 -.4Z" transform="translate(${galleryX} 0)"/>
        <path d="M-1.1 -1.1L1.1 0 -1.1 1.1 -.7 0Z" transform="translate(0 ${galleryZ})"/>
        <path d="M1 -1.1L-1 0 1 1.1 .6 0Z" transform="translate(7 ${-galleryZ})"/>
        <path d="M0 -1.3L1.1 .85 0 .48 -1.1 .85Z" transform="translate(${roadX} ${roadZ}) rotate(${-gateDegrees})"/>
      </g>${print ? '' : northMark(22, -40, 2.44)}`
}
