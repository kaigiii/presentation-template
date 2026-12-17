# 圖表與圖解（自動產生，不要手動改）

只寫數據，圖由 `deck.js` 畫：座標、刻度、標籤位置、圖例、配色都自動算好，大小跟著外層的框。

```html
<figure class="card fill" data-chart="columns">
  <script type="application/json">
    {"labels": ["北部", "中部", "南部"], "values": [62, 48, 45], "unit": "%", "highlight": "北部", "beat": 1}
  </script>
</figure>
```

- JSON 的字串和名稱都要用雙引號，最後一項後面不能有逗號。寫錯時圖的位置會直接顯示錯誤原因。
- 有終端機時：`python3 tools/deck.py charts columns` 會印出說明和完整範例。

**大部分類型都能用的選項**

| 選項 | 意思 |
|---|---|
| `beat` | 第幾下出現，預設 0（進場就出現） |
| `step: true` | 從 `beat` 開始，一下出一項 |
| `beats: [0, 1, 1, 2]` | 逐項指定第幾下 |
| `highlight` | 要強調的項目名稱（一個或一組），其他變灰 |
| `highlightBeat` | 強調的那一項第幾下才出現 |
| `unit`、`prefix` | 數值後面、前面的字，例如 `"%"`、`"$"` |
| `color` | `"accent"`、`"accent-2"`～`"accent-4"`、`"muted"`、`"good"`、`"bad"`、`"ink"` |
| `min`、`max`、`ticks` | 座標軸範圍與刻度。長條圖不從 0 開始會誇大差異，必要時在 `.src` 註明 |

## 類型
