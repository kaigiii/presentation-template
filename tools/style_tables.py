"""The four look axes and the tested combinations. Edit here, then run: python3 tools/build.py

The CSS of the looks and backgrounds is in src/css/looks.css and src/css/backgrounds.css; colours are checked by styles.py.
"""

# kind: light, dark or vivid (saturated background). override: CSS variables that should not be computed.
PALETTES = {
    "report": {
        "name": "報告米灰", "kind": "light", "mood": "穩重 數據 經濟 商業 通用",
        "bg": "#f6f5f1", "paper": "#ffffff", "ink": "#12223d", "accent": "#d9472f",
        "accent-2": "#127a66", "accent-3": "#c98a16", "accent-4": "#3d6fb6", "muted": "#8d97a8",
        "override": {"accent-l": "#fbe4de"},
    },
    "cream": {
        "name": "米白金", "kind": "light", "mood": "人文 禮儀 溫柔 質感",
        "bg": "#f8f3ea", "paper": "#fffdf8", "ink": "#2f3b52", "accent": "#a67c3a",
        "accent-2": "#6e8f69", "accent-3": "#c47f6e", "accent-4": "#6f86a8", "muted": "#b3aa9b",
        "override": {"accent-l": "#f1e4cc"},
    },
    "ink": {
        "name": "黑白電光藍", "kind": "light", "mood": "極簡 設計 科技 新創",
        "bg": "#fafaf8", "paper": "#ffffff", "ink": "#111111", "accent": "#2952ff",
        "accent-2": "#111111", "accent-3": "#ff6b35", "accent-4": "#00a88f", "muted": "#b8b8b8",
        "override": {"accent-l": "#e5eaff"},
    },
    "mint": {
        "name": "薄荷", "kind": "light", "mood": "清爽 教育 健康 永續",
        "bg": "#eef6f2", "paper": "#ffffff", "ink": "#133a32", "accent": "#0f8f6e",
        "accent-2": "#e8912c", "accent-3": "#4a7fd6", "accent-4": "#d9576b", "muted": "#9db5ad",
        "override": {"accent-l": "#d3efe5"},
    },
    "vermilion": {
        "name": "朱印", "kind": "light", "mood": "東方 文化 歷史 典雅",
        "bg": "#faf6ef", "paper": "#fffdf9", "ink": "#221a17", "accent": "#c8321f",
        "accent-2": "#2f5d50", "accent-3": "#b8862b", "accent-4": "#3f5f8a", "muted": "#a89f94",
    },
    "sky": {
        "name": "晴空藍", "kind": "light", "mood": "專業 企業 醫療 信任",
        "bg": "#f1f6fc", "paper": "#ffffff", "ink": "#0e2a47", "accent": "#1769d2",
        "accent-2": "#0a8f8f", "accent-3": "#e98a15", "accent-4": "#8b5bd6", "muted": "#9aaabd",
    },
    "sakura": {
        "name": "櫻花", "kind": "light", "mood": "甜美 女性 節慶 溫柔",
        "bg": "#fdf3f4", "paper": "#ffffff", "ink": "#43262f", "accent": "#c93b63",
        "accent-2": "#5a8a6a", "accent-3": "#d98a2b", "accent-4": "#6a78c2", "muted": "#c2aab0",
    },
    "terracotta": {
        "name": "陶土", "kind": "light", "mood": "溫暖 手作 旅行 土地",
        "bg": "#f7efe6", "paper": "#fffaf4", "ink": "#3a251b", "accent": "#b5502c",
        "accent-2": "#5f7245", "accent-3": "#c7923a", "accent-4": "#3e7280", "muted": "#b5a394",
    },
    "matcha": {
        "name": "抹茶", "kind": "light", "mood": "自然 農業 飲食 安靜",
        "bg": "#f3f4e6", "paper": "#fdfdf5", "ink": "#2c3520", "accent": "#5f7f2a",
        "accent-2": "#a8552f", "accent-3": "#b58f1e", "accent-4": "#3c7a85", "muted": "#aeb29a",
    },
    "lavender": {
        "name": "薰衣草", "kind": "light", "mood": "夢幻 心理 創意 柔和",
        "bg": "#f5f2fb", "paper": "#ffffff", "ink": "#2c2247", "accent": "#6d47c9",
        "accent-2": "#1d8a7a", "accent-3": "#d0588f", "accent-4": "#3a78d0", "muted": "#aca3c2",
    },
    "latte": {
        "name": "拿鐵", "kind": "light", "mood": "咖啡 生活 溫暖 閱讀",
        "bg": "#f4ece2", "paper": "#fdf8f1", "ink": "#35261c", "accent": "#7c4a2a",
        "accent-2": "#4f7569", "accent-3": "#c9822f", "accent-4": "#5c6f9c", "muted": "#b3a392",
    },
    "concrete": {
        "name": "水泥灰紅", "kind": "light", "mood": "建築 工業 設計 冷靜",
        "bg": "#e9e9e7", "paper": "#f7f7f5", "ink": "#1c1c1c", "accent": "#d4281c",
        "accent-2": "#3b3b3b", "accent-3": "#8a6d1f", "accent-4": "#2f5f96", "muted": "#a3a3a0",
    },
    "coral": {
        "name": "珊瑚", "kind": "light", "mood": "活潑 社群 行銷 年輕",
        "bg": "#fff5f0", "paper": "#ffffff", "ink": "#3b2030", "accent": "#dd4a3e",
        "accent-2": "#16808a", "accent-3": "#e09a1f", "accent-4": "#6a56b8", "muted": "#c2aca6",
    },
    "lagoon": {
        "name": "潟湖", "kind": "light", "mood": "海洋 環境 旅遊 清涼",
        "bg": "#eaf6f6", "paper": "#ffffff", "ink": "#0d3440", "accent": "#0b7c8c",
        "accent-2": "#e0603e", "accent-3": "#cf9416", "accent-4": "#5a5fc4", "muted": "#98b3b6",
    },
    "mono": {
        "name": "純黑白", "kind": "light", "mood": "極簡 攝影 列印 冷靜",
        "bg": "#ffffff", "paper": "#f5f5f5", "ink": "#000000", "accent": "#000000",
        "accent-2": "#4d4d4d", "accent-3": "#808080", "accent-4": "#a6a6a6", "muted": "#cfcfcf",
    },
    "newsprint": {
        "name": "報紙", "kind": "light", "mood": "新聞 歷史 評論 復古",
        "bg": "#f1ece0", "paper": "#f8f4ea", "ink": "#1b1917", "accent": "#8c1c13",
        "accent-2": "#2d4a5e", "accent-3": "#97731f", "accent-4": "#5b6b3a", "muted": "#aaa292",
    },
    "navy": {
        "name": "深藍金", "kind": "dark", "mood": "競賽 產品 張力 正式",
        "bg": "#16213f", "paper": "#22305a", "ink": "#ffffff", "accent": "#f5be3c",
        "accent-2": "#7ac7c4", "accent-3": "#e0532c", "accent-4": "#9aa8ff", "muted": "#5d6a8f",
        "override": {"accent-l": "rgba(245, 190, 60, 0.16)"},
    },
    "dusk": {
        "name": "暮紫", "kind": "dark", "mood": "科技 AI 夜晚 發表會",
        "bg": "#14121f", "paper": "#221e35", "ink": "#f4f1ff", "accent": "#a78bfa",
        "accent-2": "#34d399", "accent-3": "#f472b6", "accent-4": "#60a5fa", "muted": "#4d4769",
        "override": {"accent-l": "rgba(167, 139, 250, 0.18)"},
    },
    "neon": {
        "name": "霓虹黑", "kind": "dark", "mood": "遊戲 音樂 潮流 科技",
        "bg": "#0c0d10", "paper": "#181a20", "ink": "#f3f5f0", "accent": "#c6f135",
        "accent-2": "#38d6e8", "accent-3": "#ff5fa2", "accent-4": "#9d8bff", "muted": "#4c505c",
    },
    "forest": {
        "name": "深林金", "kind": "dark", "mood": "永續 自然 高級 沉穩",
        "bg": "#10261f", "paper": "#1a3930", "ink": "#f2efe2", "accent": "#e2b653",
        "accent-2": "#7fcf9b", "accent-3": "#ee8a5c", "accent-4": "#86b8e6", "muted": "#4d6a5f",
    },
    "wine": {
        "name": "酒紅", "kind": "dark", "mood": "晚宴 餐飲 藝文 奢華",
        "bg": "#2b0f1a", "paper": "#421b2a", "ink": "#fbeee6", "accent": "#f2a65a",
        "accent-2": "#f08a9b", "accent-3": "#8fc9b5", "accent-4": "#c3a6f0", "muted": "#774a5a",
    },
    "carbon": {
        "name": "碳黑橘", "kind": "dark", "mood": "工程 汽車 運動 力量",
        "bg": "#17181a", "paper": "#242629", "ink": "#f2f2f0", "accent": "#ff7a2f",
        "accent-2": "#5fc3e8", "accent-3": "#f3c63f", "accent-4": "#a9de7c", "muted": "#565a60",
    },
    "abyss": {
        "name": "深海珊瑚", "kind": "dark", "mood": "海洋 科學 神祕 沉浸",
        "bg": "#06222e", "paper": "#0e3443", "ink": "#e9f7f8", "accent": "#ff8a70",
        "accent-2": "#4fd1c5", "accent-3": "#f6c85f", "accent-4": "#8fb4ff", "muted": "#3f6473",
    },
    "chalkboard": {
        "name": "黑板", "kind": "dark", "mood": "教學 校園 懷舊 親切",
        "bg": "#24372f", "paper": "#2e453b", "ink": "#f4f3ea", "accent": "#ffd866",
        "accent-2": "#ff9e9e", "accent-3": "#9fdcf5", "accent-4": "#b9e59a", "muted": "#5f7a6e",
    },
    "aurora": {
        "name": "極光", "kind": "dark", "mood": "太空 未來 AI 夢幻",
        "bg": "#0b1030", "paper": "#171e4a", "ink": "#eef1ff", "accent": "#5ce1e6",
        "accent-2": "#ff7ac3", "accent-3": "#ffd166", "accent-4": "#9b8cff", "muted": "#464f86",
    },
    "espresso": {
        "name": "濃縮咖啡", "kind": "dark", "mood": "質感 餐飲 爵士 溫暖",
        "bg": "#1f1713", "paper": "#30251f", "ink": "#f6ece0", "accent": "#e0a878",
        "accent-2": "#9cc0a4", "accent-3": "#e3766a", "accent-4": "#9fb3d9", "muted": "#655349",
    },
    "sun": {
        "name": "太陽黃", "kind": "vivid", "mood": "大膽 活動 海報 歡樂",
        "bg": "#ffd43b", "paper": "#fff8dc", "ink": "#1a1708", "accent": "#b3210f",
        "accent-2": "#1a1708", "accent-3": "#0b6e69", "accent-4": "#3d3fb0", "muted": "#b89a2a",
    },
    "cobalt": {
        "name": "鈷藍", "kind": "vivid", "mood": "大膽 品牌 科技 清晰",
        "bg": "#1b3bdb", "paper": "#2a49e4", "ink": "#ffffff", "accent": "#ffe14a",
        "accent-2": "#8ff0d0", "accent-3": "#ff9fb8", "accent-4": "#b9c6ff", "muted": "#6f87f0",
    },
    "tomato": {
        "name": "番茄紅", "kind": "vivid", "mood": "熱情 宣言 餐飲 海報",
        "bg": "#b92b1a", "paper": "#9f2213", "ink": "#fff6ec", "accent": "#ffe08a",
        "accent-2": "#ffc2a8", "accent-3": "#b8f0dc", "accent-4": "#d9d0ff", "muted": "#dd7a69",
    },
    "grape": {
        "name": "葡萄紫", "kind": "vivid", "mood": "創意 娛樂 青年 大膽",
        "bg": "#5b2a86", "paper": "#6b389a", "ink": "#ffffff", "accent": "#ffd54a",
        "accent-2": "#7ff0c8", "accent-3": "#ff9ecb", "accent-4": "#a9c8ff", "muted": "#9a74bf",
    },
}

