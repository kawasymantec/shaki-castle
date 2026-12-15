import {
  entranceView,
  exteriorMarkup,
  galleryMarkup,
  courtView,
  overviewView,
  overviewMarkup,
} from './approach-art.js'
import { well, street, localPoint, corner } from './approach-plan.js'
import { gateSide, gateClear, doubleDoor, toggleGate, gate, jailLocal, jailAngle } from './descent-plan.js'
import { roomAt, chamber, cells, door } from './cellar-plan.js'
import { descentView, descentMarkup } from './descent-art.js'
import { basementView, planMarkup } from './cellar-art.js'
import {
  byWatchDoor,
  toggleWatchDoor,
  watchDoor,
  inDoorSwing,
  videoDesk,
  room as watchRoom,
} from './watch-plan.js'
import {
  tour,
  startTour,
  currentLevel,
  domeView,
  passageView,
  watchEntrance,
  watchViews,
  courtDetails,
  descentDetails,
  places,
  player,
  placeName,
  teleport,
  byDoor,
  outsideCell,
  atPeephole,
  peek,
  toggleDoor,
  doorState,
} from './navigation.js'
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
  const tourBtn = $('#tourBtn')
  tourBtn.hidden = !tour.active && currentLevel() !== 3
  const tourLabel = tour.active ? '自動歩行を止める' : '自動で地下牢へ'
  if ($('#tourBtn span').textContent !== tourLabel) {
    $('#tourBtn span').textContent = tourLabel
    icon('#tourBtn', tour.active ? 'pause' : 'play')
  }
  const watch = byWatchDoor(player)
  const paired = gateSide(player) && (!doubleDoor.open || player.z > gate.z || Math.cos(player.yaw) < -0.05)
  const panel = watch ? watchDoor : paired ? doubleDoor : doorState
  const showDoor = !tour.active && (watch || paired || byDoor()) && panel.progress === Number(panel.open)
  $('#doorActions').hidden = !showDoor
  if (showDoor) {
    dismiss()
    $('#peek').hidden = watch || paired || doorState.open || !outsideCell()
    const peekLabel = atPeephole() ? '離れる' : '覗く'
    if ($('#peek span').textContent !== peekLabel) $('#peek span').textContent = peekLabel
    const blocked = paired ? !gateClear(player.z) : watch && inDoorSwing(player.x, player.z)
    $('#openDoor').disabled = blocked
    $('#openDoor kbd').hidden = blocked
    const text = blocked
      ? '扉から少し離れてください'
      : (watch ? '監視室の扉を' : paired ? '両開き扉を' : '扉を') + (panel.open ? '閉じる' : '開ける')
    if ($('#openDoor span').textContent !== text) $('#openDoor span').textContent = text
  }
  if (lastYaw === player.yaw) return
  lastYaw = player.yaw
  $('#dial').setAttribute('transform', 'rotate(' + (-player.yaw * 180) / PI + ' 54 54)')
  for (let t of all('#dial text'))
    t.setAttribute(
      'transform',
      'rotate(' + (player.yaw * 180) / PI + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')',
    )
}

