# Presentation Template

一個**單一 HTML 檔**的網頁簡報模板：不需要安裝任何東西、沒有外部套件，用瀏覽器打開就能報告；內容可以一步一步出現、圖表會動、手機平板也能用，還能直接存成 PDF。

**線上範例：** https://kaigiii.github.io/presentation-template/

---

## 特色

- **零依賴**：一個 `index.html`，沒有 npm、沒有框架，離線也能用。
- **分段出現**：用 `data-b="1"` 標記「按第一下才出現」，配合講話節奏；往回按也會正確回到上一步。
- **22 種範例版型**：封面、大綱、章節頁、大數字、KPI、直條圖、折線圖、環圈圖、供需圖、卡片、流程、時間軸、優缺點、比較表、滿版圖、左圖右文、筆電畫面、金句、團隊、Q&A、參考資料、結尾。
- **3 種主題**：一行切換。
- **任何裝置**：畫面固定 16:9 並自動縮放；平板上防止誤觸放大。
- **講稿**：每張的講稿寫在 `data-notes`，按 **N** 顯示（只有你看得到）。
- **匯出 PDF**：瀏覽器「列印 → 另存為 PDF」，每張一頁、所有內容都顯示。

## 操作方式

| 動作 | 下一步 | 上一步 |
|---|---|---|
| 鍵盤／簡報筆 | → 、空白鍵、Enter、PageDown | ← 、Backspace、PageUp |
| 滑鼠／觸控 | 點畫面右側 2/3 | 點畫面左側 1/3 |
| 手勢 | 向左滑 | 向右滑 |

| 按鍵 | 功能 |
|---|---|
| **F** 或右下角按鈕 | 全螢幕 |
| **N** | 顯示／隱藏講稿 |
| **Home / End** | 第一張／最後一張 |
| 網址加 `#5` | 直接打開第 5 張 |

## 快速開始

1. 下載或 clone 這個 repo。
2. 打開 `index.html` 看 22 張範例。
3. 複製一份，保留需要的版型、刪掉其他的，把文字和圖片換成你的內容。
4. 用瀏覽器打開，從頭按到尾檢查。

### 換主題

改 `<body>` 的 `data-theme`：

```html
<body data-theme="report">   <!-- 數據報告：米灰底、紅綠重點色 -->
<body data-theme="cream">    <!-- 柔和人文：米白底、襯線標題、金綠色 -->
<body data-theme="navy">     <!-- 競賽發表：深藍底、金色重點 -->
```

要自訂顏色，改 `<style>` 最上方的 CSS 變數（`--bg`、`--ink`、`--accent`……）。

### 讓內容分段出現

```html
<section class="slide" data-notes="講稿寫在這裡">
  <h2 data-b="0">進場就出現</h2>
  <div class="card" data-b="1" data-fx="pop">按第 1 下出現</div>
  <div class="card" data-b="2" data-fx="pop">按第 2 下出現</div>
  <div class="card" data-b="2" data-fx="pop" data-at="0.8">第 2 下之後再過 0.8 秒出現</div>
</section>
```

| 屬性 | 說明 |
|---|---|
| `data-b="k"` | 第 k 下出現（0 = 進場就出現） |
| `data-fx` | 效果：`up`（預設）、`left`、`pop`、`fade`、`grow`（橫向長條）、`rise`（直條）、`draw`（SVG 線條） |
| `data-at="秒數"` | 延遲出現，配合講話節奏 |
| `data-count="11.59"` | 數字從 0 跳到目標值（可搭配 `data-decimals` `data-prefix` `data-suffix`） |

## 交給 AI agent 製作

把 `index.html` 和 [`AGENT_GUIDE.md`](AGENT_GUIDE.md) 一起給 agent，並告訴它：

> 先讀 AGENT_GUIDE.md，再用 index.html 的版型幫我做一份關於「〇〇」的簡報，〇 分鐘，〇 人報告。

指南裡有工作流程（先寫逐字稿再做投影片）、按鍵時機規則、內容規則、版型目錄、圖表座標計算方式，以及完成前的檢查清單。

## 檔案結構

```
presentation-template/
├── index.html        模板＋22 張範例版型（CSS、投影片、引擎都在這一個檔案）
├── AGENT_GUIDE.md    給 AI agent 的製作指南
├── README.md
└── assets/photos/    範例照片
```

## 授權與來源

- 範例照片來自 [Unsplash](https://unsplash.com/)（Unsplash License，可免費使用），攝影：RUT MIIT、ThisisEngineering、Nathan Sack、Vitaly Gariev。
- 字型：Noto Sans TC、Noto Serif TC、Inter（Google Fonts，SIL Open Font License）。離線時會自動改用系統字型。