# files: Google Fonts families. head / body: CSS font-family. weight: of headings (some fonts have only one).
FONTS = {
    "sans": {
        "name": "思源黑體", "mood": "通用 清楚 專業", "weight": 900,
        "files": ["Inter:wght@400;600;800", "Noto+Sans+TC:wght@400;500;700;900"],
        "head": '"Inter", "Noto Sans TC", sans-serif',
        "body": '"Inter", "Noto Sans TC", sans-serif',
        "note": "最穩，什麼場合都能用",
    },
    "light": {
        "name": "細黑體", "mood": "優雅 現代 時尚 留白", "weight": 300,
        "files": ["Inter:wght@300;400;600", "Noto+Sans+TC:wght@300;400;700"],
        "head": '"Inter", "Noto Sans TC", sans-serif',
        "body": '"Inter", "Noto Sans TC", sans-serif',
        "note": "標題很細，字要大、頁面要空",
    },
    "heavy": {
        "name": "特黑", "mood": "強烈 海報 宣言", "weight": 900,
        "files": ["Archivo+Black", "Noto+Sans+TC:wght@400;500;700;900"],
        "head": '"Archivo Black", "Noto Sans TC", sans-serif',
        "body": '"Noto Sans TC", sans-serif',
        "note": "英數特別粗，適合大數字",
    },
    "tech": {
        "name": "科技黑體", "mood": "科技 新創 AI 產品", "weight": 700,
        "files": ["Space+Grotesk:wght@400;500;700", "Noto+Sans+TC:wght@400;500;700;900"],
        "head": '"Space Grotesk", "Noto Sans TC", sans-serif',
        "body": '"Space Grotesk", "Noto Sans TC", sans-serif',
        "note": "英數有個性，適合產品名",
    },
    "geo": {
        "name": "幾何黑體", "mood": "俐落 品牌 現代", "weight": 800,
        "files": ["Outfit:wght@400;600;800", "Chiron+Hei+HK:wght@400;600;800"],
        "head": '"Outfit", "Chiron Hei HK", sans-serif',
        "body": '"Outfit", "Chiron Hei HK", sans-serif',
        "note": "昭源黑體＋幾何英文；部分字形為香港標準",
    },
    "serif": {
        "name": "宋體標題", "mood": "人文 正式 報告", "weight": 900,
        "files": ["Noto+Serif+TC:wght@700;900", "Noto+Sans+TC:wght@400;500;700;900"],
        "head": '"Noto Serif TC", serif',
        "body": '"Noto Sans TC", sans-serif',
        "note": "標題宋體、內文黑體，好讀又有份量",
    },
    "book": {
        "name": "全宋體", "mood": "書籍 文學 歷史 學術", "weight": 700,
        "files": ["EB+Garamond:wght@400;600;700", "Noto+Serif+TC:wght@400;500;700;900"],
        "head": '"EB Garamond", "Noto Serif TC", serif',
        "body": '"EB Garamond", "Noto Serif TC", serif',
        "note": "整份都是襯線字，像一本書",
    },
    "classic": {
        "name": "雜誌宋體", "mood": "時尚 雜誌 高級", "weight": 900,
        "files": ["Playfair+Display:wght@700;900", "Noto+Serif+TC:wght@700;900", "Noto+Sans+TC:wght@400;500;700"],
        "head": '"Playfair Display", "Noto Serif TC", serif',
        "body": '"Noto Sans TC", sans-serif',
        "note": "英數粗細對比大，數字很漂亮",
    },
    "sung": {
        "name": "昭源宋體", "mood": "典雅 藝文 品牌", "weight": 800,
        "files": ["Fraunces:wght@400;600;800", "Chiron+Sung+HK:wght@400;600;800"],
        "head": '"Fraunces", "Chiron Sung HK", serif',
        "body": '"Fraunces", "Chiron Sung HK", serif',
        "note": "比思源宋柔和；部分字形為香港標準",
    },
    "ming": {
        "name": "仙人掌明體", "mood": "東方 古典 詩意", "weight": 400,
        "files": ["Cactus+Classical+Serif", "Noto+Serif+TC:wght@400;500;700"],
        "head": '"Cactus Classical Serif", serif',
        "body": '"Noto Serif TC", serif',
        "note": "只有一種粗細，標題靠大小區分",
    },
    "kai": {
        "name": "霞鶩文楷", "mood": "溫暖 故事 書信 教育", "weight": 700,
        "files": ["LXGW+WenKai+TC:wght@400;700"],
        "head": '"LXGW WenKai TC", cursive',
        "body": '"LXGW WenKai TC", cursive',
        "note": "楷書，像手寫信；國小教材也適合",
    },
    "kai-head": {
        "name": "文楷標題", "mood": "文化 東方 親切", "weight": 700,
        "files": ["LXGW+WenKai+TC:wght@400;700", "Noto+Sans+TC:wght@400;500;700"],
        "head": '"LXGW WenKai TC", cursive',
        "body": '"Noto Sans TC", sans-serif',
        "note": "標題楷體、內文黑體",
    },
    "round": {
        "name": "圓體", "mood": "可愛 親子 健康 友善", "weight": 900,
        "files": ["Nunito:wght@400;700;900", "Chiron+GoRound+TC:wght@400;700;900"],
        "head": '"Nunito", "Chiron GoRound TC", sans-serif',
        "body": '"Nunito", "Chiron GoRound TC", sans-serif',
        "note": "有完整粗細的圓體",
    },
    "huninn": {
        "name": "粉圓體", "mood": "可愛 活潑 校園 生活", "weight": 400,
        "files": ["Huninn"],
        "head": '"Huninn", sans-serif',
        "body": '"Huninn", sans-serif',
        "note": "台灣常見的圓體，只有一種粗細",
    },
    "hand": {
        "name": "芫荽手寫", "mood": "手寫 日記 活動 輕鬆", "weight": 400,
        "files": ["Iansui", "LXGW+WenKai+TC:wght@400;700"],
        "head": '"Iansui", cursive',
        "body": '"LXGW WenKai TC", cursive',
        "note": "標題手寫感，內文用文楷維持好讀",
    },
    "poster": {
        "name": "滑油海報", "mood": "海報 復古 運動 標語", "weight": 400,
        "files": ["Bebas+Neue", "WDXL+Lubrifont+TC", "Noto+Sans+TC:wght@400;500;700;900"],
        "head": '"Bebas Neue", "WDXL Lubrifont TC", sans-serif',
        "body": '"Noto Sans TC", sans-serif',
        "note": "標題窄而高，適合短句大字",
    },
    "retro": {
        "name": "朱古力黑體", "mood": "復古 電影 文青", "weight": 400,
        "files": ["DM+Serif+Display", "Chocolate+Classical+Sans"],
        "head": '"DM Serif Display", "Chocolate Classical Sans", sans-serif',
        "body": '"Chocolate Classical Sans", sans-serif',
        "note": "舊電影字幕的味道，只有一種粗細",
    },
    "mono": {
        "name": "等寬", "mood": "程式 技術 極客", "weight": 800,
        "files": ["JetBrains+Mono:wght@400;700;800", "Noto+Sans+TC:wght@400;500;700;900"],
        "head": '"JetBrains Mono", "Noto Sans TC", monospace',
        "body": '"JetBrains Mono", "Noto Sans TC", monospace',
        "note": "英數等寬；英文長句會變寬，注意換行",
    },
}

