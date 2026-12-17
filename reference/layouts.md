# 場合配方與版型索引（自動產生，不要手動改）

## 場合配方：常見簡報的建議頁序

`python3 tools/deck.py new 檔名 --recipe id` 直接組好。頁數和順序都可以改。

- `weekly` 週報／專案進度（進度、狀態、同步、例會）：cover-center status-report kanban risk-matrix action-items
- `monthly` 月報／營運報告（KPI、營運、部門、業績）：cover-center executive-summary dashboard line-chart budget pareto action-items
- `quarterly` 季度檢討 QBR（季報、客戶、業務、績效）：cover-center executive-summary okr waterfall grouped-columns retention forecast action-items closing
- `kickoff` 專案啟動會議（kickoff、啟動、新專案）：cover-center project-charter scope raci gantt risk-matrix call-to-action
- `meeting` 內部會議（開會、討論、議題）：meeting-goals agenda weighted-scores decision action-items
- `decision` 提案請主管決定（決策、核准、採購、評估）：cover-center executive-summary pros-cons weighted-scores calculation risk-matrix decision
- `retro` 專案回顧檢討（復盤、結案、KPT）：cover-center timeline-photo retrospective five-whys action-items
- `incident` 事故檢討（當機、資安、危機、客訴）：cover-center incident-timeline five-whys pareto action-items
- `onboarding` 新人到職說明（新人、入職、人資）：cover-center agenda-cards org-chart strategy-house first-90-days plain-language faq closing
- `training` 員工教育訓練（內訓、課程、技能）：cover-center learning-goals customer-story process pipeline do-dont quiz poll exit-ticket
- `policy` 制度與規定宣導（法規、資安、合規、人資）：cover-center problem plain-language do-dont true-false faq contact
- `town-hall` 全員大會（公司、願景、士氣）：cover-photo executive-summary number-grid photo-years strategy-house horizons award qa
- `handover` 工作交接（離職、交接、文件）：cover-center project-charter raci risk-register roadmap action-items
- `review` 個人績效自評（考績、升遷、年度）：cover-center okr resume before-after customer-story first-90-days closing
- `sales` 業務提案（客戶、銷售、報價、B2B）：cover-photo problem problem-solution phone-features customer-story calculation pricing decision contact
- `product-launch` 產品發表會（新品、上市、發布）：cover-photo manifesto video photo-slider specs comparison-table pricing closing
- `marketing-plan` 行銷企劃（廣告、活動、社群、檔期）：cover-center persona positioning three-points month-calendar budget okr call-to-action
- `campaign-report` 行銷成效報告（廣告、成效、轉換）：cover-center executive-summary funnel grouped-columns pie-chart budget action-items
- `brand` 品牌介紹（品牌、形象、故事）：cover-photo manifesto photo-wall photo-story three-points reviews contact
- `company` 公司介紹（企業、簡介、關於我們）：cover-photo number-grid photo-years world-routes three-cards logo-wall team contact
- `case-study` 客戶成功案例（見證、故事、成效）：cover-photo customer-story problem-solution performance-gain testimonial call-to-action
- `social` 社群內容企劃（IG、小編、貼文、內容）：cover-center persona icon-grid month-calendar polaroids okr
- `strategy` 年度策略（願景、目標、計畫）：cover-center executive-summary pestel swot strategy-house horizons okr budget qa
- `market` 市場與競爭分析（產業、競爭、市調）：cover-center market-size five-forces bubble-chart feature-matrix positioning reading-page closing
- `consulting` 顧問式書面報告（閱讀、寄送、分析）：cover-center executive-summary reading-page reading-page waterfall weighted-scores roadmap risk-register
- `pitch` 創業募資（投資人、新創、demo、day）：cover-photo problem problem-solution three-phones market-size business-model area-chart feature-matrix forecast team closing
- `finance` 財務報告（財報、損益、法說會）：cover-center executive-summary income-statement waterfall budget forecast risk-register closing
- `invest` 投資分析（股票、基金、理財）：cover-center candlestick income-statement five-forces forecast risk-matrix closing
- `budget` 預算申請（經費、補助、預算）：cover-center problem scope share-bar calculation forecast decision
- `okr` 目標設定（OKR、KPI、季度）：cover-center manifesto okr raci roadmap action-items
- `lesson` 一堂課（上課、教學、老師）：cover-center learning-goals kwl definition worked-example fill-blanks group-discussion exit-ticket homework
- `math` 數學與理化課（公式、數學、物理、化學）：cover-center learning-goals formula derivation worked-example worked-example quiz homework
- `language` 語言課（英文、日文、單字、文法）：cover-center word-list word-card sentence-pattern fill-blanks matching group-discussion homework
- `history` 歷史與社會課（歷史、地理、公民）：cover-photo learning-goals timeline cause-effect world-map photo-story dialogue group-discussion homework
- `literature` 國文與文學課（文學、閱讀、詩）：cover-center lyrics close-reading sentence-parts word-cloud group-discussion homework
- `science` 科學實驗課（實驗、自然、生物）：cover-center learning-goals hypotheses experiment-steps columns true-false exit-ticket
- `kids-class` 幼兒與國小活動（兒童、親子、小朋友）：cover-strips sorting matching flip-cards quiz-board award
- `workshop` 工作坊（實作、手作、帶領）：cover-center session-plan poll experiment-steps break-timer quiz spinner-wheel call-to-action
- `parents` 家長會（班級、親師、學校）：cover-center session-plan self-intro rubric month-calendar do-dont faq contact
- `review-game` 複習搶答（遊戲、競賽、測驗）：cover-center game-rules quiz-board scoreboard true-false flip-cards award
- `class-report` 課堂報告（期末、分組、大學）：cover-split agenda big-number columns process pros-cons checklist qa references
- `thesis` 論文口試（研究、碩士、博士）：cover-center research-gap hypotheses research-model research-process experiment-design sample-table statistics-table error-bars hypothesis-results study-comparison limits-next research-conclusion apa-references
- `conference` 研討會發表（學會、研究、發表）：cover-center research-gap research-model research-process scatter-plot error-bars study-comparison research-conclusion closing
- `lab-meeting` 研究進度報告（實驗室、指導教授）：cover-center hypotheses box-plot statistics-table five-whys gantt action-items
- `journal-club` 文獻導讀（論文、閱讀、期刊）：cover-center research-quote experiment-design forest-plot limits-next group-discussion
- `clinical` 臨床試驗成果（醫學、藥物、病人）：cover-center research-gap participant-flow sample-table survival-curve forest-plot limits-next research-conclusion
- `case-report` 病例討論（醫院、護理、臨床）：cover-center case-report timeline fishbone decision-tree checklist apa-references
- `science-talk` 科普演講（大眾、科學、TED）：cover-photo manifesto big-number browser-window cause-effect cycle line-events quote-photo closing
- `survey` 問卷調查結果（民調、市調、滿意度）：cover-center sample-table likert pie-chart ranked-bars word-cloud limits-next call-to-action
- `tech-talk` 技術分享（工程師、研討、程式）：cover-center problem code-steps terminal performance-gain do-dont closing
- `architecture` 系統設計審查（架構、設計、評估）：cover-center scope architecture sequence database weighted-scores risk-matrix action-items
- `demo` 產品示範（展示、操作、軟體）：cover-center input-output laptop screenshot-zoom three-phones api call-to-action
- `capstone` 專題與黑客松（競賽、專題、hackathon）：cover-photo problem problem-solution architecture laptop dumbbell comparison-table team closing
- `data` 資料分析報告（分析、數據、洞察）：cover-center executive-summary histogram scatter-plot heatmap retention so-what action-items
- `roadmap` 產品規劃（路線圖、功能、排程）：cover-center persona empathy-map priority-matrix roadmap okr risk-matrix decision
- `design-review` 設計提案（UI、介面、使用者、設計）：cover-center persona empathy-map user-journey three-phones photo-slider so-what decision
- `self-intro` 自我介紹（認識、新生、破冰）：self-intro icon-grid photo-years contact
- `interview` 面試簡報（求職、履歷、應徵）：self-intro resume portfolio-item customer-story before-after first-90-days contact
- `portfolio` 作品集（設計、攝影、藝術）：cover-outline self-intro portfolio-item portfolio-item photo-wall testimonial contact
- `travel` 旅行計畫（旅遊、行程、出國）：cover-strips world-routes multi-day-trip day-trip share-bar checklist contact
- `travel-share` 旅行分享（遊記、照片、回憶）：cover-photo world-routes photo-story collage polaroids photo-years closing
- `book` 讀書心得（書評、導讀、閱讀）：cover-center book-review highlighted-text ring-chart three-points call-to-action
- `speech` 演講（故事、TED、分享）：cover-photo manifesto photo-story big-number quote-photo iceberg recap
- `hobby` 興趣分享（嗜好、社團、運動）：cover-photo definition three-cards process collage game-rules closing
- `event` 活動說明會（報名、講座、營隊）：cover-photo event-info session-plan speaker world-routes faq call-to-action
- `awards` 頒獎典禮與尾牙（晚會、表揚、年終）：invitation session-plan nominees award award spinner-wheel greeting
- `wedding` 婚禮與生日（紀念、回顧、祝福）：greeting photo-years polaroids photo-wall flip-cards lyrics thanks
- `worship` 聚會與典禮朗讀（敬拜、歌詞、經文、追思）：cover-center lyrics lyrics quote-photo lyrics thanks
- `charity` 公益募款（捐款、志工、非營利）：cover-photo big-number photo-story taiwan-tiles donation testimonial call-to-action
- `recruit` 招募與社團招生（徵才、招生、社團）：cover-photo number-grid collage hiring reviews faq event-info
- `public-policy` 政策說明（政府、公聽會、社區）：cover-center problem taiwan-map pros-cons plain-language budget timeline-photo faq contact
- `community` 社區與住戶會議（管委會、鄰里、志工）：meeting-goals budget data-table weighted-scores poll action-items
- `sports` 比賽與賽程（運動、電競、隊伍）：cover-photo game-rules bracket scoreboard top-five award
- `restaurant` 餐廳與商品介紹（菜單、料理、食譜）：cover-photo photo-story menu recipe reviews event-info

