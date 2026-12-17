# 簡報的 HTML 怎麼寫

工作流程和內容原則在 [SKILL.md](../SKILL.md)；這裡只講寫法。

## 1. 投影片結構

每張投影片是一個 `<section class="slide">`，畫布固定 **1920×1080 px**，會自動縮放到任何螢幕。

```html
<section class="slide" data-notes="講稿：只有按 N 才會顯示，觀眾看不到">
  <div class="kicker" data-b="0">01 章節名</div>
  <h2 data-b="0">標題寫成一句完整的主張</h2>
  <div class="card" data-b="1" data-fx="pop">按第一下才出現</div>
  <div class="card" data-b="2" data-fx="pop">按第二下才出現</div>
  <div class="pg"></div>
</section>
```

`.pg` 是頁碼，留空就會自動填。封面、章節頁不需要就不放。字級下限：內文 30px，標題 56px。

**自己設計的頁**也是一個 `<section class="slide">`，樣式寫在簡報檔 `<head>` 的 `<style>`，不要改 `engine/`。自己取的 class 加 `my-` 開頭，才不會撞到模板的（例如 `.no` 是叉叉）。顏色用變數，換外觀時才會跟著變。

## 2. 分段出現

| 屬性 | 意義 |
|---|---|
| `data-b="0"` | 換到這張時就出現 |
| `data-b="k"` | 按第 k 下才出現；同一個 k 的元素會依序錯開出現 |
| `data-fx` | 進場效果：`up`（預設）`down` `left`（從左滑入）`right` `pop` `zoom`（從大縮回）`fade` `blur`（模糊變清楚）`wipe`（由左往右擦出）`flip`（翻牌）`grow`（橫向長條）`rise`（直條，由下往上）`draw`（SVG 線條，需加 `pathLength="1"`）。圖表的進場由 JSON 裡的 `beat` 控制，不用寫 `data-fx` |
| `data-at="1.2"` | 按下後延遲 1.2 秒才出現，用來配合講話節奏 |
| `data-count="11.59" data-decimals="2" data-suffix="%"` | 數字從 0 跳到目標值；加 `data-sep` 顯示千分位（1,840） |
| `data-timer="300"` | 倒數計時（秒），換到該頁時開始，顯示 mm:ss（`break-timer`） |
| `<video data-autoplay muted>` | 換到該頁自動從頭播放，離開就暫停（`video`） |
| `data-type="45"` | 文字在它的那一下逐字打出（數字是每字毫秒）；往回按或直接跳頁時顯示全文（`typewriter`） |

**按鍵時機規則：**
- 如果講稿是「第一…第二…第三…」，三個項目就分成 `data-b="1"` `"2"` `"3"`，不要一次全出。
- 一句話帶過的清單（例如大綱）用同一個 `data-b` 加 `data-at` 錯開，不必按很多下。
- 標題、章節標籤、資料來源用 `data-b="0"`。
- 往回按時畫面會正確回到上一步，不需要額外處理。
- 有 `data-b` 的元素**不要直接寫 `opacity:`**，會讓它在按之前就露出來；要半透明時寫 `style="--o: 0.3"`。同理不要寫 `clip-path`、`transform`；要固定旋轉或位移時用 `rotate:`、`translate:`。

## 3. 外觀：四個獨立的開關

```html
<body data-theme="latte" data-font="kai" data-look="tint" data-bg="none">
```

| 屬性 | 決定什麼 |
|---|---|
| `data-theme` | 配色（背景、文字、四個重點色、對照灰、好／壞） |
| `data-font` | 標題與內文字體：黑體、宋體、明體、楷體、圓體、手寫、海報、等寬…… |
| `data-look` | 卡片質感（外框、陰影、圓角）：soft flat line block glass round editorial tint |
| `data-bg` | 投影片底紋：none grid dots lines diagonal glow mesh circles band frame |

**怎麼選：** 先用 `deck.py styles <氣氛>` 從現成搭配挑一組（`--style`），不滿意再單獨換其中一項（`--theme` `--font` `--look` `--bg`）。`deck.py styles --parts` 列出全部零件。已經做好的簡報用 `deck.py restyle my-deck.html --style magazine` 更換。

**搭配原則：**
- 一份簡報只用一組外觀。要讓某一頁跳出來，用 `.slide.dark`，或在那個 `<section>` 加 `data-theme` 只換配色。
- 字多、圖表多：`soft`、`line`、`flat` 配 `none`，字體用 `sans`、`serif`、`geo`。底紋留給字少的頁面。
- `glass` 要配深色或 `glow`、`mesh`，放在素色淺底上看不出效果。`block` 最適合淺色與 `sun`。
- 只有一種粗細的字體（`ming` `hand` `huninn` `poster` `retro`）靠大小分層次，不要指望粗體。`poster` 只適合短標題。`mono` 的英文會變寬，長句要重新檢查換行。
- 投影機很暗或教室很亮時用淺色；深色留給燈光可控的場地。

