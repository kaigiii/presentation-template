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

### `columns`

直條圖。labels + values 或 series:[{name, values, color, beat, error}]；stacked 堆疊； edges:[20,30,…] 代替 labels 就是直方圖；highlight 強調的標籤，其他變灰； dots:true 畫點不畫長條（軸不從 0 開始、或重點是誤差範圍時）；標籤用 \n 可以分兩行。

範例：`reading-page`、`columns`、`grouped-columns`、`error-bars`、`stacked-columns`、`histogram`

### `line`

折線圖。labels + values 或 series；area 面積；smooth 平滑；dots 每點畫圓；showValues 每點寫數值； band:{from,to,text} 灰色區段；notes:[{at,text,beat,below}] 事件標註；rules 參考線； bare:true 不畫座標軸與標籤，點落在各欄正中央，可以對齊下方的 .grid-5。

範例：`line-chart`、`area-chart`、`line-events`、`user-journey`

### `spark`

走勢小圖：只有線，放在卡片裡。values；area；rule 參考值；min / max 讓多張圖用同一把尺。

範例：`dashboard`、`small-multiples`

### `scatter`

散佈圖／泡泡圖。points:[[x,y],…] 或 [{name,x,y,size}]；x 和 y 各自 {title,min,max,ticks,unit,prefix,log}； trend:true 畫最小平方趨勢線（trendBeat 第幾下）；size 是數值，圓的面積和它成正比。

範例：`scatter-plot`、`bubble-chart`

### `quadrant`

定位圖。x:["低成本","高成本"]、y:["一體適用","高度個人化"]（都是由低到高）；points:[{name,x,y}]，x、y 是 0–100。

範例：`positioning`

### `waterfall`

瀑布圖。items:[["期初",100],["新客戶",46],["流失",-31],["期末"]]：第一項是起點，沒寫數值的是到那裡為止的合計； 最後可以加一條對照 ["超商時薪",190,"compare"]。highlight 讓某個合計變成重點色。

範例：`waterfall`

### `box`

箱形圖。groups:[{name, values:[原始數據]}]，或直接給 {name, box:[最小,Q1,中位數,Q3,最大], outliers:[…]}。

範例：`box-plot`

### `curves`

概念曲線圖（供需、成本收益）。座標 0–100；lines:[{name,from:[x,y],to:[x,y],color,beat}]； points:[{at:["D","S₀"],x:"Q₀",y:"W₀",color,beat}] 自動算出兩條線的交點並畫虛線到座標軸。

範例：`supply-demand`

### `pie`

圓餅圖。items:[[名稱,數值,顏色?]]；donut:true 變環圈，center 是中間的大字；右側自動列出圖例。

範例：`pie-chart`

### `ring`

進度環。value（0–max，預設 100）、unit 預設 %、color。多個環就放多個 figure。

範例：`ring-chart`、`three-rings`、`progress-rings`

### `gauge`

半圓儀表。value、max（預設 100）、unit（預設 %）、color。

範例：`gauge`

### `share`

百分比長條（每列加總 100%）。一列：items:[[名稱,數值]]；多列（問卷量表）：names:[…等級], rows:[[題目,[數值]]]； diverging:true 由「不同意」色過渡到「同意」色。

範例：`likert`、`share-bar`

### `treemap`

矩形樹圖。items:[[名稱,數值]]，面積等於占比，自動排版。

範例：`treemap`

### `people`

象形圖：count 個人裡有 value 個；rows 排成幾列。 要標出不同的人：groups:[{at:[2,12], color:"accent-3", beat:1}]，at 是第幾個人（從 1 開始）。

範例：`pictogram`

### `funnel`

漏斗圖。items:[[名稱,數值]]，自動算每層轉換率。寬度依層次遞減，不代表數值（小數值才看得見）。

範例：`funnel`

### `circles`

同心圓。items:[[名稱,數值]] 由大到小，圓面積等於數值比例（TAM / SAM / SOM）；只寫名稱 ["結果","過程","身分"] 就是由外到內的三層。

範例：`market-size`

### `venn`

文氏圖。sets:["A","B"] 或三個；center 是交集裡的字。一下一個時寫 step:true。

範例：`venn-diagram`

### `bars`

橫條圖。items:[[名稱,數值]]；sort:true 由大到小；highlight 上色；unit。 兩組以上：labels + series:[{name,values,beat}]，note:["−71%",…] 寫在最後一組後面。

範例：`big-number`、`ranked-bars`、`performance-gain`

### `bullet`

子彈圖：實際值對照目標。items:[{name,value,target,max}]；達標與未達標自動用不同顏色。

範例：`bullet-chart`

### `dumbbell`

啞鈴圖。names:["女性","男性"]，items:[[名稱,甲,乙]]，unit；右側自動寫差距，values:true 改成在兩個點上方寫數值。

範例：`dumbbell`

### `slope`

斜率圖。labels:["2015","2025"]，items:[[名稱,前,後]]，highlight；標籤重疊時自動錯開。

範例：`slope-chart`

### `population`

人口金字塔。labels 由小到大；left / right:{name, values}；unit。

範例：`population-pyramid`

### `rank`

排名變化。labels 是時間，items:[[名稱,[每期名次]]]，highlight。

範例：`rank-change`

### `sankey`

桑基圖。flows:[[來源,去向,數值]]，unit；去向又是別人的來源就自動分成多段。 highlight 是要強調的去向；colors:{"打烊剩下":"accent-3"}、beats:{"報廢":1} 可以指定單一節點。

範例：`sankey-diagram`

### `gantt`