# 版型

依「內容長什麼樣子」分類，HTML 在 `layouts/<分類>.html`。格式：`名字` 說明｜項目數｜需要的照片數｜按幾下講完｜什麼時候用。`-` 表示沒有。

## 封面（cover）：題目、講者

- `cover-split` 封面｜-｜1｜-｜左邊標題、右邊一張和主題有關的大圖。全部進場出現，不需要按。
- `cover-center` 封面：置中大字｜-｜-｜-｜最簡潔的封面，適合任何主題；沒有好照片時用這張。
- `cover-photo` 封面：滿版照片｜-｜1｜-｜用一張有氛圍的照片撐起封面；字放在照片暗的那一側。
- `cover-panel` 封面：左色塊｜-｜-｜-｜左邊重點色色塊放年份或組別編號，右邊標題；有設計感又不需要照片。
- `cover-strips` 封面：三條照片｜-｜3｜-｜右側三條直式照片，適合「人、事、地」多面向的主題。
- `cover-outline` 封面：巨大描邊字｜-｜-｜-｜背景放一個巨大的描邊字（年份、關鍵字），前景放標題。
- `invitation` 邀請函｜1｜-｜-｜雙線外框的邀請頁：什麼活動、幾月幾號、在哪裡。
- `greeting` 祝福／紀念｜1｜1｜-｜滿版照片，中間一句祝福、名字和日期。生日、婚禮、畢業、追思都適用。

## 大綱（agenda）：等一下要講哪幾段

- `agenda` 大綱｜3–5｜-｜1｜按一下後，四項依序出現（data-at 錯開 0.6 秒），配合「第一…第二…」的語速。
- `agenda-cards` 大綱：卡片格｜6｜-｜1｜六個段落以卡片排列，順便標出各段時間。
- `agenda-progress` 大綱：目前進度｜4｜-｜-｜每段開始前放一次，標出「現在講到哪」；複製時只要改哪一列是「現在」。

## 章節頁（section）：換段落

- `section` 章節分隔｜-｜-｜-｜換段落或換講者時用。深色底、大編號。
- `section-photo` 章節頁：左照片｜-｜1｜-｜換章節時用；照片呼應這一章的主題。
- `section-outline` 章節頁：描邊大數字｜-｜-｜-｜極簡章節頁：一個巨大描邊數字＋章節名。
- `section-progress` 章節頁：進度條｜-｜-｜-｜長簡報中，讓觀眾知道「已經講到第幾段」。
- `section-appendix` 附錄分隔｜4｜-｜-｜正式內容結束、進入附錄（備用資料、Q&A 補充圖表）。

