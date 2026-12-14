import { currentLevel, places, player, placeName, teleport } from './navigation.js'
import { PI, clamp } from './build.js'
import { audio } from './audio.js'
const $ = (s) => document.querySelector(s)
const all = (s) => [...document.querySelectorAll(s)]
const map = $('#map'),
  guide = $('#guide'),
  slider = $('#hour')
const icon = (selector, id) => $(selector + ' use').setAttribute('href', '#' + id)
function label(el, str) {
  el.title = str
  el.setAttribute('aria-label', str)
}
export const state = {
  hour: 1010 / 60,
  playing: false,
  quality: 'auto',
  moved: true,
  lighting: true,
  instant: true,
  keys: new Set(),
  touchX: 0,
  touchY: 0,
  get modal() {
    return guide.open || map.open
  },
}
let lastMinute = -1
function setHour(t) {
  state.hour = t
  state.lighting = true
  const minutes = Math.round(t * 60)
  if (minutes === lastMinute) return
  lastMinute = minutes
  slider.value = minutes
  const clock = [Math.floor(minutes / 60) % 24, minutes % 60].map((n) => ('0' + n).slice(-2)).join(':')
  $('time').textContent = clock
  slider.setAttribute('aria-valuetext', clock)
  $('.track').style.setProperty('--elapsed', (t / 24) * 100 + '%')
  const index = t < 5 || t >= 18.8 ? 3 : t < 9 ? 0 : t < 15.25 ? 1 : 2
  icon('.reading', ['sunrise', 'sun', 'sunset', 'moon'][index])
  all('#presets button').forEach((b, i) => b.classList.toggle('active', i === index))
}
function play(v) {
  state.playing = v
  icon('#flow', v ? 'pause' : 'play')
  label($('#flow'), v ? '時間を止める' : '時間を進める')
}
export function advance(dt) {
  if (state.playing && !state.modal) setHour((state.hour + dt * 0.22) % 24)
}
let lastYaw
export function updateHud() {
  const title = placeName()
  if ($('#area').textContent !== title) $('#area').textContent = title
  if (lastYaw === player.yaw) return
  lastYaw = player.yaw
  $('#dial').setAttribute('transform', 'rotate(' + (-player.yaw * 180) / PI + ' 54 54)')
  for (let t of all('#dial text'))
    t.setAttribute(
      'transform',
      'rotate(' + (player.yaw * 180) / PI + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')',
    )
}

