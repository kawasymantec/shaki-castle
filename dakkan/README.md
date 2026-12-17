# 奪還作戦

[ゲームを始める](https://kawasymantec.github.io/shaki-castle/dakkan/)　·　[シャキ城を散策する](https://kawasymantec.github.io/shaki-castle/)

シャキ城の散策用3Dマップを利用した、ブラウザ向けの一人称ステルスゲームの試作です。大門から入り、地下牢に囚われた相棒のナギを助け、二人で村の井戸に戻ります。散策版の公開ファイルとは独立しています。

## 遊び方

WebGL 2 対応ブラウザで上の「ゲームを始める」を開きます。オフラインで遊ぶ場合は、下の手順で作成した `Dakkan-Sakusen-3D.html` をブラウザで開きます。端末のファイルプレビューで動かない場合は、ブラウザで開くか、下の開発用サーバーからアクセスしてください。

|操作|パソコン|タッチ|
|---|---|---|
|歩く|WASD、前後は上下キーでも可|左パッド|
|視点|ドラッグ、左右キー、上下は I / K|画面の右側をスワイプ|
|しゃがむ、立つ|C|しゃがむ、立つ|
|扉を開く、救出、押し返し|E|場面ごとのボタン|
|拾った小鈴を使う|R|小鈴|
|ナギを待機させる、呼び戻す|Q|待て、呼ぶ|
|一時停止、地図、設定|M または通常表示で Esc|右上の地図、停止ボタン|
|全画面の切り替え|F または全画面ボタン|「全画面」または一時停止ボタンの隣の四隅のアイコン|

- 開始画面と一時停止メニューの「全画面」で、地図や操作ボタンも含めて画面いっぱいに表示します。「元の表示」または同じアイコンで解除できます。全画面中は、ブラウザが Esc を全画面の解除に使うことがあります。
- iPhone などで直接切り替えられない場合は、Safari で[ゲーム版](https://kawasymantec.github.io/shaki-castle/dakkan/)を開き、共有メニューから「ホーム画面に追加」を選びます。「Webアプリとして開く」があればオンにし、追加したアイコンから起動するとブラウザのバーを隠せます。現在のタブの記録は引き継がれないため、任務開始前の設定がおすすめです。

- 金の点線が西回廊を通る参考経路です。右上の地図は視点に合わせて回転し、一時停止中の全体図は北が上です。
- 地図上で見張りの正面は赤、視界の端は橙で示します。真横でも人影が見えていれば振り向きます。左の警戒ゲージが満ちると直前の記録地点からやり直せます。
- 警戒中は見失った場所（地図の黄の輪）や、それまでに見た移動方向の先まで歩いて調べます。近くの見張りも確認に来ることがあります。小鈴で気を引いている間や救出直後も、見張りは周りを見ています。
- 柱廊では両側のアーチの奥にも入れます。低い荷箱ではしゃがむと身を隠せます。ナギも見つかるため、帰りは位置を見ながら進んでください。
- 往路と帰路で押し返しを一度ずつ使えます。小鈴は近くを通ると拾います。見張りの携行品は演出用です。発見時に記録地点から再開するルールです。
- 北の扉から柱廊を抜け、突き当たりで左の階段へ。暗視は自動です。低い梁をくぐり、左折して右に緩く曲がった先の右側に牢の扉があります。入口から四番目の格子に近づき、救出を選んでください。
- ナギは救出したときにほほえみ、見張りに気づかれると表情が引き締まります。二人とも井戸の前に着くとクリアです。
- 「発見音」は初期状態でオンです。自分かナギの姿を見られると短い上昇音が鳴ります。警戒ゲージが半分を超えて危険が迫ると、低い音が二度鳴ります。小鈴や足音の調査だけでは鳴りません。「環境音」は初期状態でオフです。開始画面と一時停止画面で個別に変更できます。
- 画質「軽量」では解像度と細部を抑え、水盤の水面反射を省きます。「警戒をゆるめる」を選ぶと見つかるまでの猶予が延びます。

## 記録から再開

城門前から出発し、道中で9回、自動で記録されます。「記録から再開」で戻れるのは最新の地点です。ページの再読み込みやタブを閉じると記録は消えます。

|区間|記録地点|
|---|---|
|開始|城門前|
|潜入|西回廊入口 → 北の扉 → 階段下 → 牢の入口|
|救出|四番の牢|
|脱出|地下通路 → 帰りの階段 → 北回廊 → 西回廊出口|

北の扉、四番の牢、北回廊では、再開したときにしゃがんでいます。救出後はナギも一緒です。北回廊では両開き扉の西の荷箱に隠れた状態で、北西の角を向いています。

## 編集とテスト

Node.js 22.12 以上を推奨します。このディレクトリ（`dakkan/`）で実行します。

```sh
npm ci
npm run dev
npm test
npm run offline
```

- `npm run build` はウェブ配信用の `dist/` を作成します。`npm run offline` は配布用の単一HTMLも作成します。
- `src/mission.js` に救出、同行、チェックポイント、`src/patrol.js` に見回りと捜索があります。`src/field.js` が遮蔽物、`src/cast.js` が人物と荷箱の配置、`src/radar.js` が地図、`src/ui.js` が操作画面です。
- 人物の骨格は `src/rig.js`、頭部は `src/heads.js` です。`src/people.js` で各人物の動きを制御します。見張りの制服は `src/wardrobe.js`、装備と腕の動きは `src/patrol-costume.js` にあります。
- ナギの衣装とブーツは `src/nagi-outfit.js`、立ち姿と歩行は `src/nagi-pose.js` にあります。歩幅は移動距離に合わせ、踏み切りでは足の前側に体重を移してかかとを上げます。
- ナギの表情と視線は `src/nagi.js`、瞳と唇の内側の描画は `src/eyes.js` で調整できます。救出時には息を吐いてから頬がゆるみ、警戒時には見張りの方向に顔を向けます。救出後のチェックポイントから再開するときは、この救出演出を繰り返しません。
- `src/occlusion.js` は歩行用の余白を除いた柱・壁・動く扉・荷箱で視線を判定します。`tools/vision.mjs` は左右の視野を7種類のフレームレートで確認し、段差と柱の区別、捜索後の復帰も検証します。
- `tools/patrol.mjs` は見張りの反応、捜索と復帰、応援、遮蔽物の判定を検証します。`tools/mission.mjs` は通常の壁判定・移動速度での往復に加え、全記録地点からの再開後60秒間の安全と、北回廊で発見されてからの再開・脱出を検証します。ほかに散策版の通路、照明、表示のテストを含みます。
- `tools/feedback.mjs` は見張りの視認と発見音の同期、複数の見張りがいるときの重複防止、救出と警戒に伴うナギの表情の変化を検証します。
- `tools/nagi.mjs` はナギの立ち姿、つま先の反り、歩幅を検証します。歩行、しゃがみ、方向転換を組み合わせ、平地で靴底が接地するかを変形後の頂点から調べます。
- `node tools/review.mjs` は Linux の /usr/bin/chromium でオフライン版を開いて表示・操作を確認します。`node tools/review.mjs scenes` は開発サーバーで各エリアの画面を撮影します。撮影用の地点移動は製品の操作には含まれません。


## 素材

Three.js および Reflector は MIT ライセンスです。public/THREE-LICENSE.txt に許諾文を収録しています。

日本語は [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp)、時計や距離の数字は [Rajdhani Bold](https://github.com/google/fonts/tree/main/ofl/rajdhani) を使います。どちらも SIL Open Font License 1.1 で、許諾文を `public/NotoSansJP-OFL.txt` と `public/Rajdhani-OFL.txt` に収録しています。ゲーム内で使う文字を抽出した WOFF2 を同梱しているため、プレイ時に外部のフォント配信サービスへ接続しません。

新しい文字を追加した場合は、上記の配布元から元のフォントを取得し、Python に fontTools と Brotli を入れた環境で `python3 tools/fonts.py 'NotoSansJP[wght].ttf' Rajdhani-Bold.ttf` を実行すると再生成できます。通常のビルドには Python は不要です。

顔と衣装の素材（portraits、patrol、guard、nagi）は本作の架空の人物用に生成した画像です。顔の立体化には [MediaPipe の標準顔モデル](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/modules/face_geometry/data/canonical_face_model.obj)の三角形の接続情報を使用し、各人物の画像から取得した位置と深度に置き換えました。Apache License 2.0 の許諾文を public/MEDIAPIPE-LICENSE.txt に同梱しています。顔の座標は制作時に取得済みで、ゲームの実行にカメラや外部通信は不要です。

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