## 一句話（statement）：只有一個主張或問句

- `key-line` 金句｜1｜-｜-｜一句話撐起整頁，用來收束一個段落。
- `problem` 問題陳述｜1｜-｜1｜用一個問句開場，讓觀眾先思考。
- `manifesto` 大字聲明｜1｜-｜1｜整頁只有一句主張，螢光筆標出關鍵字；適合段落開頭或結論。
- `research-conclusion` 研究結論｜1｜-｜1｜一句話回答研究問題，下面三點支持。
- `award` 頒獎：揭曉得獎者｜1｜-｜2｜先出獎項，停三秒，再按一下出得獎者。深色背景更有典禮感。
- `certificate` 獎狀／證書｜1｜-｜-｜雙線外框的證書：頒給誰、為什麼、誰簽名。列印成 PDF 就是一張獎狀。

## 並列要點（points）：幾個沒有先後的重點

- `three-cards` 三張卡片｜3｜-｜3｜三個並列的重點，講到哪張按一下出現哪張。
- `tldr` 重點摘要 TL;DR｜3｜-｜3｜放在開頭（先講結論）或結尾（回顧）：三句話講完整份報告。
- `three-points` 三個重點（大編號）｜3｜-｜3｜沒有卡片外框、只靠大編號和留白的三欄重點，比卡片更俐落。
- `checklist` 打勾清單｜6｜-｜2｜已完成的事項、達成的條件、產品具備的功能。
- `so-what` What / So what / Now what｜3｜-｜3｜結論的經典三段：事實 → 意義 → 行動。
- `icon-grid` 圖示網格｜8｜-｜-｜功能總覽、特色清單；每格一個圖示加兩到四個字。
- `executive-summary` 執行摘要｜4｜-｜3｜給沒時間的人看的一頁：情境 → 問題 → 答案 → 要你做什麼。放在第一頁，後面都是補充。
- `okr` 目標與關鍵結果 OKR｜3–4｜-｜3｜一個方向性的目標，加上三到四個可以量的結果；長條是目前達成率。
- `scope` 範圍：做／不做｜3｜-｜2｜專案開始前說清楚：這次做什麼、不做什麼、之後再說什麼。
- `retrospective` 回顧：保留／問題／嘗試｜3｜-｜2｜專案或活動結束後的檢討：繼續做什麼、遇到什麼問題、下次試什麼。
- `meeting-goals` 會議開場｜3｜-｜-｜開會第一頁：今天要帶走什麼、不談什麼、幾點結束。
- `learning-goals` 學習目標｜3｜-｜3｜上課第一頁：學完之後「做得到」什麼，用動詞開頭；最後一頁可以拿回來對照。
- `kwl` 已知／想知／學到 KWL｜3｜-｜2｜上課前後各用一次：已經知道什麼、想知道什麼、學到什麼。第三欄課後再填。
- `hiring` 招募｜3｜-｜4｜一個職缺或社團招募：做什麼、希望你是誰、你會得到什麼，最後是怎麼報名。
- `research-gap` 研究背景與缺口｜3｜-｜3｜研究動機：已知什麼 → 還不知道什麼（研究缺口）→ 所以本研究要做什麼。
- `hypotheses` 研究問題與假設｜3｜-｜3｜列出要檢驗的假設；之後結果頁用同樣的編號（H1、H2…）對照。
- `instruments` 研究工具與信效度｜3｜-｜3｜每個測量工具的來源、題數、信度與效度。
- `hypothesis-results` 假設檢定結果｜3｜-｜3｜逐一回應研究假設：支持／部分支持／不支持，附上關鍵統計量。

## 一段文字（text）：定義、段落、原文

- `article` 兩欄文章｜-｜-｜-｜需要放較多文字時（研究背景、文獻摘要），用雜誌式兩欄排版保持好讀。
- `definition` 名詞定義｜1–2｜-｜2｜介紹一個專有名詞：字典條目的樣式，讓觀眾一眼知道「這是定義」。
- `highlighted-text` 螢光筆段落｜3｜-｜3｜一段文字，講到哪裡就按一下劃到哪裡，引導觀眾看重點。
- `sentence-parts` 句子拆解標註｜3｜-｜3｜把一句話（定義、法條、論點）拆開，逐段加上註解。
- `word-cloud` 關鍵字雲｜-｜-｜-｜訪談、問卷開放題的高頻詞；字越大代表出現越多次。
- `reading-page` 閱讀型頁面（文字＋圖表）｜3｜-｜-｜不上台講、直接寄出去給人讀的頁面：標題是結論，左邊三段論述，右邊證據，下面寫所以呢。
- `word-card` 單字卡（附照片）｜1｜1｜2｜一個單字配一張照片：發音、詞性、意思、例句。先看圖猜，再出意思。
- `word-list` 單字表｜6–8｜-｜1｜一次複習六到八個單字：先出外文，請學生說，再按一下出中文。
- `sentence-pattern` 句型結構｜3–4｜-｜3｜同一個句型的幾個例句，上下對齊，看得出每個位置放什麼。
- `close-reading` 文本細讀（原文＋眉批）｜3｜-｜3｜左邊原文，右邊眉批；講到哪一句就畫線、出註解。
- `lyrics` 歌詞／經文／詩｜3–4｜-｜3｜大家一起唱或唸：置中大字，一行一下，下面可以放另一種語言。

## 公式算式（formula）：公式、推導、把帳算給人看

- `formula` 公式與符號說明｜3–4｜-｜3｜一條公式放大，下面說明每個符號是什麼、單位是什麼；顏色互相對應。
- `derivation` 推導過程｜4–5｜-｜4｜一行算式配一行理由，一步一步往下推；最後一行是答案。
- `calculation` 算給你看｜3｜-｜3｜把效益拆成幾個數字乘起來，聽眾可以自己驗算；最後一格是結果。

## 引言證言（quote）：別人說的話、引用研究

- `testimonial` 推薦語＋照片｜1｜1｜-｜使用者、受訪者、專家的一句話；放大引號與照片增加可信度。
- `reviews` 三則評價｜3｜-｜3｜三個不同角色的回饋並排（學生、老師、家長；或客戶、夥伴、評審）。
- `quote-photo` 金句＋背景照片｜1｜1｜-｜名人名言或核心理念疊在暗色照片上，製造停頓。
- `dialogue` 訪談對話｜3｜-｜3｜使用者訪談、情境模擬：用對話泡泡重現真實的一段對話。
- `research-quote` 研究引用｜1｜-｜1｜引用一篇論文或報告的結論：作者、年份、樣本、主要發現。
- `book-review` 書評／影評｜3｜-｜3｜左邊封面，右邊評分、一句話推薦和三個重點。