function destination(id) {
  const view = [...watchViews, ...courtDetails, ...descentDetails].find((d) => d.id === id)
  if (view) return view
  if (id === 'watchdoor') return watchEntrance
  if (id === 'passage') return passageView
  const place = id === 'dome' ? domeView : places.find((place) => place.id === id)
  if (id !== 'monitor') return place
  // Step back on portrait displays so both angled columns remain visible.
  const distance = clamp((2.68 * innerHeight) / innerWidth, 2.11, 2.34)
  return { ...place, x: watchRoom.x - videoDesk.u + distance, pitch: -Math.atan(0.41 / distance) }
}
function floorPlan(level) {
  const overview = level === 4
  const list = overview
    ? ['village', 'gate', 'west', 'stairs', 'door'].map((id) => places.find((d) => d.id === id))
    : places.filter((d) => d.level === level)
  all('#floors button').forEach((b) => b.classList.toggle('selected', +b.dataset.floor === level))
  const cellar = level === 0
  const exterior = level === 3
  const views = [
    basementView,
    courtView,
    { w: 38, h: 51, cx: 0, cz: 0 },
    entranceView,
    overviewView,
    descentView,
  ]
  const { w, h, cx, cz } = views[level]
  $('#overviewNote').hidden = !overview
  map.classList.toggle('cellar', cellar || level === 5)
  map.classList.toggle('exterior', exterior)
  map.classList.toggle('descent', level === 5)
  $('#map h2').textContent = [
    '地下牢の推定図',
    '城内見取り図',
    '城内見取り図',
    '城門への道',
    '村から地下牢へ',
    '地下への道順',
  ][level]
  $('#outsideNote').hidden = !exterior
  $('#insideNote').hidden = level !== 1
  $('#upperNote').hidden = level !== 2
  $('#descentNote').hidden = level !== 5
  $('#cellarNote').hidden = !cellar
  let g
  if (overview) g = overviewMarkup(doorState.open)
  else if (exterior) g = exteriorMarkup()
  else if (cellar) g = planMarkup(false, doorState.open)
  else if (level === 5) g = descentMarkup()
  else g = galleryMarkup(level)
  const here = overview || currentLevel() === level
  const [px, pz] = exterior
    ? localPoint(player.x, player.z)
    : cellar
      ? jailLocal(player.x, player.z)
      : [player.x, player.z]
  const yaw = player.yaw + (exterior ? corner.angle : cellar ? jailAngle : 0)
  const marker = here
    ? '<g transform="translate(' +
      px +
      ' ' +
      pz +
      ') rotate(' +
      (yaw * 180) / PI +
      ') scale(' +
      w / (cellar || level === 5 ? 57 : 44) +
      ')"><path d="M0 -3.3 L1.6 0 H-1.6Z" fill="#94dcff" stroke="none"/><circle r="1.15" fill="#62bcfb" stroke="white" stroke-width=".28"/></g>'
    : ''
  let pins = '',
    links = ''
  list.forEach((d, i) => {
    const attr = 'data-to="' + d.id + '"'
    // Centre each room number inside the room, clear of its doorway.
    // The arrow always follows the exact position and bearing of the camera.
    const [u, v] = cellar ? jailLocal(d.x, d.z) : [d.x, d.z]
    const room = cellar && roomAt(u, v)
    let [x, z] = [u, v]
    if (exterior) [x, z] = d.id === 'well' ? [well.x, well.z] : localPoint(u, v)
    else if (cellar) {
      if (cells.includes(room) || room === chamber) [x, z] = [room.x, room.z]
      if (d.id === 'door') x = door.x
      if (d.id === 'jail') x += 1.81
    } else if (level === 5 && d.pin) [x, z] = d.pin
    const left = 50 + 100 * ((x - cx) / w),
      top = 50 + (100 * (z - cz)) / h
    const close =
      here &&
      (!cellar || room === roomAt(px, pz)) &&
      Math.hypot(x - px, z - pz) < w * (cellar ? 0.076 : 0.074)
    const offset = close && level === 2 ? 10 : 0
    const active = close && level !== 2 ? ' class="nearby"' : ''
    pins +=
      '<button ' +
      attr +
      active +
      ' aria-label="' +
      d.title +
      '" style="left:' +
      (left + offset) +
      '%;top:' +
      top +
      '%">' +
      (i + 1) +
      '</button>'
    links += '<button ' + attr + active + '><b>0' + (i + 1) + '</b>' + d.title + '</button>'
    if (d.id === 'monitor')
      links += '<button data-to="watchdoor"><b aria-hidden="true">→</b>監視室の前</button>'
    if (level === 1 && d.id === 'gate')
      links +=
        '<button data-to="dome"><b aria-hidden="true">↗</b>ドームを見上げる</button><button data-to="passage"><b aria-hidden="true">→</b>中庭へのアーチ</button>'
  })
  $('#drawing').innerHTML =
    '<div style="position:relative"><svg viewBox="' +
    (cx - w / 2) +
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
  const walk = {
    0: ['landing', '踊り場から自動で歩く'],
    4: ['village', '村から自動で歩く'],
    5: ['stairs', '両開き扉から自動で歩く'],
  }[level]
  $('#places').innerHTML =
    links +
    (here ? '<div class="legend"><i></i>現在地</div>' : '') +
    (level === 2
      ? ''
      : '<div class="legend route">' + (cellar ? '奥への道順' : '地下牢への道順') + '</div>') +
    (walk ? '<button id="fromVillage">' + walk[1] + '</button>' : '')
  if (walk)
    $('#fromVillage').onclick = () => {
      map.close()
      startTour(walk[0])
      state.instant = state.moved = true
      dismiss()
    }
  for (const btn of all('[data-to]')) {
    btn.onclick = () => {
      teleport(destination(btn.dataset.to))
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
function openMap(level = currentLevel()) {
  reset()
  floorPlan(level)
  map.showModal()
}
const clean = () => {
  document.body.classList.toggle('clean')
  $('#hud').inert = document.body.classList.contains('clean')
}
export function initUI(setWater) {
  const water = $('#fillPool')
  water.onchange = () => {
    setWater(water.checked)
    state.moved = true
  }
  if (water.checked) setWater(true)
  const options = all('#quality button')
  const selectQuality = (value) => {
    if (!options.some((b) => b.dataset.quality === value)) return
    state.quality = value
    for (const btn of options) btn.setAttribute('aria-pressed', btn.dataset.quality === value)
    state.moved = true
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
  const hour = new URLSearchParams(location.search).get('hour')
  setHour(hour !== null && Number(hour) >= 0 && Number(hour) < 24 ? Number(hour) : state.hour)
  $('#mapBtn').onclick = () => openMap()
  $('#tourBtn').onclick = () => {
    if (tour.active) tour.active = false
    else {
      startTour(localPoint(player.x, player.z)[1] >= street.start ? 'village' : 'entrance')
      state.instant = true
    }
    reset()
    dismiss()
    state.moved = true
    $('#scene').focus()
  }
  $('#peek').onclick = () => {
    if (!peek()) return
    reset()
    state.instant = state.moved = true
    $('#scene').focus()
  }
  $('#openDoor').onclick = () => {
    if (
      !(byWatchDoor(player) ? toggleWatchDoor(player) : gateSide(player) ? toggleGate(player) : toggleDoor())
    )
      return
    reset()
    state.moved = true
    $('#scene').focus()
  }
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
    if (e.code === 'Escape' && tour.active) {
      tour.active = false
      state.moved = true
    }
    if (tour.active && (e.code === 'KeyF' || e.code === 'KeyE')) return
    if (!e.repeat && e.code === 'KeyF') $('#peek').click()
    if (!e.repeat && e.code === 'KeyE') $('#openDoor').click()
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
    if (x || y) tour.active = false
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

  // A shared link can start in the cellar or with the floor guide open.
  function followLink() {
    const hash = location.hash.slice(1)
    const links = new Map([
      ['tour', 'village'],
      ['west-tour', 'passage'],
      ['descent', 'stairs'],
      ['night-vision', 'landing'],
      ['descent-map', 'fork'],
      ['entry-map', 'entrance'],
      ['route-map', 'village'],
      ['cellar-map', 'corridor'],
      ['peek', 'door'],
    ])
    const id = links.get(hash) ?? hash
    const place = destination(id)
    if (!place) return
    if (guide.open) guide.close()
    if (map.open) map.close()
    reset()
    if (hash === 'tour' || hash === 'west-tour' || hash === 'descent' || hash === 'night-vision') {
      startTour(id)
      dismiss()
    } else teleport(place)
    if (hash === 'peek') peek()
    state.moved = state.instant = true
    if (hash === 'route-map') openMap(4)
    else if (hash === 'entry-map' || hash === 'cellar-map' || hash === 'descent-map') openMap()
  }
  window.addEventListener('hashchange', followLink)
  followLink()
}
