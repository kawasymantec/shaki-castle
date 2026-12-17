import { player as p, placeName, teleport, places } from './navigation.js'
import {
  route,
  run,
  reset,
  guide,
  goal,
  crouch,
  lure,
  wait,
  interact,
  restart,
  nagi,
  guards,
  checkpoint,
  tell,
  tick,
} from './mission.js'
import { distance, angle, wrap } from './field.js'
import { paint } from './radar.js'
import { audio, detectionSignal, playSignal, unlockAudio } from './audio.js'
import { initFullscreen, isFullscreen } from './fullscreen.js'
const $ = (id) => document.getElementById(id)
const msg = (id, t) => {
  if ($(id).textContent !== t) $(id).textContent = t
}
let fillPool
const scene = $('scene'),
  fullscreen = $('fullscreen'),
  touch = matchMedia('(pointer:coarse)').matches
const clamp = (x, n) => Math.max(-n, Math.min(n, x))
let music = false
let signals = true
let detection = detectionSignal()
function prepareAudio() {
  if (!signals && !music) return
  unlockAudio().catch(() => {
    if (!$('hud').hidden) tell('音声を開始できません。設定で発見音を入れ直してください', 4)
  })
}
export const state = {
  hour: 22 + 58 / 60,
  playing: false,
  quality: 'auto',
  moved: true,
  lighting: true,
  instant: true,
  keys: new Set(),
  touchX: 0,
  touchY: 0,
  get modal() {
    return run.mode !== 'play'
  },
}
let dragging,
  steering,
  menuMode = '',
  redraw = 0