function floorPlan(level) {
  const list = places.filter((d) => d.level === level)
  all('#floors button').forEach((b) => b.classList.toggle('selected', +b.dataset.floor === level))
  const rec = (x, z, w, h, fill = 'none', stroke = '#d8c296') =>
    '<rect x="' +
    x +
    '" y="' +
    z +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    fill +
    '" stroke="' +
    stroke +
    '"/>'
  const cellar = level === 0
  const [w, h, cz] = cellar ? [22, 28, -33] : [44, 56, 4]
  let g = ''
  const steps = (x, z) =>
    Array.from({ length: 13 }, (_, i) => rec(x, z + i * 0.57, 2.3, 0.57, '#756448')).join('')
  if (cellar) {
    g += rec(-5.65, -44, 11.3, 13, '#3e392d') + rec(-1.45, -31, 2.9, 9, '#434438') + steps(-1.15, -29.7)
    for (let j = 0; j < 3; j++)
      for (let s of [-1, 1]) {
        let x = s < 0 ? -5.65 : 1.69
        g += rec(x, -44 + j * 4.3, 3.96, 4.3, '#242421')
        if ((s > 0 && j !== 1) || (s < 0 && j === 1))
          g += rec(1.69 * s - 0.21, -41.85 + j * 4.3 + s * 1.25 - 0.52, 0.42, 1.04, '#3f3930', 'none')
      }
  } else {
    g += rec(-18, -22, 36, 44, '#615843') + rec(-14, -18, 28, 36, level === 1 ? '#34362e' : '#23231e')
    for (let s of [-1, 1]) {
      for (let i = -18; i <= 18; i += 4) {
        g += rec(s * 14 - 0.4, i - 0.4, 0.8, 0.8, '#ecd6a7')
        if (i >= -14 && i <= 14) g += rec(i - 0.4, s * 18 - 0.4, 0.8, 0.8, '#ecd6a7')
      }
      if (level === 1)
        for (let j of [-1, 1]) g += rec(j * 4.2 - 2.95, s * 10.8 - 4.68, 5.9, 9.36, '#4e6040', '#819367')
      g += steps(s * 8 - 1.15, s * 14 - 3.5)
    }
    if (level === 1) {
      g +=
        rec(-6.64, -5.23, 13.28, 10.46, '#325056', '#9bc6c6') +
        rec(-0.92, -5.6, 1.84, 11.2, '#88785e') +
        rec(-7, -1, 14, 2, '#88785e') +
        rec(-3.2, -2.7, 6.4, 5.4, '#88785e')
      g += rec(-4.88, 22, 9.76, 7.9, '#534b38') + rec(-1.45, -23.45, 2.9, 1.5, '#8a7955')
    }
  }
  const here = currentLevel() === level
  const px = player.x,
    pz = player.z
  const marker = here
    ? '<g transform="translate(' +
      px +
      ' ' +
      pz +
      ') rotate(' +
      (player.yaw * 180) / PI +
      ') scale(' +
      w / 44 +
      ')"><path d="M0 -3.3 L1.6 0 H-1.6Z" fill="#94dcff" stroke="none"/><circle r="1.15" fill="#62bcfb" stroke="white" stroke-width=".28"/></g>'
    : ''
  let pins = '',
    links = ''
  list.forEach((d, i) => {
    const attr = 'data-to="' + d.id + '"'
    const left = 50 + 100 * (d.x / w),
      top = 50 + (100 * (d.z - cz)) / h
    const offset = here && Math.hypot(d.x - px, d.z - pz) < w * 0.074 ? 10 : 0
    pins +=
      '<button ' +
      attr +
      ' aria-label="' +
      d.title +
      '" style="left:' +
      (left + offset) +
      '%;top:' +
      top +
      '%">' +
      (i + 1) +
      '</button>'
    links += '<button ' + attr + '><b>0' + (i + 1) + '</b>' + d.title + '</button>'
  })
  $('#drawing').innerHTML =
    '<div style="position:relative"><svg viewBox="' +
    -w / 2 +
    ' ' +
    (cz - h / 2) +
    ' ' +
    w +
    ' ' +
    h +
    '">' +
    g +
    marker +
    '</svg>' +
    pins +
    '</div>'
  $('#places').innerHTML = links + (here ? '<div class="legend"><i></i>現在地</div>' : '')
  for (const btn of all('[data-to]')) {
    btn.onclick = () => {
      teleport(places.find((d) => d.id === btn.dataset.to))
      map.close()
      state.moved = state.instant = true
      dismiss()
    }
  }
}
function dismiss() {
  $('#tips').classList.add('dismiss')
}
function reset() {
  state.keys.clear()
  state.touchX = state.touchY = 0
  $('#stick div').style.transform = ''
}
function openMap() {
  reset()
  floorPlan(currentLevel())
  map.showModal()
}
const clean = () => {
  document.body.classList.toggle('clean')
  $('#hud').inert = document.body.classList.contains('clean')
}
export function initUI() {
  const options = all('#quality button')
  const selectQuality = (value) => {
    if (!options.some((b) => b.dataset.quality === value)) return
    state.quality = value
    for (const btn of options) btn.setAttribute('aria-pressed', btn.dataset.quality === value)
    state.moved = state.instant = true
  }
  const key = 'shaki-quality'
  // Local storage can be unavailable in private browsers or file previews.
  try {
    selectQuality(localStorage.getItem(key))
  } catch {}
  for (const btn of options)
    btn.onclick = () => {
      selectQuality(btn.dataset.quality)
      try {
        localStorage.setItem(key, state.quality)
      } catch {}
    }
  setHour(state.hour)
  $('#mapBtn').onclick = openMap
  $('#help').onclick = () => {
    reset()
    guide.showModal()
  }
  all('.close,.back').forEach((b) => (b.onclick = () => b.closest('dialog').close()))
  all('dialog').forEach((d) => {
    d.onclick = (e) => {
      if (e.target === d) d.close()
    }
    d.onclose = () => $('#scene').focus()
  })
  all('#floors button').forEach((b) => (b.onclick = () => floorPlan(+b.dataset.floor)))
  $('#flow').onclick = () => play(!state.playing)
  slider.oninput = () => {
    play(false)
    setHour(+slider.value / 60)
  }
  slider.onchange = () => slider.blur()
  for (let b of all('#presets button'))
    b.onclick = () => {
      play(false)
      setHour(+b.dataset.t)
    }
  $('#sound').onclick = async () => {
    let on = await audio()
    icon('#sound', on ? 'soundOn' : 'soundOff')
    $('#sound').setAttribute('aria-pressed', on)
    label($('#sound'), on ? '環境音をオフ' : '環境音をオン')
  }
  if (!document.fullscreenEnabled) $('#fullscreen').hidden = true
  $('#fullscreen').onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }
  document.onfullscreenchange = () => {
    icon('#fullscreen', document.fullscreenElement ? 'small' : 'full')
    label($('#fullscreen'), document.fullscreenElement ? '全画面を終了' : '全画面表示')
  }
  window.addEventListener('blur', reset)
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (e.code === 'KeyM' && !guide.open && !e.repeat) map.open ? map.close() : openMap()
    if (state.modal) return
    if (e.code === 'KeyH' && !e.repeat) clean()
    if (e.code === 'Escape' && document.body.classList.contains('clean')) clean()
    if (e.target !== slider && /^(Arrow|Key[WASD]|Shift)/.test(e.code)) {
      e.preventDefault()
      state.keys.add(e.code)
      dismiss()
    }
  })
  window.addEventListener('keyup', (e) => state.keys.delete(e.code))
  const canvas = $('#scene')
  let drag,
    lastTap = 0
  canvas.onpointerdown = (e) => {
    if (drag) return
    canvas.focus()
    canvas.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, dist: 0 }
  }
  canvas.onpointermove = (e) => {
    if (e.pointerId !== drag?.id) return
    let x = e.clientX - drag.x,
      y = e.clientY - drag.y
    let factor = 1.52 / Math.min(innerHeight, innerWidth)
    player.yaw -= x * factor
    player.pitch = clamp(player.pitch + y * factor, -1.45, 1.46)
    drag.x = e.clientX
    drag.y = e.clientY
    drag.dist += Math.hypot(x, y)
    state.moved = true
    dismiss()
  }
  canvas.onpointerup = (e) => {
    if (e.pointerId !== drag?.id) return
    const now = performance.now()
    if (drag.dist < 5) {
      if (now - lastTap < 330) {
        clean()
        lastTap = 0
      } else lastTap = now
    }
    drag = null
  }
  canvas.onlostpointercapture = (e) => {
    if (e.pointerId === drag?.id) drag = null
  }
  const joy = $('#stick')
  joy.onpointerdown = (e) => {
    joy.setPointerCapture(e.pointerId)
    joy.onpointermove(e)
  }
  joy.onpointermove = (e) => {
    if (!joy.hasPointerCapture(e.pointerId)) return
    let { x, y, width } = joy.getBoundingClientRect(),
      r = width * 0.32
    let a = e.clientX - x - width / 2,
      b = e.clientY - y - width / 2,
      l = Math.max(r, Math.hypot(a, b))
    state.touchX = a / l
    state.touchY = -b / l
    joy.firstElementChild.style.transform = 'translate(' + (a * r) / l + 'px,' + (b * r) / l + 'px)'
  }
  joy.onlostpointercapture = reset
}
