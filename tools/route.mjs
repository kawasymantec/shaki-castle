import { room as watch } from '../src/watch-plan.js'
import { pool } from '../src/court-plan.js'
import { overviewMarkup } from '../src/approach-art.js'
import { basin, path, well, wicket, worldPoint } from '../src/approach-plan.js'
import { axis, gate, jailPoint } from '../src/descent-plan.js'
import { door } from '../src/cellar-plan.js'

// Keep the street, ground floor and cellar at one scale and bearing.
export function routeSheet() {
  const x0 = 715,
    y0 = 692,
    scale = 10.18
  const serif = "'Yu Mincho','Hiragino Mincho ProN','Noto Serif CJK JP',serif"
  function leader([u, v], x, y, title, anchor = 'start') {
    const x1 = x0 + u * scale,
      y1 = y0 + v * scale
    const end = x + (anchor === 'start' ? -12 : 12)
    const bend = end + (anchor === 'start' ? -30 : 30)
    return `<path d="M${x1} ${y1}L${bend} ${y - 7}H${end}" stroke="#c8af80" stroke-width="1.6" fill="none"/>
    <circle cx="${x1}" cy="${y1}" r="4.2" fill="#ffe0a4"/>
    <text x="${x}" y="${y}" font-size="22" text-anchor="${anchor}">${title}</text>`
  }
  function caption(x, y, num, title, lines) {
    return `<g transform="translate(${x} ${y})">
      <text font-family="Georgia,serif" font-size="23" fill="#efc783" letter-spacing="2">${num}</text>
      <text x="55" font-family="${serif}" font-size="30" fill="#ffe1a7">${title}</text>
      ${lines.map((t, i) => `<text y="${num === '03' ? 36 + i * 30 : 45 + i * 33}" font-size="21">${t}</text>`).join('')}
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" xml:lang="ja" viewBox="0 0 1080 1500" width="1080" height="1500" role="img" aria-labelledby="title desc">
  <title id="title">シャキ城　村から地下牢までの推定経路</title>
  <desc id="desc">左下の坂を上って南西の大門を通り、ドーム天井の広間で水盤を回り、木の天井の下を進みます。中庭の手前で左の一段を上がり、西回廊を北へ。中庭を右手に見ながら進み、北西角で右折すると北回廊の左手に両開き扉があります。柱廊の先で左の階段を下り、狭い通路の突き当たりを左折します。その先で緩く右に曲がり、しばらく進むと右手に牢屋の扉があります。</desc>
  <defs>
    <radialGradient id="bg" cx=".48" cy=".41" r=".68"><stop stop-color="#353329"/><stop offset="1" stop-color="#141610"/></radialGradient>
    <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse" x="36" y="20">
      <path d="M0 42V0H42" fill="none" stroke="#d8c99c" stroke-opacity=".068"/>
    </pattern>
  </defs>
  <rect width="1080" height="1500" fill="url(#bg)"/>
  <rect x="22" y="22" width="1036" height="1456" fill="none" stroke="#b89f70" opacity=".54"/>
  <rect x="52" y="145" width="976" height="1210" fill="url(#grid)"/>
  <path d="M64 135H1016M64 1364H1016" stroke="#b79e6b" opacity=".55"/>
  <g font-family="'Hiragino Kaku Gothic ProN','Yu Gothic','Noto Sans CJK JP',sans-serif" fill="#f6ecd6">
    <text x="68" y="61" font-family="Georgia,serif" font-size="17" letter-spacing="5" fill="#e7c382">SHAKI CASTLE</text>
    <text x="64" y="111" font-family="${serif}" font-size="42" letter-spacing="2">村からシャキ城の地下牢へ</text>
    <path d="M707 96H773" fill="none" stroke="#ffcf82" stroke-width="4" stroke-dasharray="6 8" stroke-linecap="round"/>
    <text x="793" y="104" font-size="22" fill="#f7db9b">推定経路</text>
    <g transform="translate(980 93)" fill="#ffdf9f">
      <text y="-25" text-anchor="middle" font-family="Georgia,serif" font-size="19">N</text>
      <circle r="21" fill="none" stroke="#c7a76c"/>
      <path d="M0 -17 L9 13 0 8 -9 13Z"/>
    </g>
    <g transform="translate(${x0} ${y0}) scale(${scale})" stroke-width=".16" stroke-linejoin="round" stroke-linecap="round" fill="none">
      ${overviewMarkup(false, true)}
    </g>
    ${leader([0, -4], 464, 729, '中庭の小道', 'end')}
    ${leader([0, pool.z], 909, 777, '石のテラス')}
    ${leader([0, -14], 885, 529, '二階への石段')}
    ${leader(jailPoint(door.x, door.z), 519, 596, '牢屋の扉', 'end')}
    ${leader([axis, -26.5], 853, 413, '柱廊')}
    ${leader([axis, gate.z], 859, 455, '両開き扉')}
    ${caption(369, 172, '03', '地下牢への道', [
      '柱を4本過ぎたら左の階段へ。',
      '暗い道の突き当たりを左折。',
      'その先で緩く右に曲がり、右の扉へ。',
    ])}
    ${caption(80, 582, '02', '西回廊から北回廊へ', [
      '中庭の手前で左の一段を上がります。',
      '中庭を右手に、西回廊を北へ。',
      '北西角で右折し、左手の両開き扉へ。',
    ])}
    ${leader(worldPoint(0.76, 16.5), 387, 812, '中庭へのアーチ', 'end')}
    ${leader([watch.x, watch.front + 2], 885, 945, '監視室')}
    ${leader(worldPoint(basin.x, basin.z), 645, 1004, '八角形の大門の間')}
    ${leader(worldPoint(wicket.x, wicket.z), 290, 938, 'くぐり戸', 'end')}
    ${leader(worldPoint(well.x, well.z), 461, 1181, '石造りの井戸')}
    ${caption(645, 1106, '01', '南西の大門', [
      '左下のオルコ村の坂道から出発。',
      '井戸を右に見て石段を上り、大門の',
      '左寄りにあるくぐり戸から入ります。',
    ])}
    ${leader(path[0], 405, 1307, 'オルコ村の坂道')}
    <g font-size="20" fill="#e0d4b8">
      <text x="66" y="1410">玄関と中庭はシェキ歴史地区の世界遺産推薦書（2017年、33頁、図2.11）を参照しました。</text>
      <text x="66" y="1446">北は散策マップの上方向です。村からの距離、城内の経路、地下階段と牢の配置は推定です。</text>
    </g>
  </g>
</svg>\n`
}
