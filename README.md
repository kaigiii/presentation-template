# Presentation Template

零依賴的網頁簡報模板：用瀏覽器打開就能報告；內容一步一步出現、圖表會動、手機平板也能用，還能存成 PDF。

**線上看：** [首頁](https://kaigiii.github.io/presentation-template/) ・ [版型池](https://kaigiii.github.io/presentation-template/catalog.html) ・ [調配外觀](https://kaigiii.github.io/presentation-template/styles.html)

## 有什麼

- **版型池**：封面、重點、圖表、圖解、照片、程式碼、互動、報表、教學、活動……用「內容長什麼樣子」找，不按主題分類。
- **場合配方**：週報、提案、募資、上課、口試、旅行、婚禮……一個指令組出整份，再改內容。
- **外觀自由組合**：配色、字體、質感、底紋四個獨立的開關，也有現成搭配。
- **圖表只寫數據**：一小段 JSON，座標、刻度、標籤、圖例自動算好，換配色也跟著變。
- **照講話節奏出現**：`data-b="1"` 就是按第一下才出現；往回按也會正確回到上一步。
- **現場互動**：倒數、測驗揭曉、分頁、轉盤、計分板、題板、前後對照。
- **講稿**：按 **N** 顯示，只有你看得到。
- **離線可用**：沒有框架、不用安裝；可以打包成一個 HTML 檔，也可以存成 PDF。

## 開始做一份

### 請 AI 做

這個 repo 本身就是一個 Claude Code skill。連結之後，在任何專案裡說「幫我做一份〇〇簡報」就會自動使用。資料不用先整理，一包丟給它就好，也可以加一句你想要的方向：

```bash
git clone https://github.com/kaigiii/presentation-template.git
mkdir -p ~/.claude/skills
ln -s "$PWD/presentation-template" ~/.claude/skills/presentation
```

其他 agent：把 repo 給它，告訴它「先讀 SKILL.md，幫我做一份關於〇〇的簡報，〇 分鐘，想要〇〇的感覺」。

### 自己做

只需要 Python 3。

```bash
python3 tools/deck.py recipes 面試                                 # 有哪些現成的頁序
python3 tools/deck.py new my-deck.html --recipe interview          # 組出整份，再改內容
python3 tools/deck.py new my-deck.html cover-center dumbbell closing --style storybook   # 或自己挑版型
python3 tools/deck.py check my-deck.html                           # 有沒有漏改的範例內容、缺圖
python3 tools/deck.py pdf my-deck.html                             # 存成 PDF（需要 Chrome）
python3 tools/deck.py notes my-deck.html                           # 講稿存成一份文件，附預估時間
python3 tools/deck.py bundle my-deck.html --fonts                  # 一個檔案帶著走，沒有網路也長得一樣
```

全部指令：`python3 tools/deck.py --help`。HTML 怎麼寫：[reference/guide.md](reference/guide.md)。

不想用指令也可以：複製 `decks/starter.html`，到 `catalog.html` 挑版型，從 `layouts/` 複製 `<section class="slide">` 貼上。

字型從 Google Fonts 載入；沒有網路時改用電腦內建字體，除非打包時加了 `--fonts`（會把用到的字元清單送給 Google Fonts 取得字型）。

## 上台時

| 動作 | 下一步 | 上一步 |
|---|---|---|
| 鍵盤／簡報筆 | → 空白鍵 Enter PageDown | ← Backspace PageUp |
| 滑鼠／觸控 | 點畫面右側 2/3 | 點畫面左側 1/3 |
| 手勢 | 向左滑 | 向右滑 |

**F** 全螢幕・**N** 講稿・**Home / End** 第一張／最後一張・網址加 `#5` 直接打開第 5 張

## 檔案結構

```
SKILL.md          給 AI 的入口：流程、挑版型、內容規則
reference/        guide.md 寫法・layouts.md 配方與版型索引・charts.md 圖表寫法
layouts/          版型，一種內容形狀一個檔案
decks/            整份範例與空白起始檔
engine/           簡報引用的樣式與程式（自動產生）
src/              engine 與網頁的原始碼：css/、js/、pages/
tools/            deck.py 做簡報用・build.py 改模板後執行・其餘是它們的模組和資料表
tests/            自動測試與截圖比對
assets/           照片、影片、縮圖
```

## 改這個模板

| 想改什麼 | 改哪裡 |
|---|---|
| 版型 | `layouts/<形狀>.html`：加一個 `<section>`，名字、標籤、用途、講稿範例寫在它的 `data-…` 屬性 |
| 樣式、零件 | `src/css/` |
| 引擎、圖表 | `src/js/`。新增一種圖：寫 `CHARTS.名稱 = (選項, { w, h }) => markup`，上面的註解就是它的說明 |
| 配色、字體、搭配 | `tools/style_tables.py`；質感和底紋在 `src/css/looks.css`、`backgrounds.css` |
| 場合配方 | `tools/recipes.tsv` |
| 首頁、版型池、調配頁 | `src/pages/` |

改完執行 `python3 tools/build.py`，`engine/`、索引和網頁會一起更新；配色對比不足、版型缺資料會直接報錯。測試需要 Node 和 Chrome：

```bash
cd tests && npm install && npm test                         # 不超出畫面、每一下都有反應、互動、列印、工具
STYLE="font=mono&look=glass" npm test -- layout.test.mjs    # 換一種外觀再檢查
npm run shots -- before                                     # 改之前截圖；改完再截一次 after
npm run diff -- before after                                # 比對哪幾頁變了
npm run thumbs                                              # 重新產生版型池的縮圖
```

## 授權與來源

照片、地圖、圖示、字型的來源見 [assets/CREDITS.md](assets/CREDITS.md)。範例中的數據、人名、公司都是虛構的。