**顏色一律用變數：** `--accent` `--accent-2` `--accent-3` `--accent-4` `--muted`（圖表）、`--good` `--bad`（成長／下降、對／錯）、`--ink` `--sub` `--line` `--paper` `--bg`。
- 色塊上的字用對應的 `--on-accent` `--on-accent-2` … `--on-muted`，**不要寫死白色**（亮黃底配白字會看不見）。
- 用 `color-mix()` 調出的色塊：加 `class="on-fill"`，顏色寫在 `style="--fill: color-mix(...)"`，文字會自動選深或淺。
- 照片上的字例外，可以直接用白色加深色漸層。

要用品牌色，在簡報檔 `<head>` 覆寫變數即可；記得一起給 `--on-accent`：

```html
<style>
  body[data-theme] { --accent: #2f62ad; --on-accent: #ffffff; --accent-l: #e2eaf6; }
</style>
```

## 4. 排版、圖表與零件

### 排版：不要寫座標

標題下面放一個 `.fill`，它會自動填滿剩下的高度，裡面再分欄。沒有上方標題的頁面用 `.page`。資料來源 `.src` 會自動讓出位置。

```html
<div class="kicker" data-b="0">01 背景</div>
<h2 data-b="0">標題寫成一句完整的主張</h2>
<div class="fill split wide-left">
  <figure class="card" data-chart="line"><script type="application/json">{"labels": ["2024", "2025"], "values": [12, 18], "beat": 1}</script></figure>
  <div class="stack">
    <div class="card" data-b="2"><h3>一句結論</h3><p class="sub">一行補充</p></div>
  </div>
</div>
<div class="src" data-b="0">資料來源：機構名稱（年份）</div>
```

| 要做的事 | class |
|---|---|
| 平均分欄 | `.grid-2`～`.grid-5` |
| 平均分列 | `.rows`（每列一樣高）・`.stack`（依內容高度往下排） |
| 一大一小 | `.split` 加 `.wide-left` 或 `.wide-right` |
| 左右成對，中間箭頭 | `.pairs`：卡片、`<i data-icon="arrow">`、卡片，依序重複 |
| 內容在正中間 | `.middle`（加 `.center` 左右也置中，加 `.bottom` 靠下） |
| 上下分開 | `.between-y`；左右兩端：`.between`；橫排：`.row` |
| 疊在一起 | `.overlay` |
| 照片貼齊畫面邊緣 | `.photo.bleed`（整頁）`.bleed-left` `.bleed-right` `.bleed-top`，內容會自動讓位；文字在照片上時 `<section class="slide on-photo">` 加一層 `<div class="shade side"></div>` |
| 深色頁 | `<section class="slide dark">` |

`style="…"` 只留給「這個元素才有的數值」，例如 `--v: 62%`（長條長度）、`object-position`（照片裁切位置）。同一份簡報反覆用到的樣式，寫成 class 放在 `<head>` 的 `<style>`。

**顏色：** 在卡片或外層加 `.c1`～`.c4`，裡面的編號、標籤、圖示、大數字會一起換成那個重點色。單獨的字用 `.em` `.em2` `.em3` `.em4`。好壞用 `.good`、`.bad`，加 `.tone` 讓字也變成那個顏色。

### 圖表與圖解：只寫數據

圖表和圖解都是 `<figure data-chart="類型">` 加一段 JSON，座標、刻度、標籤、圖例自動算好。現成類型表達不了時才自己畫 SVG，座標從數據算。

```bash
python3 tools/deck.py charts             # 有哪些類型
python3 tools/deck.py charts waterfall   # 怎麼寫，附完整範例
```

不能執行指令時讀 [charts.md](charts.md)。共通選項：`beat` 第幾下出現、`step: true` 一下出一項、`highlight` 強調哪一項、`unit` 單位。JSON 寫錯時，圖的位置會顯示錯誤原因；`deck.py check` 也會抓出來。

### 程式碼：自動上色

```html
<pre class="code" data-lang="python" data-mark="2:1 4-5:2" data-b="0">
…原始碼直接貼上，< > & 要寫成 &lt; &gt; &amp;
</pre>
```

`data-lang`：python js json sql bash。`data-mark="2:1 4-5:2"` 是第 2 行按 1 下亮、第 4–5 行按 2 下亮。`data-diff` 讓 `+`、`-` 開頭的行變綠、紅。`.plain` 不顯示行號。

### 公式