## 一個數字（number）：一兩個數字就講完

- `big-number` 大數字｜1–2｜-｜1｜先講一個震撼的數字（進場時從 0 跳到目標值），按一下再出現對照組。
- `gauge` 半圓儀表｜1｜-｜1｜單一指標相對於目標的達成率（滿意度、完成度、預算使用）。
- `pictogram` 象形圖｜1｜-｜1｜把比例換成「每 10 人有幾人」，比百分比更有感。
- `two-numbers` A vs B 大數字｜2｜-｜1｜兩個數字正面對決（有 vs 沒有、我們 vs 平均）。
- `number-change` 前後變化數字｜1｜-｜1｜一個指標的「從 → 到」，加上變化幅度。

## 多個數字（numbers）：三個以上、彼此獨立的數字

- `three-numbers` 三個數字｜3｜-｜3｜三個關鍵數字並排，每按一下出現一個，數字會跳動。
- `dashboard` KPI 儀表板｜4｜-｜-｜一頁看完多個指標：數值、與上月比較、走勢小圖。
- `number-grid` 六格數據｜6｜-｜-｜成果總覽：一次列出六個關鍵數字，不需要圖表。
- `numbers-photo` 滿版照片＋數據｜3｜1｜3｜照片當背景、上面疊三個數字；適合成果或規模。
- `donation` 捐款可以做什麼｜3｜1｜3｜把金額換算成具體的東西，讓捐款人知道自己改變了什麼。

## 比大小（category）：各類別的數值、排名

- `columns` 直條圖｜3–6｜-｜1｜進場出現座標軸，按一下長條從底部長出來。只要改 JSON 裡的 labels 和 values。
- `grouped-columns` 群組直條圖｜4｜-｜2｜兩個時間點（或兩組）在多個類別上的比較；先出舊、再出新。
- `ranked-bars` 排名橫條圖｜5–8｜-｜1｜類別多、名稱長時用橫條；由大到小排序，要強調的那一列上色。
- `top-five` 排行榜 Top 5｜5｜-｜5｜由第 5 名往第 1 名倒數揭曉，製造懸念。
- `bullet-chart` 子彈圖（目標達成）｜4｜-｜4｜多個 KPI 對照目標：長條是實際值、黑線是目標、底色是差／普通／好的區間。
- `pareto` 柏拉圖（80/20）｜5–8｜-｜2｜原因由多到少排，線是累積百分比；前幾項就占了八成，先解決它們。
- `error-bars` 平均數＋誤差線｜2｜-｜2｜前後測或組間比較，長條加 95% 信賴區間；誤差線不重疊時差異較可信。

## 隨時間變化（trend）：數字怎麼變、增減了什麼

- `line-chart` 折線圖｜2｜-｜2｜看趨勢。按一下畫出第一條線，再按一下畫出對照線。
- `stacked-columns` 堆疊直條圖｜5｜-｜1｜看總量成長，同時看組成；最多 3–4 段，最重要的放最底下。
- `area-chart` 面積圖｜1｜-｜1｜累積量、使用者數等「量感」強的趨勢；比折線更有份量。
- `line-events` 折線＋事件標註｜1｜-｜2｜趨勢中標出關鍵事件（政策、疫情、上線日），用灰色區塊標出一段期間。
- `waterfall` 瀑布圖｜4–6｜-｜5｜從起點到終點，每一步增加或減少多少（營收變動、預算、人數增減）。
- `slope-chart` 斜率圖｜5–7｜-｜2｜兩個時間點的變化，誰升誰降一目了然；要強調的那條上色加粗。標籤會自動錯開。
- `rank-change` 排名變化圖｜3–5｜-｜2｜幾年來名次怎麼變（市占、排行榜、聲量）；要強調的那條加粗上色。
- `calendar-heatmap` 日曆熱力圖｜-｜-｜1｜每天的活動量（學習天數、出勤、提交次數）；一格一天，越深越多。
- `small-multiples` 小倍數圖｜6｜-｜-｜同一種圖重複排列，每格一個類別，用相同座標比較；比把六條線擠在一張圖清楚。
- `forecast` 情境預測圖｜2–3｜-｜2｜從現在分出樂觀、持平、保守三條路；淡色區是可能的範圍。
- `candlestick` K 線圖｜8–40｜-｜1｜每天的開盤、最高、最低、收盤。預設紅漲綠跌，美式可以對調。
- `survival-curve` 存活曲線｜2–3｜-｜2｜每一組隨時間還剩多少比例，階梯狀下降；可以標出中位數。

## 占比組成（part）：整體由什麼組成

- `ring-chart` 環圈圖｜2｜-｜2｜呈現「占多少比例」。改 JSON 裡的 value 就是百分比。
- `pie-chart` 圓餅圖｜3–5｜-｜1｜組成比例，3–5 塊最清楚；數字直接寫在扇形上，旁邊放圖例。
- `three-rings` 三個小環圈｜3｜-｜3｜三個比例並排比較（使用率 → 推薦率 → 付費率）。
- `progress-rings` 進度環｜4｜-｜1｜多個子項目的完成度並排（專案進度、各組 KPI）。
- `treemap` 矩形樹圖｜5–9｜-｜-｜很多類別的占比；面積代表大小，比圓餅圖能放更多類別。
- `likert` 問卷量表（百分比堆疊）｜4｜-｜4｜李克特量表：每題五個等級的比例；同意在右、不同意在左。
- `share-bar` 組成長條｜3–5｜-｜2｜一條長條看組成，比圓餅圖更省空間、更好比較；下方再展開說明。
- `market-size` 市場規模同心圓｜3｜-｜2｜TAM／SAM／SOM：總市場 → 可服務市場 → 實際能拿到的市場，由外往內。

## 分布（spread）：集中在哪、差異多大

