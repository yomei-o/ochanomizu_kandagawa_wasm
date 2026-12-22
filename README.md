# ochanomizu_kandagawa_wasm

御茶ノ水・**聖橋**の欄干から**神田川**を東（秋葉原方向）へ見下ろす景色を、歩ける 3D シーンにしたものです。
**WebGL も WebGPU も使わず**、C++ のソフトウェアラスタライザ（WASM）で描いて Canvas 2D に転送します。
描画部分は [hida_platform_wasm](https://github.com/yomei-o/hida_platform_wasm)（さらに元は tokyo_platform_wasm、kamakura_crossing_wasm）から持ってきました。

デモ（GitHub Pages を `docs/` で公開した場合）: https://yomei-o.github.io/ochanomizu_kandagawa_wasm/ ・
[three.js 版](https://yomei-o.github.io/ochanomizu_kandagawa_wasm/three/) ・
[計測表示つき](https://yomei-o.github.io/ochanomizu_kandagawa_wasm/?perf=1)

操作: `WASD` で歩く、マウスで見回す（クリックで固定）、`T` で列車を最初から、`R` で最初の位置、`G` で画質優先／速度優先、`P` で計測表示、`F` で全画面。

構図の参考にした写真: [新海誠監督作品ファンの集い 聖地巡礼マップ](https://shinkaifan.com/pilgrimage-map/)（聖橋・御茶ノ水。写真はリンク先でご覧ください。サイトの規約により画像はこのリポジトリに含めていません）

## 景色

- 地形は国土地理院の標高（5 m メッシュと 10 m メッシュ）、地面は航空写真、建物は PLATEAU の形と実測の高さ。
- 神田川の両岸、JR 中央線・中央総武線（御茶ノ水駅のホーム）、丸ノ内線の神田川橋梁、総武線の橋と緑のアーチ（松住町架道橋）、
  中央線の煉瓦高架は OpenStreetMap の線路と川の形のとおりに置いています。
- 丸ノ内線・中央線快速・中央総武線の上下の列車が左側通行でそれぞれの線路を走り、JR は御茶ノ水駅に停まります（ロゴなし）。2 分 30 秒ごとに 3 線の列車が同時に見える時刻があり、`T` でその時刻へ飛べます。
- 総武線は御茶ノ水駅を出ると中央線をまたいで高く上がり、神田川を渡って緑のアーチ（松住町架道橋）へ。その下流に昌平橋（石張りのアーチ）、右岸に中央線の煉瓦アーチ高架。
- 川面は鏡の描画（反射用のカメラで描いた画を水面の画素で読む）で、両岸の蔦と空が映ります。

## ビルド

Node.js と [Emscripten](https://emscripten.org/)（`em++` が PATH にあるか、`EMSDK=` で指定）が要ります。

```sh
cd bake && npm ci && node data.mjs      # 国土地理院・OSM のデータを assets/data に（キャッシュあり）
sh build/web.sh                         # docs/ を全部作る（空、テクスチャ、app.js、three.js 版、kanda{,_mt}.wasm）
cd bake && node bake.mjs                # シーンを .cache/scene.bin に書き出す（確認用）
sh build/native.sh                      # 確認用の build/native/shot
build/native/shot .cache/scene.bin docs out.png day 1400 1050
cd bake && node viewer.mjs shot photo out.png 1400 1050   # three.js 版の同じ構図
cd bake && node check.mjs               # WebGL/WebGPU を切った Chromium で docs/ を開いてスクリーンショット
```

## 出典・ライセンス

- 標高・航空写真: 出典 [国土地理院](https://maps.gsi.go.jp/development/ichiran.html)
- 建物の形と高さ: [国土交通省 Project PLATEAU](https://www.mlit.go.jp/plateau/)（東京都23区 2020年度、CC BY 4.0）。Indigo 株式会社が公開しているベクトルタイル（plateau-tokyo23ku-building-mvt-2020）から取得
- 線路・川・駅のホーム・橋: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors（ODbL）
- 表面の写真（`assets/surfaces`、`assets/sky`）: Poly Haven（CC0）
- コード: MIT（`LICENSE`）
