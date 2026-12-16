# シャキ城 ｜ SHAKI CASTLE

『VIVANT』に登場するシャキ城をイメージした、個人制作の非公式ウォークスルーです。Three.js と WebGL 2 を使用しています。TBS の映像、俳優の姿や音声、番組ロゴは使用していません。

ゲーム版の[『奪還作戦』を遊ぶ](https://kawasymantec.github.io/shaki-castle/dakkan/)　·　[ゲームの操作方法と編集用ソース](./dakkan/)

[城門前から歩く](https://kawasymantec.github.io/shaki-castle/)　·　[村から地下牢まで自動で歩く](https://kawasymantec.github.io/shaki-castle/#tour)　·　[西回廊の手前から自動で歩く](https://kawasymantec.github.io/shaki-castle/#west-tour)　·　[全体図を開く](https://kawasymantec.github.io/shaki-castle/#route-map)　·　[経路図だけを見る（SVG）](https://kawasymantec.github.io/shaki-castle/route.svg)

[両開き扉から自動で歩く](https://kawasymantec.github.io/shaki-castle/#descent)　·　[地下道の見取り図](https://kawasymantec.github.io/shaki-castle/#descent-map)　·　[柱廊](https://kawasymantec.github.io/shaki-castle/#colonnade)　·　[階段の分岐](https://kawasymantec.github.io/shaki-castle/#fork)　·　[踊り場](https://kawasymantec.github.io/shaki-castle/#landing)

[中庭から歩く](https://kawasymantec.github.io/shaki-castle/#garden)　·　[地下通路から歩く](https://kawasymantec.github.io/shaki-castle/#corridor)　·　[扉から覗く](https://kawasymantec.github.io/shaki-castle/#peek)　·　[地下の見取り図を開く](https://kawasymantec.github.io/shaki-castle/#cellar-map)　·　[図だけを見る（SVG）](https://kawasymantec.github.io/shaki-castle/cellar.svg)

[夜の北回廊から自動で歩く](https://kawasymantec.github.io/shaki-castle/?hour=21#descent)　·　[格子欄間と両開き扉](https://kawasymantec.github.io/shaki-castle/?hour=21#north-door)　·　[三連アーチ](https://kawasymantec.github.io/shaki-castle/?hour=21#bays)　·　[左階段を見下ろす](https://kawasymantec.github.io/shaki-castle/?hour=21#flight)　·　[階段下から見上げる](https://kawasymantec.github.io/shaki-castle/?hour=21#look-up)

[アーチ窓と板戸](https://kawasymantec.github.io/shaki-castle/#elbow)　·　[左折後の縦格子](https://kawasymantec.github.io/shaki-castle/#after-turn)　·　[格子の並ぶ牢屋部屋](https://kawasymantec.github.io/shaki-castle/?hour=21#jail)

[踊り場から暗視の区間を自動で歩く](https://kawasymantec.github.io/shaki-castle/#night-vision)　·　[階段下の暗視カメラ](https://kawasymantec.github.io/shaki-castle/#dark)　·　[牢屋前の高窓](https://kawasymantec.github.io/shaki-castle/#window)

[![夕暮れの中庭と石の回廊](./courtyard.jpg)](https://kawasymantec.github.io/shaki-castle/#garden)

[南側回廊の監視室の前から歩く](https://kawasymantec.github.io/shaki-castle/#watchdoor)　·　[室内を見渡す](https://kawasymantec.github.io/shaki-castle/#watch)　·　[モニターを見る](https://kawasymantec.github.io/shaki-castle/#monitor)

## 遊び方

WebGL 2 対応のブラウザーで開いてください。スマートフォンは横向きにすると回廊を広く見渡せます。

- 最初の場所は城門前です。さらに手前の[オルコ村の坂道](https://kawasymantec.github.io/shaki-castle/#village)から歩くと、右側に[井戸](https://kawasymantec.github.io/shaki-castle/#well)があります。
- 門前の石段を上り、建物の南西の角にある大門のくぐり戸を通ります。八角形の[大門の間](https://kawasymantec.github.io/shaki-castle/#gate)に入ると、中央の水盤の真上に[レンガのドーム](https://kawasymantec.github.io/shaki-castle/#dome)が見えます。水盤を回り、木の天井の下を進むと、[中庭へのアーチ](https://kawasymantec.github.io/shaki-castle/#passage)が見えます。中庭の手前で左の一段を上がって[西回廊](https://kawasymantec.github.io/shaki-castle/#west)へ。中庭を右手に北へ進み、北西の角で右折します。北回廊を中央の石階段から一区画東へ進むと、左手に地下へ通じる[両開き扉](https://kawasymantec.github.io/shaki-castle/#stairs)があります。
- 城外の「自動で地下牢へ」か、見取り図の「全体」から「村から自動で歩く」を選ぶと、地下牢の扉の前まで歩きます。見取り図の「地下道」では両開き扉から自動で歩けます。見取り図を開くと一時停止します。移動、見回す操作、Esc、または停止ボタンで手動に切り替えられます。
- 移動は WASD または矢印キーです。Shift を押しながらで速く進みます。ドラッグで見回します。
- タッチ画面では左下のスティックで歩き、ほかの場所をスワイプして見回します。
- ブラウザーが標準配列として認識するゲームパッドでは、左スティックで移動し、右で見回せます。
- M または「見取り図」で階を選び、場所の名前か番号を押すと移動します。水色の矢印は現在地と視線の向きです。金色の点線は散策用の経路です。
- 一階の「地下への両開き扉」を E か画面のボタンで開け、左右の柱を4本過ぎると分岐です。右は行き止まり。正面では左に下り階段があり、その右に短い上り段と奥へ続く通路があります。地下牢へは左の階段を下ります。踊り場の左手には小部屋があります。
- 左の階段を下り切ると、照明のない細い通路で自動的に青緑色の暗視映像に切り替わります。突き当たりを左折し、その先で緩く右へ曲がってください。
- 通路の奥にある高窓に近づくと、一瞬白飛びして通常の映像に戻ります。右手が[覗き穴付きの扉](https://kawasymantec.github.io/shaki-castle/#door)です。引き返すと暗い区間で再び暗視に切り替わります。見取り図の「地下牢」から「踊り場から自動で歩く」を選ぶと、この区間を通って扉まで歩きます。
- 扉の前で「覗く」（F）を選ぶと、覗き穴に視点が合います。「扉を開ける」（E）を押して前進すると、左手に5室の牢、右の壁沿いに看守の机と椅子が見えます。扉の動く範囲から離れると、同じキーで閉められます。見取り図から室内に直接移動した場合は扉が開いています。
- [水盤のテラス](https://kawasymantec.github.io/shaki-castle/#water)から中央の小道をまっすぐ進むと、大木の間の石階段で二階へ上がれます。[北のバルコニー](https://kawasymantec.github.io/shaki-castle/#north)からは庭と水盤を一望できます。
- 中庭の水盤は初期状態で石底と内側の段が見えます。右上の「？」を開き「水を張る」を選ぶと、水面に回廊が映ります。
- 時刻は下部の目盛りか時間帯の文字で変更します。再生中は一日が約109秒で進みます。画面右上のスピーカーで環境音をオンにできます。
- 屋外の灯りは[17時30分に点灯](https://kawasymantec.github.io/shaki-castle/?hour=17.5#garden)し、23時に消えます。消灯後は[月明かりの中庭](https://kawasymantec.github.io/shaki-castle/?hour=23#garden)や[北回廊](https://kawasymantec.github.io/shaki-castle/?hour=23#north-door)を歩けます。大門の間や地下の照明は残ります。
- H またはダブルタップで操作表示を隠せます。同じ操作で戻ります。

## 画質と負荷

右上の「？」から画質を選べます。ソフトウェア描画では「自動」で陰影を保つ負荷が大きいため、歩きやすさを優先するときは「軽量」をお試しください。設定はブラウザーに保存します。ストレージが使えない環境では、開いている間だけ有効です。

| モード | 動作 |
| --- | --- |
| 自動（初期設定） | 端末に合わせて描画解像度の上限を決めます。石の凹凸、花や樹木、接地部分の陰影を歩行中も保ちます。 |
| 軽量 | 解像度の上限を下げます。細かな装飾や植栽を減らし、光のにじみと接地部分の陰影を省きます。 |
| 高画質 | 解像度の上限を上げ、細かな形状と柔らかい影を使います。ハードウェア描画では輪郭を滑らかにして、水や風の動きも続けます。 |

どのモードでも、歩行・見回し・停止で解像度、形状、材質や陰影の設定は変わりません。表示サイズやモードを変更すると解像度を計算し直します。自動と軽量では、時刻の再生も操作も止まると3Dの再描画を休止します。

建物を位置と材質で分けて、カメラの視野に入る区画を調べます。壁の向こうの部屋は、アーチや扉を通して見える範囲に絞って描画します。水盤の反射用カメラは「水を張る」を選んだときだけ使い、視点・時刻の変化が小さい間は反射画像を再利用します。地下で階段の出口が見えない間は、地上に戻るまで太陽の影の再計算を保留します。

[旧配置での描画比較](https://kawasymantec.github.io/shaki-castle/compare/) で、水面の反射、光のにじみ、夕日の光芒、接地の陰影を同じ視点で比較できます。画像は比較ページを開いたときだけ読み込みます。

## 制作上の設定

[TBSのロケ地紹介](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/#location2)にあるシェキ・キャラバンサライの写真を参照し、二層のアーチ、木の手すり、石のテラスを囲む水盤、門、煉瓦の回廊を立体化しました。参考にした建築写真には [Wikimediaのシェキの隊商宿](https://en.wikipedia.org/wiki/Shaki_Caravanserai) も含まれます。

### 中庭の配置

[朝6時08分の北回廊から大木とヤシを見る](https://kawasymantec.github.io/shaki-castle/?hour=6.13333#trees)

[世界遺産推薦書の33頁、図2.11](https://whc.unesco.org/document/171552#page=33)の回廊の内縁を基準にしました。図面から読み取った幅と奥行きの比は約201対342、水盤の中心までの距離は南端から奥行きの約27％です。散策マップでは幅21、奥行き36、南端から水盤の中心まで9.9としています。これらは図面の比率をもとにしたモデル内の寸法です。

- [番組公式の中庭写真](https://x.com/TBS_VIVANT/status/2090997390589522320)と[現地の二階からの写真](https://commons.wikimedia.org/wiki/File:G%C3%B3rny_ksaverey.jpg)を照合し、水盤の北側に長い芝生を二面、間に一本の石畳の小道を通しました。小道の左右にはバラとヤシを植えています。
- [TBSの撮影現場の写真](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/#location2)と[第20話の場面写真](https://www.tbs.co.jp/VIVANT_tbs/story/img/ep20/ep20_27.jpg)を参考に、四方から渡れる石のテラスと透かし欄干を配置しました。水位は場面によって異なる可能性があり、満水時の反射は散策用の演出です。
- [現地の石階段の写真](https://tabilapin.com/azerbaijan-sheki-travel/)から二階に上がる外階段を北側の大木の間に一か所設けました。実際の階段の総数や、地下への接続は未確認です。

### 石の欄干、柱、敷石と石階段

[水盤の欄干を間近で見る](https://kawasymantec.github.io/shaki-castle/?hour=11.98333#railing)　·　[西回廊の足元を見る](https://kawasymantec.github.io/shaki-castle/?hour=10.3#paving)　·　[中庭の石階段を上る](https://kawasymantec.github.io/shaki-castle/?hour=15.3#stone-stairs)

城門から地下の柱廊まで、石積みの角やアーチの縁には所々に欠けを設けました。水盤では欄干の花模様を石の厚みまで彫り抜き、下端には水染みを加えています。日差しを受ける木の手すりは上面を褪せた色にしました。これらの傷や変色の位置は散策用に設定しています。

[一階の回廊の写真](https://www.seigaku.ac.jp/news/ken/12101/)と[TBSの回廊写真](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/img/location2_ph6.webp)を見比べ、石積みの柱と煉瓦の柱で角の丸みを変えました。赤茶や砂色の敷き材には目地の陰と小さな傾きを付けています。[外階段の写真](https://tabilapin.com/azerbaijan-sheki-travel/)に合わせ、手すりの下は勾配に沿って続く石壁にしました。

石の割り付け、角の欠け方、踏み面の中央の摩耗量は写真から推定した表現です。床の起伏は見た目にだけ反映し、歩行時の視点には従来の滑らかな床の高さと歩幅に応じた上下動を使います。

### 回廊の柱間とアーチ

[一階の西回廊](https://kawasymantec.github.io/shaki-castle/#west)、[一階の東回廊](https://kawasymantec.github.io/shaki-castle/#arch)、[二階の西回廊](https://kawasymantec.github.io/shaki-castle/#view)では、正面へ歩くと次の角まで進めます。

**中庭に面した開口**は[推薦書の平面図](https://whc.unesco.org/document/171552#page=33)の柱間と各面の写真を照合しました。方角は散策マップ上のものです。狭い開口も一つと数え、北側の階段裏と壁でふさがれた箇所は一階の数から除きました。

| 面 | 一階 | 二階 | 配置の根拠 |
| --- | ---: | ---: | --- |
| 北 | 4 | 6 | [階段と右隣の壁](https://tabilapin.com/azerbaijan-sheki-travel/)の上に小アーチが二つ |
| 東 | 11 | 11 | [中庭から見た東面](https://note.com/rapid_duck222/n/ncc82d2e84237)と図面から、北から1、3、10番目を狭くした |
| 南 | 5 | 5 | [水盤の向こう側の五つの開口](https://commons.wikimedia.org/wiki/File:G%C3%B3rny_ksaverey.jpg) |
| 西 | 10 | 10 | [西面を正面に見る写真](https://commons.wikimedia.org/wiki/File:Shaki_UpperCaravanserai_004_4022.jpg)で、南から2番目に小アーチ |

**回廊を歩いてくぐるアーチ**の幅は左右の柱の内側で測りました。[TBSの昼の正面写真](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/img/location2_ph6.webp)では、最も手前の開口の幅が床からアーチ頂部までの高さの約0.64倍です。[石積みの通路](https://www.seigaku.ac.jp/news/ken/12101/)と[手すりのある二階](https://stworld.jp/area/azerbaijan/hotel/sheki/YUKA)も見比べ、一階は幅1.64・高さ2.48、二階は幅1.58・高さ2.47にしました。扉の前は柱間より広くなります。

数値は写真に合わせたモデル内の推定値です。奥で重なるアーチの総数は写真だけでは確定できないため、各面の両端を含む柱の位置に通路を横切るアーチを配置しました。北側は小道から階段へ直進できるように柱間を調整しています。写真の撮影階や厳密なカメラ位置は特定していません。

配置と通行判定は [src/court-plan.js](src/court-plan.js) の柱位置と開口幅を共有します。改修時は `npm test` で開口の順序と左右の衝突位置を調べ、昼の一階と二階を正面から撮った画面、中庭の四面、夜の見通しを上記の資料と照合してください。

### 村から大門、一階の回廊へ

| 図面や写真、記事で確認できること | 散策での表現 |
| --- | --- |
| [シェキ歴史地区の世界遺産推薦書（33頁、図2.11）](https://whc.unesco.org/document/171552#page=33)には、上キャラバンサライの横長の中庭と、右下の角を斜めに切った玄関が描かれています。 | 散策マップの縦長の中庭に合わせて図面を時計回りに90度回すと、玄関は左下に来ます。建物の向きを保ち、南西の玄関に合わせて村の家並み、坂道、井戸、広場、石段をまとめて移しました。 |
| [TBSのオルコ村紹介](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/#location5)によると、村から門までの道はラヒジ、バスカル、シェキの3地点を合成しています。[宮崎陽平監督の撮影写真](https://x.com/ist_yohei/status/2111428659395559751)にも別々の道と門が写っています。 | 石造りの家が並ぶ坂道から、石段のある城門前まで続けて歩けるようにしました。 |
| [合成前後を比較した投稿](https://x.com/Kwm0GGHGK6qZayk/status/2111549763011449100)と[バスカルの現地写真との比較](https://x.com/glicinasoro/status/2100271485248274824)では、門へ向かう道の右側に低い石造りの覆いがあります。 | 坂道の右側に、丸い屋根のある井戸を置きました。 |
| [TBSの第20話の門と回廊](https://www.tbs.co.jp/VIVANT_tbs/azerbaijan/#location2)に写る大門は、建物の角を斜めに切った面にあります。向かって左寄りに小さなくぐり戸があります。 | 大きな扉を閉じたまま、くぐり戸を通って出入りできます。門からの通路は西回廊の南端を横切り、中庭に通じています。 |
| [現地の入口と中庭の写真](https://note.com/whereistheutopia/n/n20f52b5fb28b)と[スケッチを含む滞在記](https://note.com/mm_satoko/n/n4e1bd3a97a8b)には、ドームの下の八角形の水盤と、アーチの続く回廊が写っています。 | 大門の間では水盤の左右を歩けます。中庭を囲む一階の回廊にアーチを連ね、地下への経路にも使いました。 |

### 八角形の大門の間

[門から中庭を向いた写真](https://commons.wikimedia.org/wiki/File:Korvansaray.jpg)では、木枠の扉がある左右の壁が斜めに折れ、上階の木の手すりがその折れに沿っています。[広間を見上げた写真](https://ameblo.jp/shiohno/entry-12879174877.html)と[側面からの写真](https://monkeystale.ca/2025/08/05/discover-the-mountain-city-of-sheki-azerbaijan/)では、上階のアーチから円形のレンガ積みに移る部分と格子窓が見えます。

広間を正八角形で近似し、大門側は高いアーチ、中庭側は木の手すりの下を通る低い通路にしました。見取り図の一階で「ドームを見上げる」を選ぶと、水盤の手前から上階と丸天井を見渡せます。自動歩行では入室後に目線が上がります。

[平面と通行判定](src/approach-plan.js)と[立体の生成](src/vestibule.js)は同じ八面の位置と角度を使います。向かい合う壁の間隔は8.56、床から天井頂部までは9.10です。これらの寸法、各辺の比率、格子窓と扉の数は資料をもとにしたモデル上の推定です。

### 大門の間から中庭へ

[大門側からの写真](https://commons.wikimedia.org/wiki/File:Korvansaray.jpg)と[TBS公式の現地写真](https://x.com/TBS_VIVANT/status/2090997390589522320)を見比べると、木張りの天井の下に左手前の木扉、左奥と右手の上り階段が見えます。正面には幅の広いレンガのアーチが一つあります。[中庭の手前からの写真](https://x.com/takedabishi8/status/1954734016151920655)では、吊り灯の先で通路の左右に回廊が開いています。

[中庭からの写真](https://4travel.jp/os_shisetsu/10546908)と図2.11を参考に、西回廊の一番南のアーチを出口に使いました。南西の斜めの外壁に沿って大門と村の道を一緒にずらし、レンガの天井の下で通路が緩く右に折れる位置を合わせています。石畳は中庭まで続きます。見取り図の一階で「中庭へのアーチ」を選ぶと、左右の階段とその先の中庭が見えます。

通路の長さと勾配、曲がる角度、回廊との段差は写真から推定しています。左右に見える階段は接続先を特定できなかったため、見える範囲の形だけを作りました。二階へはこれまでどおり中庭北側の石階段で上がれます。

**方位の読み方**　図2.11には方位記号がないため、ここでの南西は全体図の上を北とした散策マップ上の方位です。城外の拡大図は門が正面に来る向きで、北は左上です。

**推定した点**　自動歩行と見取り図では、大門から西回廊を通り、北西角で北回廊に入る経路を採用しています。門から地下階段までの曲がり方を連続して確認できる資料は見つかっていません。[撮影地紹介](https://www.instagram.com/p/DemEtg-Cfrb/)によると地下牢は緑山スタジオです。井戸から門までの距離や、回廊から地下階段、地下牢へ続く経路は散策用の設定です。実在の建物の案内には使えません。

### 南側回廊の監視室

大門の間から中庭へ抜け、右の一段を上がって南側回廊を東へ進みます。右手にある一番手前の木の扉が「S 01」です。近くで E キーか画面の「監視室の扉を開ける」を押し、前に進むと入れます。室内から開閉するときは扉から少し離れて扉の方を向いてください。一階の見取り図では扉の前と机の前を選べます。

木の机が三方の壁に沿ってコの字に続きます。入口から見た配置は次のとおりです。

- [右の机](https://kawasymantec.github.io/shaki-castle/#monitor)にディスプレイを上下4台ずつ並べました。左右端の列は上下とも約17度ずつ内向きです。
- [正面の机](https://kawasymantec.github.io/shaki-castle/#mixer)にはミキサーと無線機があります。
- [左の机](https://kawasymantec.github.io/shaki-castle/#tea)には黄色いやかんがあり、隣の金属のお盆にグラスが2つ載っています。

この配置はご指定に沿ったものです。家具の寸法、機材の形、各画面の視点はウォークスルー用に創作しました。機材は観賞用です。

| 段 | 左端 | 左中央 | 右中央 | 右端 |
| --- | --- | --- | --- | --- |
| 上 | 村の坂道 | 城門前 | 中庭 | 北側の石階段 |
| 下 | 大門の間 | 回廊 | 地下への柱廊 | 地下牢 |

各画面はこの3Dモデルを事前に撮影した[固定画像](public/art/monitors.webp)です。8画面を一つのメッシュにまとめ、すべて同じ画像を参照します。散策中に監視用のカメラは動作しません。壁時計の針は城内の時刻に合わせて動きます。

### 地下牢の推定図

[地下の平面図（SVG）](./docs/cellar.svg) は、3Dの壁、格子、通路と同じ座標から生成しています。上の図は北を上にした経路、下の図は緩く右に曲がった後の進行方向を上にした拡大図です。以下に第20話の内容を含みます。

| 公開資料で確認できること | 3Dでの表現と推定 |
| --- | --- |
| [TBS「アフターVIVANT」第20話](https://topics.tbs.co.jp/article/detail/?id=23121)では救出の対象は5人。和田貢の牢だけが空で、Fは奥の拷問室へ向かいます。 | 和田の牢を列の一番奥と仮定しました。その先にアーチを設け、別室へ進めるようにしました。 |
| [熊谷役・西山潤さんのインタビュー](https://topics.tbs.co.jp/article/detail/?id=23153)の牢内写真には、細い縦格子と太い横桟、石のような壁と床、床の一部に当たる光が写っています。 | 格子の太さに差をつけ、床の中央を空けました。照明器具の形、家具や小物は演出です。 |
| [和田役・平山祐介さんのインタビュー](https://topics.tbs.co.jp/article/detail/?id=23182)では、セットでほかのメンバーの気配を感じながら過ごしたと語っています。 | 牢室はひと続きの空間に面しています。インタビューから各人の位置や並び順までは特定できません。 |

**視聴時の記憶から取り入れた点**　両開き扉の奥に両側の柱とアーチが続き、分岐で左の階段へ進みます。途中に踊り場と小部屋があり、階段下の暗い通路は突き当たりで左折します。その先で右に約30度曲がって進むと、右手に覗き穴のある扉が見えます。扉から中に入った向きで、左壁に少なくとも5室、右壁沿いに看守用の机と椅子があることです。

**推定した点**　公開資料からは間取り全体を確認できませんでした。柱は左右4本ずつ、左の階段と踊り場は幅約1.67メートル、正面の階段は幅約1.47メートルです。階段下の通路幅は約1.3メートル、階段下から扉までの道のりは約24メートルとし、左手の牢は5室にしました。正面の階段とその脇の通路は暗がりまで歩けます。先の部屋や行き先は設定していません。牢の総数、和田の牢の位置、方角、寸法、階段の位置、奥への経路は推定です。各牢の入口では歩いて出入りできるよう、近づくと格子戸が横に開きます。人物は配置していません。

**提供された写真に合わせた箇所**　北回廊では両開き扉の上の格子欄間、柱廊の一段高い両脇の床、石柱の丸い飾り、吊り照明を立体化しました。分岐では正面の下り階段の右に上り段を設けました。上りは4段と推定しています。左階段の板張り天井と二灯式の壁灯、階段下のアーチ窓と鋲付きの板戸、左折後の縦格子、牢屋のレンガ柱と格子の横桟も写真を参考にしました。窓や板戸の奥と、写真に写らない接続部分は推定です。写真自体は配布物に含めていません。

### 光と音

夜の屋外は、村から中庭、回廊まで同じ青い月光と空からの反射光で照らします。カメラと扉の距離による色補正はありません。街灯、壁灯、水盤の足元灯、外窓の明かりとその映り込みは、画面の時計に合わせて17時30分から22時59分まで点灯します。遠くの山は手前の山より淡く描き、稜線の向こうの星と月を隠します。

階段下の暗視と突き当たりの高窓は視聴者の記憶に基づきます。窓の寸法、暗視の色、露出が戻るタイミングはこの作品の演出です。[暗視の切り替え](src/night-vision.js)は位置と経過時間で制御し、光の筋と暗視映像は[既存の画面合成処理](src/post.js)で描画します。

太陽の方位や時刻は演出用です。水面は反射用カメラで描画し、太陽光による影のほか、頂点ごとに計算したランプの光、スクリーン空間の遮蔽や光の散乱を合成しています。環境音は Web Audio で生成します。GPU によるハードウェアアクセラレーション推奨です。軽量モードでは一部の面の光を頂点ごとに計算します。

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
- npm test は各移動先、村と地下の徒歩での往復、角のくぐり戸、井戸と水盤の通行判定、両開き扉の開閉、柱と各分岐、踊り場の小部屋、暗い道の幅と曲がり、自動歩行と到着時の視線、扉の覗き位置と開閉、5室への出入り、机や椅子との衝突、奥の部屋への往復、階段、門、鉄格子、水盤の通行判定と、端末ごとの画質設定や開口部の見通しを検証します。大門の間から中庭までの視線と出口の足元を、三段階の画質で三次元モデルに光線を当てて確認します。単体版のブラウザーテストは node tools/browser.mjs で実行できます。Chromium のパスが /usr/bin/chromium 以外なら環境変数 CHROME で指定してください。
- `node tools/bench.mjs docs` は Chromium のソフトウェア描画で、中庭と地下牢の視点を左右に振るテストです。表示領域を 1280 × 800 に固定し、32 フレームのうち最初の 6 フレームを除いて集計します。操作前、操作中、操作後で描画サイズが一致するかを検証します。`QUALITY=light node tools/bench.mjs docs` で軽量モードも測れます。大門の通路では３種類の画質で視点を元に戻し、画素の一致と停止後に再描画がないことを確認します。実機の GPU 性能はこの数値からは分かりません。
- 中庭の寸法、水盤、植栽と石階段の配置は src/court-plan.js にまとめ、立体・歩行判定・各階の見取り図から参照しています。
- 入口の配置と経路は src/approach-plan.js、大門の間と中庭を結ぶ通路は src/passage.js、村と外壁は src/approach.js にあります。自動歩行と見取り図は同じ経路を使います。src/approach-art.js の図を tools/route.mjs でも使い、全体の経路図を route.svg に出力します。
- 両開き扉から地下牢までの配置、立体、見取り図は src/descent-plan.js、src/north-hall.js、src/descent.js、src/dark-passage.js、src/descent-art.js にあります。地下牢の配置は src/cellar-plan.js、立体は src/cells.js、見取り図は src/cellar-art.js から生成します。通常のビルドで tools/plan.mjs の印刷用レイアウトも cellar.svg に出力します。
- 質感のデータは public/art に加工済みの状態で含まれています。tools/textures.sh は原素材から再加工する際の参考スクリプトです。通常のビルドで実行する必要はありません。

モデルを変更して監視室の画像を撮り直す場合は、Chromium を用意して `node tools/monitor-views.mjs` を実行します。撮影位置と向きは [tools/monitor-views.mjs](tools/monitor-views.mjs) にあります。既存の画像を使う場合、この手順は不要です。

## GitHub Pages への反映

散策版のコードは `src/`、素材は `public/`、配信用ファイルは `docs/` にあります。『奪還作戦』のコードと素材は `dakkan/` にまとめ、`docs/dakkan/` に配信します。

リポジトリのルートで `npm run pages` を実行すると、両方のテストに続いて散策版とゲーム版を順にビルドします。変更したソースと `docs/` を一緒にコミットします。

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
