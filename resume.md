# 作業の再開メモ（御茶ノ水・聖橋から神田川）

## いまの状態（2026-12-23 夜、ほぼ完成）

- オーナーの判断で、このシーンはほぼ完成とする。以下の「残り」は任意の磨き込み。
- 12/23 夜の最後に済んだもの: WASM の川の水面に空を明るく映す（src/render.cpp の WSKY 4.5、WK .21、WBANK .47、WBP .35。
  岸の映り込みは別の基準 WBREF 1.4 で暗いまま）、春の空に遠くの柔らかい積雲（tools/overcast.cpp の cumulus、`SPRING_OLD=1` で以前の筋雲）。

- 既定は「春（桜の満開）・晴れ・画質優先」。秋は `?season=autumn`、`K` キーで春秋切り替え、`Y` で空、`T` で列車。
- 12/23 夜に済んだもの: JR ホームの白い建物（妻を川側に、下見板・付け柱・胴蛇腹）と信号扱所・詰所、ガラスの高層の方立（左の細い 2 棟は格子）、
  大きなガラスの高層の西面を白い石の縦リブに（写真の右の白い高層は同じ建物 13101-bldg-8611 の西面だった。town.ts の whiteTower=7903 は別の建物）、
  聖橋の足元の石積みを谷積みの暗い間知石に、桜を立体的な花の塊と暗い枝に、春のツタを少し落ち着かせる、水面の花筏を柔らかい塊に、
  秋の上の空をラベンダーに（WASM は Era::zenith、three.js は空のシェーダー）、ガラスに映るビルの揺れを抑える、左端のトンネルの内側を暗いコンクリートに。
- 参考写真: `ref/hijiribashi_yomei-o.jpg`（オーナーの写真、秋。春はそれ自体の美しさで判断する）。shinkaifan.com の写真は git に入れない。

## 触らないもの

- 列車（オーナー承認済み）
- 開始時の視点（オーナーが選んだもの）
- three.js 版の水面（オーナーが「完璧」と評価）

## 道具のメモ

- シーンの書き出しは季節と空で分かれる（bake/entry.ts）:
  - 春: `cd bake && SKY=spring node bake.mjs .cache/spring/scene.bin`
  - 秋の晴れ（写真との比較用）: `cd bake && SKY=clear node bake.mjs .cache/clear/scene.bin`
  - 曇り: `SKY` なし（`WSEASON=spring` で曇りの春）
- ネイティブの確認画像: `sh build/native.sh` のあと
  `build/native/shot .cache/spring/scene.bin docs out.png spring 1920 1440`（秋の晴れは `.cache/clear/scene.bin` と `clear`）。
  引数 7〜12 でカメラ（x y z yaw pitch fovY）。`SEQ=n` で連続フレーム、`FRAMES`、`TP_PIX=x,y` で画素の値。
- shot のカメラの yaw は WASM の向き: 世界の向き y（+x から +z へ）なら atan2(-cos y, -sin y)。開始の視点は world/frame.ts の PHOTO_VIEW。
  `TP_PIX=x,y` の depth は 1/距離。
- `TP_ERA` で光と色の調整値を上書きできる（src/scene.cpp の Era。例 `TP_ERA="zenith=.85;zenithTint=1,.8,1.15"`）。
- GI: 形を変えたら影響する季節の GI を焼き直す。`cd bake && SKY=spring node gi.mjs`（gi_spring）、`SKY=clear`（gi_clear）、
  `SKY=overcast`（gi_overcast）、`SKY=overcast WSEASON=spring`（gi_overcast_spring）。assets/data に書かれ、`sh build/web.sh` で docs/ へ。
  1 つ約 70 秒（CPU を他と分け合うと 4〜5 分）。gi.mjs は起動時にソースを束ねるので、焼いている間に world/ を変えると混ざる。
- `sh build/web.sh` は空の画像（docs/data/sky_*、clouds_*）も作り直し、中身が同じでもバイト列が変わる。空を変えていないときは git checkout で戻してからコミットする。
- docs/ の再生成: `EMSDK=<emsdk のパス> sh build/web.sh`
- three.js 版の確認画像: SwiftShader で WebGL を有効にした headless で docs/three/ を開き、`window.__ready` を待って撮る（check.mjs は WebGL を切っている）。
- ブラウザ確認: `cd bake && CHROME=~/Library/Caches/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-mac-arm64/chrome-headless-shell node check.mjs`
  （page errors 0 を確認。システムの Chrome は使わない）
