import {
  rooms,
  cells,
  chamber,
  clerestory,
  walls,
  jambs,
  route,
  door,
  openDoor,
  desk,
  seat,
} from './cellar-plan.js'

import { jailAngle, jailLocal, bend, arc, tunnelHalf } from './descent-plan.js'
export const basementView = { w: 32, h: 23, cx: 12.3, cz: -40.6 }

// The in-game plan and print sheet share the same metric coordinates.
export function planMarkup(print = false, opened = false, overview = false) {
  const fmt = (v) => +v.toFixed(3)
  const box = ({ x, z, w, d }, fill) =>
    `<rect x="${fmt(x - w / 2)}" y="${fmt(z - d / 2)}" width="${fmt(w)}" height="${fmt(d)}" fill="${fill}"/>`
  const label = (x, z, t, size = 1, color = '#f7e7c6') =>
    `<text x="${x}" y="${z}" font-size="${size}" fill="${color}" text-anchor="middle">${t}</text>`
  const wall = '#bea985'
  let g = '<g stroke="none">'
  for (const r of rooms) {
    const color = r === chamber ? '#654337' : r.wada ? '#80572f' : cells.includes(r) ? '#353a3b' : '#484332'
    g += box(r, color)
  }
  if (!overview) {
    const incoming = [[bend[0], bend[1] - 0.48], ...arc].map(([x, z]) => jailLocal(x, z)).join(' ')
    g += `<g fill="none" stroke-linejoin="round">
      <polyline points="${incoming}" stroke="${wall}" stroke-width="${tunnelHalf * 2 + 0.64}"/>
      <polyline points="${incoming}" stroke="#393831" stroke-width="${tunnelHalf * 2}"/>
      <polyline points="${incoming}" stroke="#ffcd76" stroke-width=".15" stroke-dasharray=".32 .39"/>
    </g>`
  }
  for (const r of walls) g += box(r, wall)
  g += box({ ...clerestory, d: 0.34 }, '#b4edff')
  for (const r of jambs) g += box(r, '#ddc8a1')
  for (const { bars, opening } of cells) {
    g += `<path d="M${opening.x - opening.w / 2} ${opening.z}h${opening.w}" stroke="#ffbe68" stroke-width=".15" stroke-dasharray=".18 .095"/>`
    g += box(bars, '#e7d0a0')
    for (let i = -3; i <= 3; i++) g += box({ ...bars, x: bars.x + i * 0.26, w: 0.085, d: 0.38 }, '#e7d0a0')
  }
  const [endX, endZ] = route.at(-1)
  g += `<polyline points="${route.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#ffcd76" stroke-width=".145" stroke-linecap="round" stroke-dasharray=".32 .39"/>
    <path transform="translate(${endX} ${endZ})" d="M.5 0L-.22 -.38 -.06 0 -.22 .38Z" fill="#ffcd76"/>

    <path d="M1.6 -44.1A1.8 1.8 0 0 1 3.4 -42.3" fill="none" stroke="#ffda95" stroke-width=".067" stroke-dasharray=".2 .17"/>`
  g += box(opened ? openDoor : door, '#ffad55')
  g += box(desk, '#d4a76b') + box(seat, '#dfc898')
  g +=
    '<path d="M6.33 -41.55v-.72h.81v.72M5.85 -40.55h.62m.5 -.1h.45" fill="none" stroke="#765334" stroke-width=".1"/>'
  if (overview) return g + '</g>'
  // The detail is intentionally aligned with the final approach.
  const angle = (jailAngle * 180) / Math.PI
  g += `<g transform="translate(-1.74 -48.7) rotate(${angle})"><path d="M0 -1.18L.62 .86 0 .52 -.62 .86Z" fill="#edcd8d"/></g>`
  g += label(-1.74 + Math.sin(jailAngle) * 1.78, -48.38 - Math.cos(jailAngle) * 1.78, 'N', 0.86)
  g += label(-1.78, -44.95, '高窓', 0.87, '#b4edff')
  g += `<path d="M-.75 -45.35L${clerestory.x} ${clerestory.z}" stroke="#b4edff" stroke-width=".075"/>`
  g += label(7.74, -32.14, '右へ約30°', 1)
  g +=
    '<path d="M1.6 -32.94L3.12 -32.4H4.51 M1.6 -42.3L3.52 -35.68H6.09 M7 -40.72L9 -38.05H11" stroke="#d5b881" stroke-width=".072" fill="none"/>'
  g += label(10.28, -35.3, '覗き穴付きの扉', 1.04, '#ffcf8a')
  g += label(15.24, -37.71, '看守の机と椅子', 1.04)
  for (const [i, c] of cells.entries()) {
    if (!print && (i === 2 || c.wada)) continue
    g += label(c.x, c.z + (c.wada ? -0.13 : 0.29), c.wada ? '和田の牢' : '牢室', c.wada ? 0.69 : 0.86)
  }
  if (print) {
    const wada = cells.find((c) => c.wada)
    g += label(wada.x, wada.z + 0.94, '空室', 0.64, '#ffdc9c')
    g += label(12.73, -44.59, '地下牢', 1.05)
    g += label(23.36, -44.44, '拷問室', 0.97)
  } else {
    g += label(13.36, -44.7, '地下牢', 1.06)
    g += label(23.3, -45.18, '拷問室', 0.97)
  }
  return g + '</g>'
}