- `heatmap` 熱力圖｜-｜-｜1｜兩個維度的分布（星期 × 時段、科目 × 年級）；顏色越深代表越多。
- `histogram` 直方圖｜-｜-｜1｜看一群數值怎麼分布（成績、年齡、等待時間）；不及格區用重點色。
- `box-plot` 箱形圖｜4｜-｜2｜比較幾組數據的分布：盒子是中間 50%，橫線是中位數，鬚是最小到最大，圈圈是離群值。
- `population-pyramid` 人口金字塔｜-｜-｜1｜兩組（男女、兩年）在各年齡層的分布，左右對稱比較。
- `retention` 留存率表｜4–6｜-｜1｜同一個月加入的人，之後每個月還剩多少；顏色越深留越多。往下看是否一批比一批好。
- `forest-plot` 森林圖｜4–8｜-｜1｜多個研究的效果一起比：方塊是每個研究，橫線是信賴區間，菱形是合併結果；碰到虛線表示不顯著。

## 變數關係（relation）：兩三個變數、流向、交集、定位

- `supply-demand` 供需圖｜-｜-｜1｜課本概念圖。進場顯示原本的均衡，按一下供給線右移、新均衡出現。
- `scatter-plot` 散佈圖＋趨勢線｜-｜-｜1｜看兩個變數有沒有關係；趨勢線用最小平方法算出，附上相關係數。
- `bubble-chart` 泡泡圖｜5｜-｜2｜三個變數一次看：x 價格、y 滿意度、泡泡大小＝市占率。
- `radar-chart` 雷達圖｜6｜-｜1｜多個能力面向的輪廓比較（前後測、兩個方案、兩位選手）。
- `venn-diagram` 文氏圖｜3｜-｜4｜三個條件的交集（技能、興趣、市場需求），中間是你要強調的甜蜜點。
- `positioning` 定位圖（2×2 散點）｜5–6｜-｜2｜兩個維度上，自己和競爭者的位置；找出沒有人佔據的象限。
- `sankey-diagram` 桑基圖（流向）｜4–7｜-｜2｜從哪裡來、到哪裡去（來源 → 結果、預算 → 用途）；線條粗細＝人數。

## 地圖（map）：各縣市數值

- `taiwan-tiles` 台灣方格地圖｜-｜-｜1｜各縣市的數值分布；每個縣市一格、位置大致對應地理，比真實地圖更容易看清小縣市。
- `taiwan-map` 台灣縣市地圖｜-｜-｜1｜各縣市數值分布（真實邊界，含離島小框）；顏色分四級，滑鼠移上去會顯示縣市與數值。
- `world-map` 世界地圖：各國數值｜4–12｜-｜-｜各國的數值用顏色深淺表示。寫中文國名或兩碼代號即可。
- `world-routes` 世界地圖：據點與路線｜3–8｜-｜2｜在地圖上標城市並連線：分公司、供應鏈、旅行路線。用經緯度標點。

## 表格（table）：多個項目 × 多個欄位

- `comparison-table` 比較表｜3–4｜-｜1｜多個面向的比較。重點欄位用 .hl 上色。按一下出現結論。
- `data-table` 資料表＋內嵌長條｜6｜-｜1｜需要精確數字時用表格，但加上內嵌長條讓大小一眼可比。
- `pricing` 方案價格卡｜3｜-｜2｜三個方案並排，推薦的那張放大、加邊框與標籤。
- `feature-matrix` 功能比較表｜5｜-｜5｜和競品逐項比較；自己那欄上底色，用 ✓ △ ✕ 而不是文字。
- `status-report` 專案燈號｜3–6｜-｜1｜每週或每月的進度報告：一列一個專案，用紅黃綠燈表示狀態。先看紅燈。
- `raci` 權責分工表 RACI｜4–6｜-｜-｜每件事誰執行、誰負最後責任、要問誰、要告訴誰。每一列只能有一個 A。
- `risk-register` 風險登記表｜3–6｜-｜-｜每個風險的等級、因應方式、負責人和檢查日期。
- `weighted-scores` 加權評分表｜3–5｜-｜1｜幾個選項用同一組標準打分數，重要的標準權重高；最高分的欄位上色。
- `action-items` 待辦追蹤表｜3–6｜-｜-｜會議結束前的最後一頁：誰、在什麼時候之前、完成什麼。沒有名字和日期就不算待辦。
- `income-statement` 損益表｜6–9｜-｜2｜簡化的損益表：只留聽眾需要的列，小計加粗，最後一列上色；右邊寫解讀。
- `budget` 預算與實際｜4–6｜-｜1｜每個項目的預算、實際花費和差異；長條是實際金額，超支用紅色標出。
- `project-charter` 專案一頁說明｜6–8｜-｜-｜專案啟動會議用：為什麼做、做到什麼程度、多少錢、誰負責，一頁寫完。
- `rubric` 評分規準｜3–5｜-｜-｜作業或報告怎麼打分數：每個面向各等級的具體描述。
- `event-info` 活動資訊｜4–5｜-｜-｜時間、地點、費用、怎麼報名，右邊放 QR code。
- `menu` 菜單／價目表｜6–8｜-｜-｜項目和價錢中間用點線連起來，左右兩欄。餐廳、美髮、課程費用都適用。
- `specs` 產品規格｜5–7｜1｜1｜左邊產品照，右邊規格表；重要的那一項用強調色。
- `literature-table` 文獻比較表｜4｜-｜1｜整理過去研究做了什麼、缺什麼；最後一列是本研究，凸顯補上的缺口。
- `experiment-design` 實驗設計｜2｜-｜1｜準實驗設計：兩組都做前測與後測，只有實驗組接受介入；用表格呈現 O X O。
- `sample-table` 樣本描述｜4–6｜-｜1｜受試者的基本資料；學術三線表格式（只有上、下、表頭三條線）。
- `statistics-table` 統計結果表｜3–4｜-｜1｜推論統計（ANCOVA、t 檢定、迴歸）結果；顯著的 p 值用重點色，旁邊用白話解釋。
- `case-report` 病例報告｜5–6｜-｜2｜左邊病人基本資料與主訴，右邊檢驗數值；超出範圍的用紅色標出，最後出診斷。

## 兩方對照（versus）：A 和 B、前和後、問題和解法