甘特圖。labels 是時間格，tasks:[[名稱,從第幾格,幾格,顏色?,長條上的字?]]，milestone:["決賽",格數]，unit 寫在長條上。

範例：`gantt`

### `radar`

雷達圖。labels 是面向，series:[{name,values,color,beat}]，max 預設 100。

範例：`radar-chart`

### `heat`

熱力圖。rows、cols 是標籤，values 是二維陣列，沒有資料的格子寫 null；顏色深淺依最大值換算；color；numbers:true 在格子裡寫出數值（加 unit）。

範例：`heatmap`、`retention`

### `calendar`

日曆熱力圖。start:"2026-06-01"（週一），days 是每天一個數字的字串或陣列，0–4 代表由少到多。

範例：`calendar-heatmap`

### `risk`

風險矩陣。items:[{name, x:可能性, y:影響, beat}]（1 到 size，預設 5）；格子顏色由 x×y 決定；點上的編號依 items 的順序，旁邊自己放清單。axes:["可能性","影響"]。

範例：`risk-matrix`

### `month`

月曆。year、month；events:[{day, to, text, color, beat}]，to 是結束日（跨週自動接到下一列）；start:"sun" 從週日開始，預設週一。

範例：`month-calendar`

### `taiwan`

台灣縣市地圖。values:{"臺北市":72,…}（台／臺、有沒有縣市都可以，新竹與嘉義要寫縣或市）； shape:"map" 真實邊界、"tiles" 方格；bins:[25,40,60] 分級；unit；color。

範例：`taiwan-tiles`、`taiwan-map`

### `world`

世界地圖。values:{"台灣":72,"JP":65}（中文國名或兩碼代號）上色，bins:[25,50] 分級； highlight:["台灣","日本"] 只標出國家、不分級； pins:[{name, at:[經度,緯度], beat, below}] 標城市；routes:[["台北","東京"]] 連線（名稱要和 pins 相同）。

範例：`world-map`、`world-routes`

### `pareto`

柏拉圖（80/20）。items:[[原因,次數]]，自動由大到小排並畫累積百分比；cut 是目標線（預設 80），前面那幾項上色；lineBeat 累積線第幾下。

範例：`pareto`

### `forecast`

情境預測。labels 是全部時間；actual:[已發生的數值]；scenarios:[{name, values:[之後的數值], color, beat}]，由高到低， 從最後一個實際值分岔；最高與最低之間自動塗淡色。

範例：`forecast`

### `candles`

K 線圖。items:[[日期,開,高,低,收]]；up、down 是漲跌顏色，預設紅漲綠跌（台灣慣例），美式寫 "up":"good","down":"bad"；notes:[{at:日期,text,beat}]。

範例：`candlestick`

### `survival`

存活曲線（Kaplan–Meier）。groups:[{name, points:[[時間,百分比],…], color, beat}]，第一點寫 [0,100]；xTitle、yTitle；median:true 標出 50%。

範例：`survival-curve`

### `forest`

森林圖（多個研究的效果量與信賴區間）。items:[[研究,效果,下限,上限,權重]]；total:[名稱,效果,下限,上限] 合併結果畫菱形，totalBeat 第幾下； none 是「沒有效果」的位置（預設 1，差值用 0）；log:true 比值用對數軸；sides:["左邊代表","右邊代表"]；ticks。

範例：`forest-plot`

### `tree`

樹狀圖（決策樹、組織圖）。root:{text, sub, children:[{text, edge:"是", hot:true, children:[…]}]}。 step:true 一下一層。

範例：`bracket`、`decision-tree`、`org-chart`

### `mind`

心智圖。center，branches:[{text, children:["…"]}]；前一半放左邊、後一半放右邊。step:true 一下一支。

範例：`mind-map`

### `cycle`

循環圖。items:[{text, sub, kicker}]，順時針；center 是中間的字；一下一步寫 step:true。

範例：`cycle`

### `hub`

中心輻射圖。center，items:["…"]；arrows:false 不畫箭頭。

範例：`hub`

### `graph`

節點連線圖（研究架構、狀態圖、關係網絡）。nodes:{id:{text, at:[欄,列], …}}，欄列從 1 開始、可以寫 1.5； links:[[from, to, {text, hot, dash, bend, beat, arrow}]]，to 也可以是座標 [欄,列]（指向一條線的中點）；round:true 用圓形節點；arrows:false 都不畫箭頭。

範例：`ecosystem`、`research-model`、`participant-flow`、`state-machine`

### `layers`

分層架構。layers:[{name, nodes:["…"]}] 由上到下；links:[[上層節點, 下層節點]]。step:true 一下一層。

範例：`architecture`

### `sequence`

時序圖。actors:["…"]，messages:[[誰, 給誰, 內容, "reply"?]]，加 reply 是虛線回應。通常寫 beat:1, step:true。

範例：`sequence`

### `tables`

資料庫關係圖。tables:{users:{at:[欄,列], fields:["🔑 id","name"]}}，links:[["courses.teacher_id","users.id"]] 接在欄位上。

範例：`database`

### `fishbone`

魚骨圖。problem，bones:[[類別,["原因",…]]]，單數在上、雙數在下。step:true 一下一組。

範例：`fishbone`

### `pyramid`

金字塔（由上到下）。items:[[名稱, 說明]]；step:true 由下往上一下一層。

範例：`pyramid`

### `match`

連連看。left、right 是兩排的文字；pairs:[[左,右],…] 從 1 開始的編號；beat 第一條線第幾下（預設 1），step:true 一下連一條。

範例：`matching`
