import { planMarkup } from '../src/cellar-art.js'

// A self-contained print view, without WebGL, scripts, fonts or image requests.
export function cellarSheet() {
  return `<svg xmlns="http://www.w3.org/2000/svg" xml:lang="ja" viewBox="0 0 960 1250" width="960" height="1250" role="img" aria-labelledby="title desc">
  <title id="title">シャキ城　地下牢の推定図</title>
  <desc id="desc">階段を下りて通路を直進し、右手の覗き穴付きの扉から地下牢へ。入室時の左に牢が五室、右に看守の机と椅子。第20話と視聴者の記憶をもとにした非公式の推定図。</desc>
  <defs>
    <radialGradient id="bg" cx=".53" cy=".38" r=".74">
      <stop stop-color="#2d2d25"/><stop offset="1" stop-color="#141510"/>
    </radialGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse" x="24" y="14">
      <path d="M0 32V0H32" fill="none" stroke="#e3c892" stroke-opacity=".075"/>
    </pattern>
  </defs>
  <rect width="960" height="1250" fill="url(#bg)"/>
  <rect x="22" y="22" width="916" height="1206" fill="none" stroke="#e1c490" opacity=".45"/>
  <rect x="56" y="163" width="848" height="900" fill="url(#grid)"/>
  <path d="M64 151H896M64 1072H896" stroke="#b79e6b" opacity=".55"/>
  <g font-family="'Hiragino Kaku Gothic ProN','Yu Gothic','Noto Sans CJK JP',sans-serif" fill="#f6ecd6">
    <text x="69" y="65" font-family="Georgia,serif" font-size="18" letter-spacing="5" fill="#e7c382">SHAKI CASTLE</text>
    <text x="64" y="118" font-family="'Yu Mincho','Noto Serif CJK JP',serif" font-size="42" letter-spacing="3">シャキ城　地下牢の推定図</text>
    <text x="892" y="113" font-family="Georgia,serif" text-anchor="end" font-size="54" fill="#e8cb90">B1</text>
    <g transform="translate(120,1655) scale(29)">${planMarkup(true)}</g>
    <g font-size="24" transform="translate(444,-53)">
      <path d="M145 827h74" stroke="#ffcd76" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
      <text x="240" y="836">奥への道順</text>
      <path d="M145 887h74m-65-7v14m14-14v14m14-14v14m14-14v14m14-14v14" fill="none" stroke="#e7d0a0" stroke-width="4"/>
      <text x="240" y="896">鉄格子</text>
      <rect x="145" y="941" width="74" height="14" fill="#bea985"/>
      <text x="240" y="957">石壁</text>
    </g>
    <g font-size="22">
      <text x="68" y="1118" fill="#efd29b">第20話</text>
      <text x="202" y="1118">別班員は5人。和田の牢だけが空で、奥に拷問室があります。</text>
      <text x="68" y="1160" fill="#efd29b">配置の仮定</text>
      <text x="202" y="1160">視聴時の記憶を手がかりに、左の壁沿いに5室を描きました。</text>
      <text x="202" y="1195">牢の総数、和田の位置、通路の長さや方角は推定です。</text>
    </g>
  </g>
</svg>\n`
}