- `pros-cons` 優缺點｜2｜-｜2｜兩欄對照。按一下出現優點，再按一下出現缺點。
- `myth-fact` 迷思 vs 事實｜3｜-｜3｜破除常見誤解：左邊迷思先出現，講者說明後按一下翻出事實。
- `before-after` Before / After｜4｜-｜1｜對照改變前後：左邊灰色（舊）、右邊重點色（新），中間箭頭。
- `do-dont` Do / Don't｜4｜-｜2｜規範、禮儀、操作注意事項：左邊該做、右邊不該做。
- `problem-solution` 問題 → 解法｜3｜-｜3｜左邊痛點、右邊對應的解法，一一對照。
- `dumbbell` 啞鈴圖｜5–6｜-｜1｜同一類別中兩個值的差距（男女薪資、前後測、兩年比較）。
- `process-change` 現況 vs 改善流程｜2｜-｜1｜同一件事的舊流程和新流程上下對照；砍掉的步驟一眼就看得出來。
- `balance` 天平（取捨）｜2｜-｜1｜兩個選項的利弊權衡；天平倒向比較重的一邊，點出結論。
- `photo-slider` 前後對照滑桿｜2｜2｜-｜兩張同尺寸的照片（改版前後、整理前後）；用滑鼠拖動中間的把手比較。直接拖曳，不影響翻頁。
- `decision` 請您決定｜2–3｜-｜3｜會議最後請人做決定：一個問題、兩個選項、各自的代價，標出建議與期限。
- `plain-language` 條文白話對照｜3｜-｜3｜左邊原文、右邊白話：合約、隱私政策、公司規定都適用。
- `study-comparison` 討論：與過去研究對照｜3｜-｜3｜把結果放回文獻中：哪些一致、哪些不同、為什麼不同。
- `limits-next` 研究限制與未來方向｜3｜-｜3｜左右對照：每一個限制，對應一個未來可以怎麼做。
- `contributions` 研究貢獻｜2｜-｜2｜理論貢獻與實務貢獻分兩欄；結論頁前使用。
- `performance-gain` 效能改善前後｜4｜-｜1｜優化前（灰）vs 優化後（綠）的時間，附上縮短的百分比。

## 有順序的步驟（steps）：流程、循環、因果

- `process` 流程｜4｜-｜1｜有先後順序的步驟。按一下，四步依序出現（data-at 錯開）。
- `funnel` 漏斗圖｜4｜-｜3｜一步一步流失的過程（行銷轉換、招生、篩選），標出每一層的轉換率。
- `cycle` 循環圖｜4｜-｜4｜會重複的流程（PDCA、學習循環、產品迭代）；起點上色，最後一條箭頭回到起點。
- `stairs` 階梯｜4｜-｜4｜逐步升級的能力或階段（學習階段、產品路線、成熟度），一下一階。
- `input-output` 輸入 → 處理 → 輸出｜3｜-｜2｜說明一個系統或方法做了什麼（IPO 模型）；三欄依序出現。
- `causal-chain` 因果鏈｜5｜-｜5｜一個原因如何一步步導致結果；找出可以介入的環節。
- `value-chain` 價值鏈｜5｜-｜2｜主要活動一環接一環產生價值，下方是支援活動。
- `five-whys` 五個為什麼｜5｜-｜4｜對一個問題連問五次為什麼，找到真正的原因；最後一項上色。
- `horizons` 三個階段（越走越高）｜3｜-｜3｜短期、中期、長期的重點不同，一欄比一欄高，表示規模或成熟度。
- `worked-example` 例題與解題步驟｜3–4｜-｜4｜左邊題目一直留著，右邊一步一步解；最後一步是答案。
- `experiment-steps` 實驗：材料與步驟｜4–5｜-｜4｜左邊要準備的東西，右邊操作步驟；最後一步提醒注意安全。
- `cause-effect` 原因 → 事件 → 影響｜3｜-｜2｜歷史或時事：中間一個事件，左邊原因、右邊影響。
- `recipe` 食譜｜4｜1｜4｜照片、材料、步驟在同一頁；步驟一下一個。
- `game-rules` 遊戲規則｜3｜-｜3｜目標一句話、三個步驟、怎麼算贏。講完就可以開始玩。
- `research-process` 研究流程｜6｜-｜-｜研究從頭到尾的步驟；一排圖示加時間或對象。
- `pipeline` CI/CD 流程｜5｜-｜-｜每次推送程式碼後自動跑的檢查與部署；綠色完成、黃色進行中。

## 時間安排（schedule）：里程碑、議程、甘特

- `timeline` 時間軸｜4｜-｜4｜里程碑、規劃、歷史。每按一下出現一個時間點。
- `session-plan` 議程時間表｜5–7｜-｜-｜工作坊、研討會、長時間報告的時程表；目前進行中的一列用 .hl 標示。
- `roadmap` 路線圖（泳道）｜4｜-｜4｜未來幾季要做什麼，依類別分泳道；目前所在的那一季上色。
- `gantt` 甘特圖｜7–8｜-｜-｜專案時程：每個任務從哪個月到哪個月；菱形是里程碑。
- `timeline-photo` 垂直時間軸｜5｜1｜4｜事件較多、描述較長時用直式時間軸；旁邊放一張照片。
- `user-journey` 使用者旅程＋情緒曲線｜5｜-｜2｜使用者從認識到習慣的每一步，加上情緒高低；最低點就是要改善的痛點。
- `incident-timeline` 事故時間軸｜4–6｜-｜3｜事故檢討：幾點發生什麼、誰做了什麼；右邊寫影響、原因、怎麼避免。對事不對人。
- `first-90-days` 30-60-90 天計畫｜3｜-｜3｜新工作或新專案的前三個月：每 30 天一個重點和一個看得到的成果。
- `month-calendar` 月曆｜3–8｜-｜3｜一個月的安排：單日或跨日的事件，用顏色分類。改年月和事件就會自動排。
- `resume` 經歷（履歷）｜3–5｜-｜4｜由新到舊列出經歷，每一段只寫一個成果。
- `day-trip` 一天的行程｜4–6｜1｜-｜一天幾點去哪裡，右邊放一張當天的照片。
- `multi-day-trip` 多天行程｜3–4｜4｜4｜一天一張卡：照片、主題、三件事。一眼看完整趟。
- `photo-years` 照片年表｜3–4｜4｜4｜一年一張照片，由左到右；週年、畢業、成長回顧都適用。
- `bracket` 賽程樹｜4–8｜-｜-｜淘汰賽：最下面是第一輪，往上是晉級的隊伍，最上面是冠軍。

## 階層結構（hierarchy）：上下層、分支、架構