# id: (name, use)
LOOKS = {
    "soft": ("柔和", "預設：白卡片、淡陰影、圓角"),
    "flat": ("扁平", "沒有陰影和外框，只靠色塊"),
    "line": ("線框", "透明底、細線、直角，學術或建築感"),
    "block": ("粗框硬陰影", "黑粗框加位移陰影，大膽、年輕"),
    "glass": ("玻璃", "半透明卡片，配深色或有底紋的背景"),
    "round": ("大圓角", "很圓、很軟，親子或健康主題"),
    "editorial": ("雜誌", "沒有卡片，只有上緣一條粗線"),
    "tint": ("淡彩", "卡片用重點色的淡色，溫和又有色彩"),
}

BACKGROUNDS = {
    "none": ("素色", "預設"),
    "grid": ("方格", "設計稿、工程、數學"),
    "dots": ("圓點", "筆記本、輕鬆"),
    "lines": ("橫線", "稿紙、書寫"),
    "diagonal": ("斜紋", "活動、運動"),
    "glow": ("光暈", "發表會、科技；深色最好看"),
    "mesh": ("漸層", "品牌、創意、柔和"),
    "circles": ("大圓", "幾何裝飾，留白多的頁面"),
    "band": ("側邊色條", "左緣一條重點色，有系列感"),
    "frame": ("內框", "邀請函、典雅、證書感"),
}

