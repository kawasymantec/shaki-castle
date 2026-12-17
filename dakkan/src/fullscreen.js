export function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement)
}

// The HUD and menus are siblings of the WebGL canvas. Keep them together
// when the browser moves the game into its fullscreen layer.
export function initFullscreen(button, showHelp) {
  const root = document.documentElement
  const enter = root.requestFullscreen || root.webkitRequestFullscreen
  const exit = document.exitFullscreen || document.webkitExitFullscreen
  const canToggle = enter && exit && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true)
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches
  const fullscreenWindow = matchMedia('(display-mode: fullscreen)')

  const update = () => {
    const active = isFullscreen()
    // A home-screen launch or F11 can already occupy the entire screen.
    // Only fullscreen sessions started by the page can be closed by it.
    button.hidden = !active && (fullscreenWindow.matches || (standalone && !canToggle))
    const label = active ? '全画面を終了' : '全画面表示'
    button.classList.toggle('expanded', active)
    button.querySelector('span').textContent = active ? '元の表示' : '全画面'
    button.setAttribute('aria-label', label)
    button.title = label + '（F）'
  }
  const failed = () => {
    update()
    if (isFullscreen()) {
      showHelp('全画面を解除できませんでした。ブラウザの全画面終了操作をお試しください。')
    } else if (
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    ) {
      showHelp(
        'Safariの共有メニューで「ホーム画面に追加」を選び、「Webアプリとして開く」があればオンにしてください。ホーム画面の「奪還作戦」から起動すると、ブラウザのバーを隠して遊べます。現在の記録は引き継がれません。',
      )
    } else {
      showHelp(
        'この画面では全画面表示に切り替えられません。ブラウザでゲームを直接開くか、ブラウザの全画面機能をお試しください。',
      )
    }
  }
  button.onclick = async () => {
    if (!canToggle) return failed()
    try {
      if (isFullscreen()) await exit.call(document)
      else await enter.call(root, { navigationUI: 'hide' })
    } catch {
      failed()
    }
  }
  // Escape, the system Back gesture, or switching tabs can also end fullscreen.
  for (const event of ['fullscreenchange', 'webkitfullscreenchange']) {
    document.addEventListener(event, () => {
      showHelp('')
      update()
    })
  }
  document.addEventListener('webkitfullscreenerror', failed)
  fullscreenWindow.addEventListener('change', update)
  update()
}
