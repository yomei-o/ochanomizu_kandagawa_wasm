# 作業の再開メモ（御茶ノ水・聖橋から神田川）

## いまの状態（2026-12-23 時点）

- 既定は「春（桜の満開）・晴れ・画質優先」。秋は `?season=autumn`、`K` キーで春秋切り替え、`Y` で空、`T` で列車。
- 直近の作業: 春の追加（桜・花びら・新緑・春の空と GI）、ガラスの色、three.js の窓の部屋、AgX 後の空の色合いの保持（Era::skyHue）。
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
- `TP_ERA` で光と色の調整値を上書きできる（src/scene.cpp の Era）。
- GI: 形を変えたら影響する季節の GI を焼き直す。`cd bake && SKY=spring node gi.mjs`（gi_spring）、`SKY=clear`（gi_clear）、
  `SKY=overcast`（gi_overcast）、`SKY=overcast WSEASON=spring`（gi_overcast_spring）。assets/data に書かれ、`sh build/web.sh` で docs/ へ。
- docs/ の再生成: `EMSDK=<emsdk のパス> sh build/web.sh`
- ブラウザ確認: `cd bake && CHROME=~/Library/Caches/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-mac-arm64/chrome-headless-shell node check.mjs`
  （page errors 0 を確認。システムの Chrome は使わない）
- コミット: 1 項目 1 コミット、日本語、docs/ を作り直して check.mjs を通してから。`git pull --rebase` してから push（force push しない）。

## 残り（優先順）

1. JR ホーム左の白い駅舎と信号扱所が、灰色の箱に切妻をのせただけ（world/rail.ts の buildRail 内「small white weatherboarded building」）。写真のように作り直す（白い下見板、軒、窓、信号扱所の多層の白い箱）。
2. ガラスの高層の方立（マリオン）の格子。白い石の高層（world/town.ts の 13101-bldg-7903）の縦のリブ。
3. 聖橋の足元の石積み: 写真では暗い灰色の間知石だが、春の高い日差しで白っぽく見える。
4. 春の美しさ:
   - 桜の花の塊が平たくざらつく → 立体的な柔らかい塊、内側は暗く、上は日が当たり、暗い枝が少し見えるように（world/green.ts）
   - 新緑のツタが日なたで少し明るすぎる
   - 画面全体を春の写真として見て（バランス、見せ場、色の調和）一番大きな問題を直す
5. 秋の空の上の方を写真のようにもう少しラベンダー寄りに。

その後は、毎回いちばん大きな違いを直していく。

## 出典

国土地理院、OpenStreetMap、PLATEAU（CC BY 4.0）。人物・実在のロゴや社名は入れない。
