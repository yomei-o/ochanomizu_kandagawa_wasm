# 作業の再開メモ（御茶ノ水・聖橋から神田川）

## いまの状態（2026-12-23 夜）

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
- ブラウザ確認: `cd bake && CHROME=~/Library/Caches/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-mac-arm64/chrome-headless-shell node check.mjs`
  （page errors 0 を確認。システムの Chrome は使わない）
- コミット: 1 項目 1 コミット、日本語、docs/ を作り直して check.mjs を通してから。`git pull --rebase` してから push（force push しない）。

## 残り（優先順）

1. 白い石の高層（8611 の西面）のリブをもう少し細かく、溝の色を写真の柔らかい灰色に。
2. 川の水面（WASM）: 写真では手前の水面が空と白い桁をもっと明るく映す。ただし three.js の水面は触らない。
3. 春の画面: 空が平板（薄い筋雲だけ）。遠景のビルの外壁のブロック感。
4. 左岸の青い外階段のマンション、右岸の白い格子のビーム、信号扱所まわりの細部（写真の錆びた白い壁、階段）。

その後は、毎回いちばん大きな違いを直していく。

## 出典

国土地理院、OpenStreetMap、PLATEAU（CC BY 4.0）。人物・実在のロゴや社名は入れない。
