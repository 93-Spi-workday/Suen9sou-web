---
name: 算九數 suen9sou
description: "宣紙同墨。首屏一個自己砌嘅「九」字，全站得墨色同淡墨，印泥紅只出現喺品牌標誌一處；命盤係墨線 4x4 十二宮格，時辰用一條拖得嘅 24 小時尺。"
colors:
  paper: "#f8f5ee"
  paper-2: "#efebe2"
  paper-3: "#e8e3d8"
  ink: "#1f1d1a"
  ink-2: "#4a4640"
  ink-3: "#6a655d"
  wash: "#d9d3c7"
  seal: "#a5342b"
typography:
  display:   { fontFamily: "Noto Serif TC", fontSize: "clamp(40px,4.6vw,68px) / 34px 手機", fontWeight: 900, lineHeight: 1.25 }
  heading:   { fontFamily: "Noto Serif TC", fontSize: "clamp(30px,3.2vw,46px)", fontWeight: 900, lineHeight: 1.3 }
  glyph-big: { fontFamily: "Noto Serif TC", fontSize: "150px / 104px 手機", fontWeight: 900, lineHeight: 1 }
  lede:      { fontFamily: "Noto Serif TC", fontSize: "19px / 17px 手機", fontWeight: 400, lineHeight: 1.75 }
  body:      { fontFamily: "Noto Serif TC", fontSize: "17px / 16px 手機", fontWeight: 400, lineHeight: 1.75 }
  small:     { fontFamily: "Noto Serif TC", fontSize: "14–15px", fontWeight: 400 }
  micro:     { fontFamily: "Noto Serif TC", fontSize: 12px, fontWeight: 400, note: "只限命盤格入面嘅輔星同干支" }
spacing: { section: "140px / 88px 手機", gutter: "56px / 32px ≤1100 / 20px ≤760", max: 1280px, bar: "76px / 64px 手機" }
rounded: { all: 2px, dot: 50% }
---

# 算九數 DESIGN.md

呢份係算九數網站嘅設計規格。格式係頂部 token，下面寫用法同規矩。改任何介面之前先讀呢份；`app/globals.css` 頂嘅 CSS 變數同呢度嘅 token 一一對應。

方向嚟自 2026-12-11 用 huashu-design 做嘅三方向初稿，Spi 揀咗方向二「一個『九』字」（思路參考靳埭強：將漢字當結構材料，配大留白）。另外兩個方向（命盤即星圖、廟街招牌）同方向卡喺 project files `website/huashu/`。

## Overview

**宣紙同墨，好靜。** 算九數嘅 Reels 好抵死，網站就反過嚟好安靜：大留白、墨色、一個大字。咁樣先襯得起「認真睇吓自己」嗰種心情，亦唔似廟宇或者塔羅網站。

- 首屏主角係一個自己用 SVG 砌嘅「九」字，兩筆（先撇，後橫折彎鈎），入場按筆順寫出嚟。兩筆對應網站做嘅兩件事：排盤（免費）同解讀（報告）。
- 簽名互動係**時辰尺**：一條由 23:00 開始嘅 24 小時尺，十二個時辰各佔一段。首頁同排盤流程用同一個組件（`components/ShichenRuler.tsx`）。
- 命盤永遠係墨線 4x4 十二宮格（`components/PalaceChart.tsx`），地支位置固定：巳午未申喺頂，寅丑子亥喺底；主星直排。
- 排完盤、撳「攞完整解讀報告」之前唔講價錢。

## Colors

顏色只有兩樣嘢：紙同墨。全部低彩度，似印喺紙上面。

| token | 用途 | 嚟源 |
|---|---|---|
| `paper` #f8f5ee | 主底色 | 宣紙白，oklch(.97 .01 85) |
| `paper-2` #efebe2 | 隔段（時辰、報告樣本）| 深一級嘅紙 |
| `paper-3` #e8e3d8 | hover、揀咗嘅底 | 淡墨水洗 |
| `ink` #1f1d1a | 標題、主按鈕、揀咗嘅宮格 | 墨，唔用純黑 |
| `ink-2` #4a4640 | 內文、細線 | 濃淡墨 |
| `ink-3` #6a655d | 最淡嘅字（對 `paper` 對比 >5:1）| 淡墨 |
| `wash` #d9d3c7 | 分隔線、停用按鈕底 | 水洗線，唔用嚟寫字 |
| `seal` #a5342b | **只用喺品牌標誌「盤中九」**（頂欄、分頁圖示）| IG Reels 封面嘅印章紅 |

