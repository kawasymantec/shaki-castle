# シャキ城 ｜ SHAKI CASTLE

『VIVANT』に登場するシャキ城をイメージした、個人制作の非公式ウォークスルーです。Three.js と WebGL 2 を使用しています。TBS の映像、俳優の姿や音声、番組ロゴは使用していません。

[シャキ城をブラウザーで探索する](https://kawasymantec.github.io/shaki-castle/)

[![夕暮れの中庭と石の回廊](./courtyard.jpg)](https://kawasymantec.github.io/shaki-castle/)

## 遊び方

WebGL 2 対応のブラウザーで開いてください。スマートフォンは横向きにすると回廊を広く見渡せます。

- 移動は WASD または矢印キーです。Shift を押しながらで速く進みます。ドラッグで見回します。
- タッチ画面では左下のスティックで歩き、ほかの場所をスワイプして見回します。
- ブラウザーが標準配列として認識するゲームパッドでは、左スティックで移動し、右で見回せます。
- M または「見取り図」で階を選び、場所の名前か番号を押すと移動します。水色の矢印は現在地と視線の向きです。
- 地下牢へは、一階の「地下への階段」を選んで正面へ下ります。通路の右手には格子の開いた牢室があります。中庭の北西と南東の階段は二階へ続きます。
- 時刻は下部の目盛りか時間帯の文字で変更します。再生中は一日が約109秒で進みます。画面右上のスピーカーで環境音をオンにできます。
- H またはダブルタップで操作表示を隠せます。同じ操作で戻ります。

## 画質と負荷

右上の「？」から画質を選べます。設定はブラウザーに保存します。ストレージが使えない環境では、開いている間だけ有効です。

| モード | 動作 |
| --- | --- |
| 自動（初期設定） | 移動や時刻変更が続くと、描画時間に合わせて解像度と細部を調整します。操作が止まると陰影と細部を戻します。 |
| 軽量 | 移動中は最も低い解像度の上限を使い、静止時も一部の陰影や光のにじみを省きます。 |
| 高画質 | 静止時の解像度の上限を上げます。ハードウェア描画では輪郭を滑らかにして、水や風の動きも続けます。 |

自動と軽量では、時刻の再生も操作も止まると3Dの再描画を休止します。移動中は水面の映り込みを再利用し、立ち止まると現在の視点に合わせます。地下牢では、階段の出口が視界に入らないときは影を更新する場合を除いて地上の描画を省きます。

[中庭の描画比較](https://kawasymantec.github.io/shaki-castle/compare/) で、水面の反射、光のにじみ、夕日の光芒、接地の陰影を同じ視点で比較できます。画像は比較ページを開いたときだけ読み込みます。

## 制作上の設定

[TBSのロケ地紹介](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/#location2)にあるシェキ・キャラバンサライの写真を参照し、二層のアーチ、木の手すり、石のテラスを囲む水盤、門、煉瓦の回廊を立体化しました。参考にした建築写真には [Wikimediaのシェキの隊商宿](https://en.wikipedia.org/wiki/Shaki_Caravanserai) も含まれます。

劇中の見取り図や現地の実測図を使った復元ではありません。南の大門と北の地下階段、六つの牢室、植栽、装飾、眺望などは、敷地内を歩いて探索できるように構成したものです。独房の鉄格子は第18話の公開写真を参考にしています。見取り図はこの3D作品用で、実在の建物の案内には使えません。歩ける範囲は門の内側から中庭、上下の回廊と地下牢です。外の村や客室の内部は含みません。

太陽の方位や時刻は演出用です。水面は反射用カメラで描画し、太陽光による影のほか、頂点ごとに計算したランプの光、スクリーン空間の遮蔽や光の散乱を合成しています。環境音は Web Audio で生成します。GPU によるハードウェアアクセラレーション推奨です。ソフトウェア描画では、移動中に一部の面の光を頂点ごとに計算します。

## 開発

Node.js 22.12 以降で、このディレクトリから実行します。

```sh
npm ci
npm run dev -- --port 3000
npm test
npm run build
npm run offline
```

- build は通常配信用の dist を作ります。offline は dist と素材埋め込み済みの Shaki-Castle.html を作ります。
- npm test は各移動先、階段、門、鉄格子、水盤の通行判定と、画質の自動調整を検証します。単体版のブラウザーテストは node tools/browser.mjs で実行できます。Chromium のパスが /usr/bin/chromium 以外なら環境変数 CHROME で指定してください。
- `node tools/bench.mjs docs` は Chromium のソフトウェア描画で、中庭と地下牢の視点を左右に振るテストです。表示領域を 1280 × 800 に固定し、32 フレームのうち最初の 6 フレームを除いて集計します。自動調整後の内部画素数も出力します。実機の GPU 性能はこの数値からは分かりません。
- 質感のデータは public/art に加工済みの状態で含まれています。tools/textures.sh は原素材から再加工する際の参考スクリプトです。通常のビルドで実行する必要はありません。

## GitHub Pages への反映

編集用のコードは `src/`、素材は `public/`、配信用にビルドしたファイルは `docs/` にあります。変更後は `npm run pages` でテストと再ビルドを行い、更新したソースと `docs/` を一緒にコミットします。

GitHub の **Settings → Pages** で **Deploy from a branch** を選び、公開元を `main` の `/docs` に設定します。

## 素材

Three.js および Reflector は MIT ライセンスです。public/THREE-LICENSE.txt に許諾文を収録しています。

以下のテクスチャと空のパノラマは [Poly Haven](https://polyhaven.com/license) が CC0 で公開した素材です。法線と粗さを一枚にまとめ、環境遮蔽をベースカラーに合成しました。

- [Castle Wall Slates](https://polyhaven.com/a/castle_wall_slates) — Rob Tuytel
- [Rustic Stone Wall](https://polyhaven.com/a/rustic_stone_wall) — Dimitrios Savva
- [Old Stone Wall](https://polyhaven.com/a/old_stone_wall) — Charlotte Baglioni
- [Cobblestone Floor 07](https://polyhaven.com/a/cobblestone_floor_07) — Rob Tuytel
- [Monastery Stone Floor](https://polyhaven.com/a/monastery_stone_floor) — Amal Kumar
- [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry) — Dimitrios Savva, Rico Cilliers
- [Medieval Wood](https://polyhaven.com/a/medieval_wood) — Rob Tuytel
- [Brown Brick 02](https://polyhaven.com/a/brown_brick_02) — Rob Tuytel
- [Roof Slates 02](https://polyhaven.com/a/roof_slates_02) — Rob Tuytel
- [Square Brick Floor](https://polyhaven.com/a/square_brick_floor) — Dimitrios Savva
- [Grass Ground](https://polyhaven.com/a/grass_ground) — Charlotte Baglioni
- [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) — Rob Tuytel
- [Kloppenheim 06 (Pure Sky)](https://polyhaven.com/a/kloppenheim_06_puresky) — Greg Zaal, Jarod Guest
- [Evening Road 01 (Pure Sky)](https://polyhaven.com/a/evening_road_01_puresky) — Jarod Guest, Sergej Majboroda
