import { sightRange, outerAngle } from './patrol.js'
import { chart, mapGrid, reach, distance } from './field.js'
import { player } from './navigation.js'
import { crates, beam } from './field.js'
import { run, nagi, items, guards, route, guide } from './mission.js'
import { gate } from './descent-plan.js'
const { step, w, h, top, left } = chart
const gold = '#ffd285',
  teal = '#75eedb',
  red = '#ff8b6c'
const floor = document.createElement('canvas')
floor.width = w
floor.height = h
const tex = floor.getContext('2d')
tex.fillStyle = '#0a1d2a'
tex.fillRect(0, 0, w, h)
for (let i = 0; i < mapGrid.length; i++)
  if (mapGrid[i]) {
    tex.fillStyle =
      mapGrid[i - 1] && mapGrid[i + 1] && mapGrid[i - w] && mapGrid[i + w] ? '#405969' : '#7a9094'
    tex.fillRect(i % w, Math.floor(i / w), 1, 1)
  }
const tau = Math.PI * 2
export function paint(el, big = false) {
  const c = el.getContext('2d'),
    m = big ? 9.3 : 14.8
  c.save()
  c.fillStyle = '#071725'
  c.fillRect(0, 0, el.width, el.height)
  c.translate(el.width / 2, el.height / 2)
  if (!big) c.rotate(-player.yaw)
  c.scale(m, m)
  if (big) c.translate(16, 0)
  else c.translate(-player.x, -player.z)
  c.drawImage(floor, left - step / 2, top - step / 2, w * step, h * step)
  function dot(x, z, r, color, outline = '#091821') {
    c.beginPath()
    c.arc(x, z, r, 0, tau)
    c.fillStyle = color
    c.fill()
    c.lineWidth = 2 / m
    c.strokeStyle = outline
    c.stroke()
  }
  function text(x, z, s, col, size = 18) {
    c.save()
    c.translate(x, z)
    c.scale(1 / m, 1 / m)
    c.textAlign = 'center'
    c.font = '700 ' + size + 'px Rajdhani, "Noto Sans JP", sans-serif'
    c.lineWidth = 5
    c.strokeStyle = '#05131d'
    c.strokeText(s, 0, 0)
    c.fillStyle = col
    c.fillText(s, 0, 0)
    c.restore()
  }
  function triangle(x, z, yaw, color, r) {
    c.save()
    c.translate(x, z)
    c.rotate(yaw)
    c.beginPath()
    c.moveTo(0, -r)
    c.lineTo(r * 0.66, r * 0.77)
    c.lineTo(0, r * 0.5)
    c.lineTo(-r * 0.66, r * 0.77)
    c.closePath()
    c.fillStyle = color
    c.strokeStyle = '#02141b'
    c.lineWidth = 0.17
    c.fill()
    c.stroke()
    c.restore()
  }
  // Reference route through the west gallery. It never moves the player.
  c.beginPath()
  for (let i = 0; i < route.length; i++) {
    const v = route[i]
    c.lineTo(v.x, v.z)
  }
  c.strokeStyle = big ? '#efd99cbd' : '#fff1c09c'
  c.lineWidth = big ? 0.19 : 0.12
  c.setLineDash([0.32, 0.43])
  c.stroke()
  c.setLineDash([])
  for (const g of guards) {
    if (!big && distance(g, player) > 24) continue
    if (g.stun <= 0) {
      const rim = outerAngle(g)
      function sector(from, to, count, fill, outline) {
        c.beginPath()
        c.moveTo(g.x, g.z)
        for (let i = 0; i <= count; i++) {
          const side = from + ((to - from) * i) / count
          const a = g.gaze + side
          const range = sightRange(g, run.crouch, Math.abs(side))
          const d = reach(g, a, range, run.crouch)
          c.lineTo(g.x + Math.sin(a) * d, g.z - Math.cos(a) * d)
        }
        c.closePath()
        c.fillStyle = fill
        c.fill()
        c.strokeStyle = outline
        c.lineWidth = 0.064
        c.stroke()
      }
      for (const k of [-1, 1])
        sector(k * g.half, k * rim, 15, g.alert ? '#ff94266e' : '#ffae5334', '#ffce878f')
      sector(-g.half, g.half, 42, g.alert ? '#ff572c9c' : '#f57e555e', '#ff956ec4')
      if (g.task === 'check' && g.mark) {
        c.beginPath()
        c.arc(g.mark.x, g.mark.z, 0.48, 0, tau)
        c.lineWidth = 0.09
        c.strokeStyle = '#ffcb77'
        c.stroke()
      }
    }
    if (g.stun) dot(g.x, g.z, big ? 0.52 : 0.4, '#a6b6b9')
    else
      triangle(
        g.x,
        g.z,
        g.gaze,
        g.task === 'track' ? '#ff462c' : g.divert ? '#ffce77' : red,
        big ? 0.83 : 0.67,
      )
    if (g.alert || g.divert) text(g.x, g.z - 0.7, g.task === 'track' ? '!' : '?', gold, 26)
  }
  for (const b of crates) {
    c.save()
    c.translate(b.x, b.z)
    c.rotate(-b.rot)
    c.fillStyle = b.h < 1.6 ? '#ad8c68' : '#654f3d'
    c.strokeStyle = '#f9d9a3'
    c.lineWidth = 0.075
    c.fillRect(-b.w / 2, -b.d / 2, b.w, b.d)
    c.strokeRect(-b.w / 2, -b.d / 2, b.w, b.d)
    c.restore()
  }
  c.fillStyle = '#dba964'
  c.fillRect(beam.x - 0.18, beam.z - 0.65, 0.36, 1.3)
  const target = guide().target
  for (const i of items) if (!i.used) dot(i.x, i.z, 0.25, gold)
  if (run.back || distance(player, nagi) < 9 || big) dot(nagi.x, nagi.z, 0.5, teal)
  if (distance(player, target) > 1.15 || big) {
    c.save()
    c.translate(target.x, target.z)
    c.rotate(0.7854)
    c.strokeStyle = gold
    c.lineWidth = 0.19
    c.strokeRect(-0.5, -0.5, 1, 1)
    c.restore()
  }
  triangle(player.x, player.z, player.yaw, '#fff6da', big ? 1.22 : 0.94)
  if (big) {
    for (const [x, z, t] of [
      [-41, 44, '井戸'],
      [-30, 24, '南西の大門'],
      [-17, 6, '西回廊'],
      [0, 7, '水盤'],
      [gate.x + 5, -23, '北の扉'],
      [-4, -38, '左の階段'],
      [-32, -30, '地下牢'],
    ])
      text(x, z, t, '#f6e3c1', 20)
    text(player.x, player.z - 1.8, '現在地', '#ffffff')
    text(nagi.x, nagi.z + 2.6, 'ナギ', teal)
  }
  c.restore()
  if (!big) {
    c.save()
    c.translate(el.width / 2, el.height / 2)
    const a = -player.yaw
    c.fillStyle = gold
    c.font = '700 23px Rajdhani, sans-serif'
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.fillText('N', 164 * Math.sin(a), -164 * Math.cos(a))
    c.restore()
  }
}