# tested combinations: (name, mood, palette, font, look, background)
COMBOS = {
    "safe-report": ("穩重報告", "期末報告 數據 商業 正式", "report", "sans", "soft", "none"),
    "corporate": ("企業提案", "企業 醫療 信任 專業", "sky", "geo", "soft", "band"),
    "academic": ("學術論文", "研究 口試 論文 嚴謹", "newsprint", "book", "line", "none"),
    "gallery-white": ("美術館", "極簡 攝影 作品集 冷靜", "mono", "light", "editorial", "none"),
    "architect": ("建築圖面", "建築 工業 設計 理性", "concrete", "geo", "line", "grid"),
    "keynote-dark": ("產品發表會", "發表會 產品 科技 晚上", "dusk", "tech", "glass", "glow"),
    "final-stage": ("決賽舞台", "競賽 決賽 張力 正式", "navy", "heavy", "glass", "glow"),
    "ai-future": ("未來感", "AI 太空 未來 科技", "aurora", "tech", "glass", "mesh"),
    "hacker": ("終端機", "程式 資安 技術 極客", "neon", "mono", "line", "grid"),
    "engineering": ("工程橘", "工程 汽車 運動 力量", "carbon", "heavy", "flat", "diagonal"),
    "neo-brutal": ("粗框海報", "大膽 年輕 工作坊 活動", "sun", "heavy", "block", "none"),
    "bold-brand": ("滿版品牌", "品牌 宣言 大膽 行銷", "cobalt", "geo", "flat", "circles"),
    "manifesto": ("紅色宣言", "宣言 倡議 熱情 海報", "tomato", "poster", "flat", "none"),
    "party": ("派對紫", "娛樂 青年 活動 歡樂", "grape", "round", "round", "dots"),
    "magazine": ("時尚雜誌", "雜誌 時尚 品牌 高級", "cream", "classic", "editorial", "none"),
    "oriental": ("朱印文人", "東方 文化 歷史 書法", "vermilion", "ming", "line", "frame"),
    "storybook": ("故事書", "故事 教育 溫暖 閱讀", "latte", "kai", "tint", "none"),
    "classroom": ("黑板教室", "教學 校園 懷舊 國小", "chalkboard", "hand", "line", "none"),
    "notebook": ("手帳", "手寫 日記 旅行 輕鬆", "terracotta", "hand", "tint", "dots"),
    "kids": ("親子圓滾滾", "親子 可愛 健康 友善", "coral", "round", "round", "circles"),
    "sweet": ("櫻花甜點", "甜美 節慶 可愛 溫柔", "sakura", "huninn", "round", "dots"),
    "green-life": ("綠色生活", "環境 永續 健康 教育", "mint", "round", "soft", "circles"),
    "teahouse": ("茶席", "飲食 自然 安靜 農業", "matcha", "kai-head", "flat", "frame"),
    "seaside": ("海邊", "旅遊 海洋 環境 清涼", "lagoon", "geo", "round", "mesh"),
    "deep-sea": ("深海科普", "科學 海洋 沉浸 紀錄片", "abyss", "serif", "glass", "glow"),
    "nature-premium": ("深林高級", "永續 高級 沉穩 品牌", "forest", "sung", "flat", "frame"),
    "banquet": ("晚宴", "晚宴 餐飲 藝文 奢華", "wine", "classic", "editorial", "frame"),
    "jazz-bar": ("爵士酒吧", "餐飲 爵士 復古 電影", "espresso", "retro", "flat", "glow"),
    "soft-dream": ("柔和夢境", "心理 創意 夢幻 柔和", "lavender", "sung", "glass", "mesh"),
    "startup": ("新創極簡", "新創 設計 科技 極簡", "ink", "tech", "flat", "none"),
}