- `pyramid` 金字塔｜4–5｜-｜5｜有層級、有基礎的概念（需求層次、能力模型、優先順序），由底往上出現。
- `decision-tree` 決策樹｜4｜-｜2｜依條件分岔的規則（判斷流程、診斷、選擇方案）；一下展開一個分支。
- `org-chart` 組織圖｜7–14｜-｜2｜團隊分工或系統模組的階層；一下展開一層。
- `mind-map` 心智圖｜6｜-｜3｜一個主題往外展開的分支（系統功能總覽、課程大綱、腦力激盪結果）。
- `architecture` 系統架構圖｜3–4｜-｜2｜分層的技術架構（前端／後端／資料），一下一層，重點路徑用重點色。
- `layer-stack` 堆疊層｜4｜-｜4｜由下往上疊起來的技術堆疊或能力基礎；越底層越基礎。
- `fishbone` 魚骨圖｜6｜-｜6｜找問題的根本原因：魚頭是問題，每根大骨是一類原因。
- `iceberg` 冰山模型｜4｜-｜4｜看得到的只是表面，真正的原因在水面下；先出水上、再一層層往下。
- `strategy-house` 策略屋｜3–4｜-｜4｜屋頂是願景，柱子是三到四個重點工作，地基是共同的價值或能力。
- `file-tree` 專案結構｜8｜-｜1｜資料夾樹狀結構加一句說明；讓評審快速理解程式怎麼組織。
- `tech-stack` 技術棧｜4｜-｜4｜依層級列出使用的技術；一下一層。

## 節點連線（network）：誰連到誰、誰呼叫誰

- `hub` 中心輻射｜8｜-｜2｜一個核心連到很多應用（平台 → 多種學科、多個合作夥伴）。
- `ecosystem` 關係網絡圖｜6–10｜-｜3｜人、組織、系統之間的連結；圓越大越核心，線越粗關係越緊密。
- `research-model` 研究架構圖｜4｜-｜2｜變項之間的關係：自變項 → 依變項，加上中介與調節變項；線上標假設編號。
- `participant-flow` 受試者流程圖｜6–7｜-｜2｜從篩選到分析各剩多少人、為什麼排除；臨床試驗（CONSORT）或文獻篩選（PRISMA）都用這種圖。
- `sequence` 時序圖｜4｜-｜6｜系統元件之間誰先呼叫誰；實線是請求、虛線是回應。
- `database` 資料庫關係圖｜4｜-｜1｜資料表、欄位與關聯；🔑 主鍵、🔗 外鍵，線表示一對多。
- `state-machine` 狀態圖｜5｜-｜2｜一個物件會經過哪些狀態、什麼事件觸發轉換（關卡、訂單、帳號）。

## 分格框架（frame）：SWOT、四象限、九宮格、看板

- `swot` SWOT 分析｜4｜-｜4｜內部優劣勢 × 外部機會威脅；一下一格。
- `priority-matrix` 2×2 優先矩陣｜4｜-｜4｜重要性 × 緊急性（或影響 × 成本）分成四類，說明取捨。
- `business-model` 商業模式圖｜9｜-｜1｜九宮格商業模式畫布；先出中間的價值主張，再出其他格。
- `kanban` 看板（專案進度）｜4｜-｜1｜專案目前的任務狀態：待辦 → 進行中 → 審查中 → 完成。
- `risk-matrix` 風險矩陣｜3–6｜-｜4｜風險依「多容易發生 × 有多嚴重」放進格子；右上角先處理。編號對應右邊清單。
- `pestel` 外部環境 PESTEL｜6｜-｜3｜從六個方向看外部環境對自己的影響：政治、經濟、社會、科技、環境、法律。
- `five-forces` 五力分析｜5｜-｜4｜看一個產業好不好賺：中間是現有競爭，四周是供應商、買方、新進者和替代品。
- `empathy-map` 同理心地圖｜4｜-｜4｜把訪談整理成四格：他說什麼、想什麼、做什麼、感受什麼；中間是誰。
- `concept-frame` 概念辨析｜4｜-｜4｜一個概念放中間，四周是定義、特徵、例子、不是的例子；反例最能釐清。

## 照片（photo）：照片是主角

- `photo-full` 滿版圖｜1｜1｜1｜用一張有情緒的照片製造停頓。按一下浮現一句話。
- `photo-points` 左圖右文｜1｜1｜3｜圖片配兩三個重點，一下一個。
- `three-photos` 三張照片並排｜3｜3｜2｜三個場景、三個案例、三個地點；每張附一行說明。
- `collage` 拼貼（一大四小）｜5｜5｜-｜活動紀錄、成果展示；最重要的一張放大。
- `photo-wall` 照片牆｜8–12｜10｜1｜大量照片的氛圍頁（活動花絮、作品集）；錯落排列，邊緣可以超出畫面。
- `polaroids` 拍立得｜4｜4｜3｜輕鬆的回顧頁（團隊故事、活動回顧）；一下丟出一張。
- `photo-banner` 橫幅圖＋三欄｜1｜1｜3｜上方一張寬橫幅定調，下方三欄說明重點。
- `photo-sections` 左圖右文（上下對齊）｜1｜1｜3｜最常用的照片版型：左邊半頁照片，右邊標題加三個重點。
- `photo-story` 照片故事｜3｜3｜2｜用三張照片講一個時間順序（一天、一個流程、一段旅程）。
- `photo-placeholders` 圖片佔位｜4｜-｜-｜還沒有照片時先放佔位框，標出建議比例；之後換成 <img> 即可。
- `customer-story` 客戶案例｜3｜1｜3｜一個真實客戶的故事：遇到什麼問題、怎麼做、得到什麼結果；數字最後出現。
- `portfolio-item` 作品介紹｜3｜1｜1｜一張大圖，右邊寫你的角色、做了什麼、結果。

## 畫面展示（device）：截圖、手機、網站、影片

- `laptop` 裝置畫面｜1｜1｜1｜展示系統或 App 截圖，放進筆電外框更有產品感。按一下出現功能標註。
- `screenshot-zoom` 截圖＋放大鏡｜1｜1｜2｜截圖太小看不清時，圈出重點並放大顯示在旁邊。
- `hotspots` 圖片標註點｜1｜1｜3｜在照片或截圖上標出編號，旁邊逐一說明。
- `phone-features` 手機畫面＋功能說明｜1｜1｜2｜展示 App：手機置中，左右各兩個功能說明。
- `three-phones` 三支手機｜3｜3｜2｜App 的三個主要畫面並排，中間那支稍微高一點。
- `browser-window` 瀏覽器視窗｜1｜1｜1｜展示網站或後台；截圖放進瀏覽器框，比直接貼截圖更有質感。
- `video` 影片頁｜1｜-｜-｜播放示範影片；切到這頁會自動從頭播放，離開就暫停。也可以點影片暫停。
- `video-cover` 影片封面＋播放鍵｜1｜1｜-｜影片放在 YouTube 等外部網站時，用封面圖＋播放鍵＋連結。點畫面開啟連結。

