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
// Unlock the shared output on the start/resume tap. Safari can suspend it
// again when the game is sent to the background.
export async function unlockAudio() {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state !== 'running') await ctx.resume()
}

// A guard investigating footsteps, a decoy or a radio call hasn't seen us.
// Treat short breaks behind railings and multiple guards as one encounter.
export function detectionSignal() {
  let lastSight = -Infinity,
    urgent = false
  return (guards, time) => {
    let level = -1
    for (const g of guards) if (g.visibleTarget) level = Math.max(level, g.alert)
    if (level < 0) return
    const first = time - lastSight > 0.65
    lastSight = time
    if (first) urgent = false
    if (!urgent && level >= 0.55) {
      urgent = true
      return 'danger'
    }
    if (first) return 'sight'
  }
}

// Short, pitched pulses stay audible through a phone speaker without
// continuously sounding while the player is looking for cover.
export function playSignal(cue) {
  if (!ctx || ctx.state !== 'running') return
  const start = ctx.currentTime
  function pulse(delay, from, to, peak, duration, wave = 'sine') {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = start + delay
    osc.type = wave
    osc.frequency.setValueAtTime(from, t)
    osc.frequency.exponentialRampToValueAtTime(to, t + 0.055)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(peak, t + 0.007)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + duration)
  }
  if (cue === 'sight') {
    pulse(0, 485, 645, 0.23, 0.25, 'triangle')
    pulse(0.063, 825, 968, 0.19, 0.39)
    pulse(0.064, 1650, 1936, 0.042, 0.2)
  } else if (cue === 'danger') {
    for (const t of [0, 0.14]) {
      pulse(t, 494, 370, 0.28, 0.29, 'triangle')
      pulse(t, 988, 740, 0.105, 0.25)
    }
  }
}

export async function audio() {
  await unlockAudio()
  if (!volume) {
    volume = ctx.createGain()
    volume.gain.value = 0
    volume.connect(ctx.destination)
    wind = ambience(205, 0.89)
    water = ambience(2260, 0.59)
    setTimeout(chirp, 840)
  }
  on = !on
  volume.gain.setTargetAtTime(on ? 0.4 : 0, ctx.currentTime, 0.26)
  return on
}
export function listen(t) {
  if (!on) return
  const d = Math.hypot(player.x, player.z)
  wind.gain.setTargetAtTime(0.24 + 0.074 * Math.sin(0.58 * t), ctx.currentTime, 0.24)
  water.gain.setTargetAtTime(0.081 / (0.52 + 0.009 * d * d), ctx.currentTime, 0.37)
}
