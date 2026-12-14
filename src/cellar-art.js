import { rooms, cells, chamber, walls, jambs, route, door, openDoor, desk, seat } from './cellar-plan.js'

export const basementView = { w: 32, h: 32, cx: 12.3, cz: -36 }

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
  g += '<path d="M-1.45 -30 H1.45 V-22.15 H-1.45Z" fill="#393831"/>'
  for (let i = 0; i < 25; i++) g += box({ x: 0, z: -22.15 - (i + 0.5) * 0.31, w: 2.72, d: 0.056 }, '#a49376')
  for (const x of [-1.5, 1.5]) g += box({ x, z: -26, w: 0.25, d: 7.9 }, wall)
  for (const r of walls) g += box(r, wall)
  for (const r of jambs) g += box(r, '#ddc8a1')
  for (const { bars } of cells) {
    g += box(bars, '#e7d0a0')
    for (let i = -3; i <= 3; i++) g += box({ ...bars, x: bars.x + i * 0.26, w: 0.085, d: 0.38 }, '#e7d0a0')
  }
  const [endX, endZ] = route.at(-1)
  g += `<polyline points="${route.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#ffcd76" stroke-width=".145" stroke-linecap="round" stroke-dasharray=".32 .39"/>
    <path transform="translate(${endX} ${endZ})" d="M.5 0L-.22 -.38 -.06 0 -.22 .38Z" fill="#ffcd76"/>
    <path d="M0 -28.8V-23.5m-.42-.61L0 -23.5l.42-.61" stroke="#fff1cf" stroke-width=".15" fill="none"/>
    <path d="M1.6 -44.1A1.8 1.8 0 0 1 3.4 -42.3" fill="none" stroke="#ffda95" stroke-width=".067" stroke-dasharray=".2 .17"/>`
  g += box(opened ? openDoor : door, '#ffad55')
  g += box(desk, '#d4a76b') + box(seat, '#dfc898')
  g +=
    '<path d="M6.33 -41.55v-.72h.81v.72M5.85 -40.55h.62m.5 -.1h.45" fill="none" stroke="#765334" stroke-width=".1"/>'
  if (overview) return g + '</g>'
  g += '<path d="M0 -49.35l.65 1.98-.65-.36-.65.36Z" fill="#edcd8d"/>'
  g += label(0, -49.66, 'N', 0.86) + label(0, -20.92, '一階へ', 0.93)
  g +=
    '<path d="M1.9 -26.3H4 M1.9 -32.4H4 M1.6 -42.3L3.52 -35.68H6.09 M7 -40.72L9 -38.05H11" stroke="#d5b881" stroke-width=".072" fill="none"/>'
  g += label(5.64, -25.97, '階段') + label(6.12, -32.02, '地下通路')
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
    g += label(20.31, -30.39, '扉の前で', 1.06, '#dfc793')
    g += label(20.31, -28.31, '「覗く」で室内を見る', 1.08)
    g += label(20.31, -26.47, '「扉を開ける」で入室', 1.08)
  }
  return g + '</g>'
}