function release() {
  steering = dragging = null
  state.keys.clear()
  state.touchX = state.touchY = 0
  $('knob').style.transform = ''
}
function mode(next) {
  release()
  run.mode = next
  menuMode = next
  $('screen').hidden = next === 'play'
  $('hud').hidden = next !== 'play'
  msg('displayHelp', '')
  state.moved = true
  if (next === 'play') {
    $('viewControls').append(fullscreen)
    prepareAudio()
    scene.focus({ preventScroll: true })
    redraw = 0
    return
  }
  $('screen').classList.toggle('inner', next !== 'start')
  $('menu').replaceChildren()
  $('screen').scrollTop = 0
  const showMap = next === 'pause' || next === 'lost'
  $('chart').hidden = !showMap
  if (showMap) paint($('full'), true)
  const label = (k, t, copy) => {
    msg('kicker', k)
    msg('title', t)
    $('copy').innerHTML = copy
  }
  function button(id, name, cb) {
    const b = document.createElement('button')
    b.id = id
    b.textContent = name
    b.onclick = cb
    if (!$('menu').children.length) b.className = 'primary'
    $('menu').append(b)
  }
  const resume = () => {
    if (next === 'start') reset()
    mode('play')
  }
  const retry = () => {
    restart()
    mode('play')
  }
  const fresh = () => {
    reset()
    mode('play')
  }
  const controls = touch
    ? '左のパッドで移動、右側をスワイプして視点を操作。'
    : 'WASD で移動、ドラッグか左右キーで視点を操作。'
  let settings = true
  if (next === 'start') {
    teleport({ ...places.find((o) => o.id === 'garden'), yaw: 0.26, pitch: 0.093 })
    state.instant = true
    label(
      '潜入任務　01',
      '奪還作戦',
      '<h2>一人で忍び込み、二人で帰る。</h2><p>西回廊を抜け、北の扉から地下牢へ。相棒のナギを救出し、村の井戸まで連れ帰ろう。</p><p>' +
        controls +
        '右上の地図で敵の向きを確かめ、柱や荷箱の陰でやり過ごそう。</p>',
    )
    button('begin', '潜入開始　→', resume)
    button('help', '操作方法', () => mode('manual'))
  } else if (next === 'pause') {
    label(
      '一時停止',
      goal(),
      '<p>' +
        placeNameSafe() +
        '　／　' +
        elapsed() +
        '</p><p>金の点線は西回廊を経由する道。扉の先は柱廊の突き当たりを左へ。暗い地下通路を抜けたら、右の扉から四番の牢へ。</p><p>最後の記録　' +
        checkpoint() +
        '</p>',
    )
    button('resume', '任務に戻る', resume)
    button('help', '操作方法', () => mode('guide'))
    button('retry', '記録から', retry)
    button('again', '最初から', () => mode('confirm'))
  } else if (next === 'lost') {
    label(
      '再挑戦',
      run.reason,
      (run.clue ? '<p>' + run.clue + '</p>' : '') +
        '<p>最後の記録　' +
        checkpoint() +
        '</p><p>' +
        (run.back
          ? 'ナギは救出済み。二人で再開できます。'
          : '低い箱の後ろではしゃがむと身を隠せます。敵が振り向くまで待つか、隣の通路を試しましょう。') +
        '</p>',
    )
    button('retry', '記録から再開', retry)
    button('help', '操作方法', () => mode('tips'))
  } else if (next === 'won') {
    settings = false
    label(
      '任務達成',
      '二人で帰還',
      '<h2>「ここからは、並んで帰ろう」</h2><p>ナギと井戸の前にたどり着いた。</p><p>所要時間　' +
        elapsed() +
        '　／　再挑戦　' +
        run.retries +
        '回<br>押し返し　' +
        run.escapes +
        '回　／　小鈴　' +
        run.diversions +
        '回</p><b>' +
        (run.seen + run.retries + run.escapes === 0
          ? '静かな帰還　◆'
          : run.escapes === 0
            ? '押し返しなしで帰還'
            : '奪還成功') +
        '</b>',
    )
    button('again', 'もう一度遊ぶ', fresh)
  } else if (next === 'confirm') {
    settings = false
    label('任務の再開', '最初から始める？', '<p>今回の記録を消して、城門前からやり直します。</p>')
    button('cancel', '戻る', () => mode('pause'))
    button('fresh', '最初から', fresh)
  } else {
    settings = false
    label(
      '操作方法',
      '動きを読む',
      '<p>' +
        controls +
        ' ' +
        (touch
          ? '右上の地図で一時停止。'
          : '上下キーで前後移動。I・K で上下を向き、M で地図と一時停止。F で全画面を切り替え。') +
        '</p><p><b>しゃがむ　C</b>　姿勢を低くして荷箱の陰に入る。低い梁もくぐれる。地図の赤い扇は敵の正面。橙色は視界の端で、真横でも見つかる。足音にも注意。敵は最後に見た場所（黄の輪）と、その先を調べる。</p><p><b>アクション　E</b>　扉を開ける、ナギを救出する。鉢合わせした時は往路と帰路に一度ずつ押し返せる。</p><p><b>小鈴　R</b>　足元の鈴を拾い、気づかれる前に使うと、近くの一人が鈴を調べに行く。<br><b>待て・呼ぶ　Q</b>　ナギは自分の歩いた道をたどる。合図で待機と合流を切り替える。</p>',
    )
    button('back', '戻る', () => mode({ manual: 'start', guide: 'pause', tips: 'lost' }[next]))
  }
  if ($('help')) $('help').after(fullscreen)
  else $('menu').append(fullscreen)
  $('notes').innerHTML = settings
    ? `<label><input id="assist" type="checkbox">警戒をゆるめる</label>
       <label>画質<select id="quality"><option value="light">軽量</option><option value="auto">標準</option><option value="high">高精細</option></select></label>
       <span role="group" aria-label="音の設定" style="display:inline-flex">
         <label><input type="checkbox" id="signals">発見音</label>
         <label><input type="checkbox" id="sound">環境音</label>
       </span>`
    : ''
  if (settings) {
    $('assist').checked = run.assist
    $('assist').onchange = (e) => (run.assist = e.target.checked)
    $('quality').value = state.quality
    $('quality').onchange = (e) => {
      state.quality = e.target.value
      fillPool(state.quality !== 'light')
      state.moved = true
    }
    $('signals').checked = signals
    $('signals').onchange = (e) => {
      signals = e.target.checked
      if (signals) prepareAudio()
    }
    $('sound').checked = music
    $('sound').onchange = async () => {
      try {
        music = await audio()
      } catch {
        $('sound').checked = false
      }
    }
  }
}
const placeNameSafe = () => placeName().replace('和田の牢', '五番の牢').replace('拷問室', '奥の小部屋')
const two = (n) => String(n).padStart(2, '0')
const elapsed = () => two(Math.floor(run.seconds / 60)) + '分' + two(Math.floor(run.seconds % 60)) + '秒'
function pause() {
  if (!state.modal) mode('pause')
}
function act(fn) {
  if (!state.modal) {
    fn()
    state.moved = true
  }
}
export function initUI(setWater) {
  fillPool = setWater
  fillPool(true)
  initFullscreen(fullscreen, (message) => {
    if (message) pause()
    msg('displayHelp', message)
    if (message) $('displayHelp').scrollIntoView({ block: 'nearest' })
    state.moved = true
  })
  mode('start')
  $('pause').onclick = $('mini').onclick = pause
  const cmds = { KeyE: interact, KeyC: crouch, KeyR: lure, KeyQ: wait }
  for (const [id, fn] of Object.entries({ use: interact, low: crouch, lure, wait }))
    $(id).onclick = () => act(fn)
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.code === 'KeyF' && !fullscreen.hidden) {
      if (!e.repeat) fullscreen.click()
      return
    }
    if (e.code === 'Escape' && isFullscreen()) return
    if (e.code === 'Escape' || e.code === 'KeyM') {
      if (!e.repeat) {
        if (run.mode === 'pause') mode('play')
        else if ($('back')) $('back').click()
        else pause()
      }
      return
    }
    if (state.modal) return
    e.preventDefault()
    state.keys.add(e.code)
    if (!e.repeat && cmds[e.code]) act(cmds[e.code])
  })
  window.addEventListener('keyup', (e) => state.keys.delete(e.code))
  addEventListener('blur', () => {
    release()
    pause()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause()
  })
  scene.onpointerdown = (e) => {
    if (state.modal || dragging) return
    dragging = { id: e.pointerId, x: e.clientX, y: e.clientY }
    scene.setPointerCapture(e.pointerId)
  }
  scene.onpointermove = (e) => {
    if (e.pointerId !== dragging?.id || state.modal) return
    const sens = Math.PI / Math.max(480, innerWidth * 0.76)
    p.yaw += (e.clientX - dragging.x) * sens
    p.pitch = clamp(p.pitch - (e.clientY - dragging.y) * sens, 1.35)
    Object.assign(dragging, { x: e.clientX, y: e.clientY })
    state.moved = true
  }
  scene.onlostpointercapture = (e) => {
    if (e.pointerId === dragging?.id) dragging = null
  }
  const stick = $('stick')
  stick.onpointerdown = (e) => {
    if (steering != null || state.modal) return
    steering = e.pointerId
    stick.setPointerCapture(steering)
    stick.onpointermove(e)
  }
  stick.onpointermove = (e) => {
    if (steering !== e.pointerId || state.modal) return
    const r = stick.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2
    const edge = r.width * 0.335,
      f = Math.max(Math.hypot(x, y), edge)
    state.touchX = x / f
    state.touchY = -y / f
    $('knob').style.transform = 'translate(' + state.touchX * edge + 'px,' + -state.touchY * edge + 'px)'
  }
  stick.onlostpointercapture = (e) => {
    if (steering === e.pointerId) {
      steering = null
      state.touchX = state.touchY = 0
      $('knob').style.transform = ''
    }
  }
}
export function advance(dt) {
  if (run.instant) {
    detection = detectionSignal()
    state.instant = state.moved = state.lighting = true
    run.instant = false
  }
  if (state.modal) return
  const key = (k) => Number(state.keys.has(k))
  p.yaw += (key('ArrowRight') - key('ArrowLeft')) * dt * 1.92
  p.pitch = clamp(p.pitch + (key('KeyI') - key('KeyK')) * dt * 1.3, 1.35)
  state.moved = true
}
export function simulate(dt, walked) {
  if (!state.modal) {
    tick(dt, walked)
    const cue = detection(guards, run.seconds)
    if (signals && cue) playSignal(cue)
    if (run.mode !== menuMode) mode(run.mode)
  }
  const hour = run.seconds >= 120 ? 23 : 22 + 58 / 60
  if (state.hour !== hour) {
    state.hour = hour
    state.lighting = true
  }
  if (!state.modal) {
    redraw -= dt
    if (redraw <= 0) {
      paint($('radar'))
      redraw = 0.083
    }
  }
}
function command(id, k, s, active = false) {
  const b = $(id)
  b.hidden = !s
  if (!s) return
  if (b.dataset.name !== s) {
    b.innerHTML = '<kbd>' + k + '</kbd>' + s
    b.dataset.name = s
  }
  b.classList.toggle('active', active)
}
export function updateHud() {
  if (state.modal) return
  const nav = guide(),
    dist = distance(p, nav.target),
    f = wrap(angle(p, nav.target) - p.yaw)
  const n = 22 * 3600 + 58 * 60 + Math.floor(run.seconds)
  msg('stage', run.back ? '脱出' : '潜入')
  msg('clock', two(Math.floor(n / 3600) % 24) + ':' + two(Math.floor(n / 60) % 60))
  msg('place', placeNameSafe())
  $('mark').hidden = distance(p, nagi) < 1.8 && Math.abs(wrap(angle(p, nagi) - p.yaw)) < 0.32
  msg('objective', p.floor > 1.1 ? '一階の北回廊へ戻る' : goal())
  $('bearing').style.transform = 'rotate(' + f + 'rad)'
  msg('label', nav.name + '　' + Math.max(1, Math.round(dist)) + ' m')
  $('contact').hidden = !run.watch
  $('rim').style.opacity = run.alert
  if (run.watch) {
    msg(
      'alarm',
      run.watch.name +
        '　' +
        (run.watch.visibleTarget === 'ナギ' ? 'ナギを' : '') +
        (run.watch.signal > 0 ? '仲間に連絡' : run.watch.intent),
    )
    $('gauge').style.transform = 'scaleX(' + run.alert + ')'
    $('contact').style.color = run.alert > 0.5 ? '#ff9375' : '#ffe3a2'
  }
  const dx = distance(nagi, p)
  msg('reserve', '押し返し ' + (run.charge ? '◆' : '◇') + '　小鈴 ' + run.bells)
  msg(
    'companion',
    run.back
      ? 'ナギ ' + (run.hold ? '待機' : dx > 2.6 ? '移動中' : '同行') + '　' + Math.round(dx) + ' m'
      : '',
  )
  const tip =
    run.back && dx > 5 && !run.hold
      ? 'ナギが追いつくのを待とう'
      : run.lowGate && !run.crouch
        ? '低い梁　·　しゃがんでくぐる'
        : run.back && run.hold
          ? 'ナギが待機中　·　呼ぶと合流'
          : run.ttl > 0
            ? run.notice
            : run.back && distance(p, routeEnd) < 1.5
              ? 'ナギを待とう'
              : ''
  msg('feed', tip)
  command('use', 'E', run.near?.[1])
  command('low', 'C', run.crouch ? '立つ' : 'しゃがむ', run.crouch)
  command('wait', 'Q', run.back ? (run.hold ? '呼ぶ' : '待て') : '', run.hold)
  command('lure', 'R', run.bells ? '小鈴' : '')
}
const routeEnd = route[0]