規矩：
- 印泥紅全站只出現一次。唔好用佢做按鈕、強調、錯誤或者四化。
- 唔好加第三隻有彩色。四化（祿權科忌）用細框字，唔用顏色分。
- 淡過 `ink-3` 嘅色唔可以用嚟寫字。

## Typography

全站一套字：**Noto Serif TC**（思源宋體繁中），由 Google Fonts 載入 400、600、900。

- 標題用 900，好重，同「九」字嘅墨色重量對返。
- 內文 400，行距 1.75。正文最細 16px（手機）／17px（電腦）。
- 12px 只限命盤格入面嘅輔星同干支。
- 中文標點用全形（，。？：（））。唔好用半形逗號。
- 唔好用全大寫小標籤、唔好喺標題上面加細字標籤。

## 語言

- **介面文字**（按鈕、問題、說明、常見問題）：廣東話，同 IG Reels 一樣親切。
- **解盤同分析**（宮位意思、星曜描述、報告樣本、報告內容、排盤結果標題）：一律用**書面語**。Spi 2026-12-11 定。
- 兩種唔好喺同一句入面撈埋。

## Layout

- 內容最闊 1280px，左右留白 56px（≤1100 32px，≤760 20px）。
- 每段上下 140px（手機 88px）。一屏講一件事：九字、時辰、示範盤、報告樣本、流程、常見問題。
- 首屏：左邊九字，右邊標題、兩筆說明、兩粒按鈕。手機九字喺上面，縮到 84% 闊。
- 示範盤同排盤結果：電腦左字右盤；手機盤先出，說明喺下面。
- 排盤流程係成版宣紙，一頁一條問題，內容最闊 640px（出盤嗰頁 1280px）。

## Elevation

冇陰影、冇漸變。層次靠紙色深淺（`paper` → `paper-2` → `paper-3`）同墨線粗幼（0.75px 格線、1px 分隔、1.5px 外框）。頂欄用半透明紙色加少少 blur。

## Shapes

- 圓角全站 2px，即係幾乎方。
- 圓形只用喺時辰尺嘅把手同流程嘅節點。
- 九字筆畫有頓筆同出鋒，但係幾何化，唔扮真毛筆。

## Components

- **btn（主要）**：墨底紙字，52px 高（細版 44px），字距 .12em。每屏最多一粒。
- **btn.ghost（次要）**：透明底墨框。
- **btn[disabled]**：`wash` 底 `ink-3` 字。
- **Logo「盤中九」**（`components/Logo.tsx`、`app/icon.svg`）：紅色 4×4 命盤格，中間 2×2 留空放自己砌嘅「九」，紙色底。Spi 2026-12-11 揀（方案 C，轉紅色）。頂欄 44px；方案頁喺 project files `website/logo/options.html`。
- **Glyph**：首屏九字。hover 右邊其中一筆說明，另一筆會變淡（`wash`）。尊重 reduced-motion。
- **ShichenRuler**：大時辰字＋鐘數＋範圍；尺可以拖、撳、用方向鍵（±10 分鐘，Shift ±1 粒鐘，PageUp/Down ±2 粒鐘）；下面有鐘數輸入。子時會講早子／晚子。`compact` 版用喺排盤流程。
- **PalaceChart**：4x4 墨線格，每格主星直排喺右上、輔星喺左上、干支左下、宮名右下；揀咗嘅格墨底紙字。中間 2x2 放基本資料。手機收起輔星同干支。
- **opt**：排盤流程嘅選項，64px 高，揀咗變墨框加 `paper-3` 底。
- **plan**：報告方案，價錢用 900 字重。
- **steps**：流程真係一個序列，所以先用一二三四；電腦橫向一條墨線，手機直向。
- **faq**：`details`，第一條預設打開。
- **ph（佔位）**：虛線框細字「佔位」，標明未定嘅內容。

## Do's and Don'ts

**Do**
- 用真排盤數據（示範盤：1993-06-19 申時 男，`lib/sample.ts`，有測試對返 iztro）。
- 每個宮格都可以撳，撳完旁邊講呢格講乜同有乜星。
- 加新段落前問：呢段內容最適合嘅形式係乜？唔好默認裝落卡片。

**Don't**
- 唔好再加顏色，唔好用紫色或者黃色（之前 v2、v3 用過，已經放棄）。
- 唔好用陰影、漸變、emoji、圓角卡片加左邊色條。
- 唔好作用戶評價、用戶數字或者媒體報導。
- 首頁唔好出價錢。