- コミット: 1 項目 1 コミット、日本語、docs/ を作り直して check.mjs を通してから。`git pull --rebase` してから push（force push しない）。

## 残り（任意の磨き込み、優先順）

1. 遠景のビルの外壁のブロック感: 窓の格子が大きな四角に見え、どのビルも似た灰白色。案: 遠くでは窓のセルごとの揺れ（render.cpp の窓の反射の jx/jy、lit、h2）を
   foot に応じて平均に寄せる帯域制限、中景の外壁の種類と色（ベージュ、茶のタイル、横連窓）を増やす、屋上の設備を 450m より先にも簡単に。
2. 白い石の高層（8611 の西面）のリブをもう少し細かく、溝の色を写真の柔らかい灰色に。
3. 左岸の青い外階段のマンション、右岸の白い格子のビーム、信号扱所まわりの細部（写真の錆びた白い壁、階段）。
4. 白い桁の水面への映り込みは、真上から見下ろす角度のため桁自身にほぼ隠れる（形の上では正しい）。

## 出典

国土地理院、OpenStreetMap、PLATEAU（CC BY 4.0）。人物・実在のロゴや社名は入れない。

## 2026-12-23: 完成

オーナーがこのシーンを**完成**とした。以下の残りは任意の磨き込みで、頼まれない限り手を入れない。

## 2026-12-24: GI 焼き込みの反射率の取り違えを直した

- bake/gi-worker.mjs: three-mesh-bvh が三角形の並びを入れ替えるのに、当たった面の番号（faceIndex）のまま反射率を読んでいたため、
  ほかの三角形の色を拾っていた（新小岩駅 9357998 と同じ不具合）。BVH の index から元の三角形の番号に戻して読む。
- 4 つの GI（gi_spring、gi_clear、gi_overcast、gi_overcast_spring）を焼き直した。開始の視点では、ホームの床の赤茶けた色が消え、
  ツタの壁の日陰が暖かい黄緑から落ち着いた緑に、谷の日陰（three.js 版の水面に映る橋の下や壁）がやや暗くなった。形と光の調整値は変えていない。

## 2026-12-24: 車両の光の計算を直した（WASM、新小岩駅 5492408 と同じ不具合）

- 原因 1: 車両の直射日光の角度を、置く前のモデルの向きの法線で計算していた（車両は x 方向に走り、モデルは z が前なので、ほぼ 90° ずれていた）。
  直射は角度を除いて頂点に持ち、描くときに置いた向きの法線で角度を掛ける（render.cpp の vertexAttrs、scene.cpp の `cl.model>=0` で ndl=1）。
  日の当たる川側の丸ノ内線の赤い側面が日陰の色になっていた（赤 168,41,42 → 215,68,63、three.js 202,87,72）。
- 原因 2: 車両は空が全部見えるものとして光り、GI プローブを使っていなかった。描くときに車両のいる場所のプローブと遮るもののない空の光（Era::openIrr）の比で、
  間接光と空の映り込みを弱める（`TP_NOCARGI=1` で切れる）。金属の映り込みはテクスチャの色で付け、頂点の空のつやと画素ごとの映り込みの二重計上をやめた。
  この 2 つ（rw の差し引き、金属の色）は車両だけに掛け、駅や町の見た目は変えていない（車両なしのネイティブの絵はほぼ同一、差は最大 1）。
- t=-30（開始時）のホームの中央線の側面: 窓の間 175,178,191 → 122,127,145、窓の下 146,154,171 → 93,103,121（three.js 165,163,163 / 127,130,134）。
  青白く飛んでいたのが落ち着いた銀色になった。three.js 版は車両に GI を掛けていないので、谷とホームの陰の分だけ WASM 版のほうが 2〜3 割暗い。
  丸ノ内線はトンネルの入口に近づくと暗くなる。形は変えていないので GI は焼き直していない。
