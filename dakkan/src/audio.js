import { player } from './navigation.js'
import { daylight } from './garden.js'
let ctx,
  volume,
  wind,
  water,
  on = false
function ambience(frequency, quality) {
  const length = ctx.sampleRate * 6
  const b = ctx.createBuffer(1, length, ctx.sampleRate)
  const v = b.getChannelData(0)
  for (let i = 0; i < length; i++) v[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain()
  source.buffer = b
  source.loop = true
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  filter.Q.value = quality
  source.connect(filter).connect(gain).connect(volume)
  source.start()
  return gain
}
function chirp() {
  if (
    on &&
    daylight.value > 0.33 &&
    player.z > -22 &&
    (player.z > 0 || player.floor >= 0) &&
    !document.hidden
  ) {
    const start = ctx.currentTime
    for (let i = 0; i < 3; i++) {
      const b = ctx.createOscillator(),
        gain = ctx.createGain(),
        t = start + 0.17 * i
      b.frequency.setValueAtTime(1900 + Math.random() * 560, t)
      b.frequency.exponentialRampToValueAtTime(3440, t + 0.066)
      b.frequency.exponentialRampToValueAtTime(2430, t + 0.132)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.013, t + 0.031)
      gain.gain.linearRampToValueAtTime(0, t + 0.132)
      b.connect(gain).connect(volume)
      b.start(t)
      b.stop(t + 0.136)
    }
  }
  setTimeout(chirp, 5200 + Math.random() * 12300)
}
export async function audio() {
  if (!ctx) {
    ctx = new AudioContext()
    volume = ctx.createGain()
    volume.gain.value = 0
    volume.connect(ctx.destination)
    wind = ambience(205, 0.89)
    water = ambience(2260, 0.59)
    setTimeout(chirp, 840)
  }
  on = !on
  if (on) await ctx.resume()
  volume.gain.setTargetAtTime(on ? 0.4 : 0, ctx.currentTime, 0.26)
  return on
}
export function listen(t) {
  if (!on) return
  const d = Math.hypot(player.x, player.z)
  wind.gain.setTargetAtTime(0.24 + 0.074 * Math.sin(0.58 * t), ctx.currentTime, 0.24)
  water.gain.setTargetAtTime(0.081 / (0.52 + 0.009 * d * d), ctx.currentTime, 0.37)
}
