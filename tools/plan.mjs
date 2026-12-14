import { descentMarkup } from '../src/descent-art.js'
import { planMarkup } from '../src/cellar-art.js'

// A self-contained print view, without WebGL, scripts, fonts or image requests.
export function cellarSheet() {
  return `<svg xmlns="http://www.w3.org/2000/svg" xml:lang="ja" viewBox="0 0 960 1410" width="960" height="1410" role="img" aria-labelledby="title desc">
  <title id="title">シャキ城　地下への道順と牢の推定図</title>
  <desc id="desc">北側回廊の両開き扉を抜けて柱廊の先を左へ。踊り場がある階段を下り、暗視で通路を進んで突き当たりを左折。その先で右に約30度曲がり、奥の高窓の手前で通常の映像に戻る。右手の扉から地下牢へ入ると左に牢が五室、右に看守の机と椅子。第20話と視聴者の記憶をもとにした非公式の推定図。</desc>
  <defs>
    <radialGradient id="bg" cx=".53" cy=".38" r=".74">
      <stop stop-color="#2d2d25"/><stop offset="1" stop-color="#141510"/>
    </radialGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse" x="24" y="14">
      <path d="M0 32V0H32" fill="none" stroke="#e3c892" stroke-opacity=".075"/>
    </pattern>
  </defs>
  <rect width="960" height="1410" fill="url(#bg)"/>
  <rect x="22" y="22" width="916" height="1366" fill="none" stroke="#e1c490" opacity=".45"/>
  <rect x="56" y="163" width="848" height="1100" fill="url(#grid)"/>
  <path d="M64 151H896M64 671H896M64 1268H896" stroke="#b79e6b" opacity=".55"/>
  <g font-family="'Hiragino Kaku Gothic ProN','Yu Gothic','Noto Sans CJK JP',sans-serif" fill="#f6ecd6">
    <text x="69" y="65" font-family="Georgia,serif" font-size="18" letter-spacing="5" fill="#e7c382">SHAKI CASTLE</text>
    <text x="64" y="118" font-family="'Yu Mincho','Noto Serif CJK JP',serif" font-size="38" letter-spacing="3">シャキ城　地下への道順と牢の推定図</text>
    <text x="892" y="113" font-family="Georgia,serif" text-anchor="end" font-size="54" fill="#e8cb90">B1</text>
    <g transform="translate(562 900) scale(15.5)">${descentMarkup(false, true)}</g>
    <g font-size="21" fill="#efd29b">
      <text x="68" y="205">01　北側回廊から</text>
      <text x="68" y="718">02　緩く右に曲がった先</text>
      <text x="893" y="718" text-anchor="end" fill="#ded4bb" font-size="19">進行方向を上にした拡大図</text>
    </g>
    <g transform="translate(153 2050) scale(25.5)">${planMarkup(true)}</g>
    <path d="M590 1213h66" stroke="#ffcd76" stroke-width="4" stroke-dasharray="8 9" stroke-linecap="round"/>
    <text x="682" y="1220" font-size="21">地下牢への道順</text>
    <g font-size="20">
      <text x="68" y="1313" fill="#efd29b">通路の推定</text>
      <text x="207" y="1313">柱は左右4本ずつとし、正面の階段と脇道は見える範囲を描きました。</text>
      <text x="68" y="1354" fill="#efd29b">地下牢</text>
      <text x="207" y="1354">牢の総数や和田の位置、各通路の長さと方角は推定です。</text>
    </g>
  </g>
</svg>\n`
}