用瀏覽器內建的 `<math>`，照抄 `formula`、`derivation`、`worked-example` 的寫法，不要用圖片或外部套件。

### 圖示與圖片

- **圖示：** `<i data-icon="book"></i>`，加 `class="ic"` 有底框，再加 `lg` `xl` 變大。可用名稱：`search`、`users`、`chart`、`target`、`bulb`、`shield`、`clock`、`rocket`、`book`、`heart`、`globe`、`leaf`、`cpu`、`chat`、`mail`、`phone`、`pin`、`link`、`star`、`cog`、`lock`、`cloud`、`flag`、`home`、`trend`、`money`、`bolt`、`puzzle`、`wave`、`check`、`x`、`play`、`gift`、`cart`、`edu`、`calendar`、`camera`、`code`、`database`、`server`、`arrow`。
- **照片：** 放 `assets/photos/`，`<div class="photo"><img src="assets/photos/xxx.jpg" alt="" /></div>`，框的大小決定裁切。
- **QR code：** 用工具產生 SVG 檔放進 `assets/`，寫成 `<figure class="qr"><img src="…" /><figcaption>說明</figcaption></figure>`。

### 其他零件

先用 `deck.py show 版型名字` 看最接近的版型怎麼寫，再參考這張表。

| 類別 | class |
|---|---|
| 文字 | `.kicker` 章節小標・`h1.h-lg` `.h-xl` `.h-xxl` 特大標題・`.body-lg` 大內文・`.sub` 次要・`.quote` 金句・`.mark` 螢光筆・`.outline` 空心字・`.big` `.disp-num` 大數字（`.sm` `.md` `.lg`） |
| 卡片 | `.card`（`.topped` 上緣色條、`.hl-card` 強調框、`.ghost` 透明）・`.item` 左邊編號或圖示、右邊 `<div><b>標題</b><span class="sub">說明</span></div>`・`.kpi` 置中數字・`.person` 組員・`.callout` 結論條 |
| 小物 | `.num` 圓形編號・`.tag` `.pill` 標籤・`.avatar` 頭像・`.meter-bar` 長條（`--v`）・`.rule` 色條・`.team` 組員列・`.toc` 目錄・`.part-bar` 章節進度 |
| 清單 | `.checks`（`.x` 叉叉、`.two-cols` 兩欄）・`.ranking` 排名・`.lined` 每項上面一條線・`.def-list` 定義 |
| 數據 | `.stat`（`.v` 數字、`.k` 名稱、`.d` 變化）・`.up` `.down` 漲跌・`table.data`（`.n` 數字欄、`tr.hl` 強調列、`<td data-bar="412">` 內嵌長條）・`table.matrix`（`.us` 自己那欄，`.yes` `.no` `.part`）・`table.cmp` 比較表・`table.schedule` 時程・`table.stats` 三線表・`table.ledger` 損益表・`.fields` 名稱加內容・`.light` 紅黃綠燈 |
| 圖解（純 CSS） | `.flow` 流程（中間放箭頭圖示）・`.ramp` 深淺漸進・`.stairs` 階梯・`.slabs` 疊層・`.chevrons` 價值鏈・`.chain` 因果・`.quad` 四象限・`.tl-v` `.tl-h` 時間軸・`.lanes` 泳道・`.kanban` 看板・`.prices` 方案・`.bmc` 商業模式圖・`.whys` 追問・`.causal` 因果 |
| 裝置 | `.laptop`・`.phone`（`.scr`）・`.browser`（`.bar` `.view`）・`.video`・`.compare` 前後對照滑桿・`.hotspot` 標註點・`.collage` 拼貼・`.ph` 圖片佔位 |
| 互動 | `.opt` 選項（`poll`、`quiz`）・`.timer` 倒數・`.tabs` 分頁・`.wheel` 轉盤・`.score` 計分・`.board` 題板・`.blank` 填空・`.bucket` 分類 |
| 技術與研究 | `.term` 終端機・`.http` 狀態碼（`.post`、`.err` 換色）・`.files` 資料夾結構・`.pipeline`・`.hyp` 假設・`.finding` `.evidence`・`.apa` 文獻 |
| 頁尾 | `.src` 資料來源・`.pg` 頁碼・`.refs` 參考資料 |

## 5. 檢查與預覽

`deck.py check` 會抓漏改的範例內容、缺圖、空按和寫錯的圖表。看不出來的要自己看：從第一張按到最後一張、再按回來，確認每一下都有東西出現；換了字體後有沒有多折一行；講稿和畫面對不對得上（按 N）。

預覽外觀不用改檔案：網址加 `?theme=dusk&font=tech&look=glass&bg=glow`。`?show=all#5` 直接看第 5 頁全部出現的樣子。