## 人或單位（people）：團隊、講者、合作夥伴

- `team` 團隊｜4｜-｜-｜組員與分工。全部進場出現。
- `speaker` 講者介紹｜1｜1｜1｜介紹自己或來賓：照片、頭銜、三個經歷。
- `round-photo` 圓形照片＋文字｜1｜1｜1｜介紹一個人或一個物件；圓形裁切比方形更柔和。
- `logo-wall` 合作夥伴 Logo 牆｜8｜-｜-｜合作單位、客戶、贊助商；Logo 統一用灰階，大小一致。
- `persona` 人物誌 Persona｜1｜-｜4｜一個代表性的使用者：是誰、想達成什麼、卡在哪裡、一句他會說的話。
- `self-intro` 自我介紹｜3｜-｜3｜左邊大頭照，右邊名字和三個讓人記得的事。
- `nominees` 入圍名單｜3–4｜-｜1｜三到四位入圍者，各一句特色；按最後一下亮出得獎的人。

## 程式碼（code）：程式、指令、API

- `code-steps` 程式碼＋逐段標示｜3｜-｜3｜展示一段關鍵程式碼，按一下標示一段並在旁邊說明；行號、語法上色已內建。
- `code-notes` 程式碼＋編號註解｜3｜-｜3｜程式碼旁邊放編號圓點，右側對應說明；適合講解演算法。
- `code-diff` 程式碼前後差異｜1–2｜-｜1｜改了什麼一目了然：紅色刪除、綠色新增（像 Git diff）。
- `terminal` 終端機畫面｜1｜-｜2｜示範指令與輸出；指令會逐字打出，輸出一下出現一段。
- `api` API 請求與回應｜2｜-｜1｜左邊送出什麼、右邊收到什麼；上方用 HTTP 標籤標方法與狀態碼。

## 現場互動（interactive）：投票、測驗、計時、抽籤

- `poll` 現場投票｜4｜-｜1｜先問觀眾、請大家舉手，再按一下揭曉調查結果。
- `quiz` 隨堂測驗｜4｜-｜2｜問一題選擇題，讓觀眾想一下，再按一下揭曉正確答案（其他選項變淡、正解變綠）。
- `break-timer` 中場休息倒數｜-｜-｜-｜工作坊或長報告的休息頁；進到這張就開始倒數（data-timer 秒數可改）。
- `tabs` 分頁切換｜3｜-｜-｜同一頁放三個角度（學生／老師／學校），現場點分頁切換；點分頁不會換頁。用滑鼠點分頁，按鍵照常換頁。
- `spinner-wheel` 轉盤抽人｜-｜-｜-｜課堂互動：點轉盤隨機抽一位回答問題或分組；名單寫在 data-items。點轉盤開始轉，按鍵照常換頁。
- `scoreboard` 計分板｜3｜-｜-｜分組搶答、遊戲化活動；點 ＋／− 加減分，不會換頁。點按鈕加減分，按鍵照常換頁。
- `typewriter` 逐字打出｜1–2｜-｜2｜一句關鍵的話一個字一個字打出來，製造懸念；data-type 是每個字的毫秒數。
- `flip-cards` 翻牌揭曉｜3｜-｜3｜先讓觀眾猜，再一張一張翻開答案；底下是編號卡。
- `fill-blanks` 填空練習｜3–5｜-｜4｜句子先留空格，學生回答後按一下出答案。
- `matching` 連連看｜3–5｜-｜4｜左右兩排配對：先讓學生說，再一條一條連起來。
- `true-false` 是非題｜3–5｜-｜4｜幾句話讓大家舉手判斷對或錯，再一題一題公布。
- `sorting` 分類練習｜3｜-｜3｜把項目放進幾個籃子：先問大家該放哪裡，再一欄一欄公布。
- `group-discussion` 分組討論｜3｜-｜-｜一個開放的問題，加上三個階段各做幾分鐘；右邊倒數計時。
- `quiz-board` 搶答題板｜12｜-｜-｜四類題目、三種分數：點一格打開題目，再點一下變成已用過。搭配計分板（scoreboard）。用滑鼠點，按鍵照常換頁。

## 問答（qa）：預備問題、FAQ

- `qa` Q&A｜3｜-｜3｜預先準備常見問題，一下出現一題。
- `faq` 常見問題 2×2｜4｜-｜2｜預先回答觀眾最可能問的四個問題。

## 參考資料（refs）：來源列表

- `references` 參考資料｜5–8｜-｜-｜列出所有數據與圖片來源，兩欄排列。
- `apa-references` 參考文獻（APA）｜5–7｜-｜-｜APA 第 7 版格式：凸排（第二行縮排）、依作者姓氏排序、期刊名與卷數斜體。

## 結尾（closing）：謝謝、聯絡、行動呼籲

- `closing` 結尾｜-｜1｜-｜一句結語＋謝謝。進場自動依序出現。
- `call-to-action` 行動呼籲｜3｜-｜1｜報告最後告訴觀眾「接下來可以做什麼」：三個具體行動＋QR code。
- `contact` 聯絡資訊｜4｜-｜-｜結尾放聯絡方式：Email、網站、社群、地址＋QR code。
- `thanks` 致謝｜8｜-｜-｜感謝指導老師、協助單位與受訪者。
- `thanks-questions` 結尾：謝謝＋提問｜-｜-｜-｜深色收尾頁：大字謝謝，下方提示開放提問。
- `recap` 結尾：三個重點回顧｜3｜1｜-｜最後一張同時回顧三個重點，右側一張照片收尾。
- `homework` 作業與下次預告｜2–3｜-｜-｜下課前最後一頁：回家做什麼、什麼時候交、下次上什麼。
- `exit-ticket` 下課前三件事 3-2-1｜3｜-｜3｜下課前請大家寫：三件學到的、兩件有趣的、一個還不懂的問題。
