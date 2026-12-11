---
name: 算九數 suen9sou
description: "深夜打開嘅廣東話紫微 app。夜紫底、紫微紫海報、一粒牛油黃主按鈕,楷書標題配黑體內文;命盤永遠係 4x4 十二宮格。"
colors:
  night: "#120a24"
  night-deep: "#0b0618"
  surface: "#1c1036"
  surface-raised: "#24164a"
  hairline: "#3a2a66"
  hairline-strong: "#5a46a0"
  violet: "#4a1fb8"
  violet-deep: "#2b1466"
  palace: "#5b31c9"
  muted-poster: "#2a2142"
  ink: "#f4f0ff"
  ink-muted: "#b3a8d6"
  lavender: "#cfc2ff"
  yolk: "#ffd84d"
  on-yolk: "#1a1033"
  seal: "#d93a2b"
  paper: "#ffffff"
  paper-ink: "#1a1033"
  paper-muted: "#4a3f6b"
  placeholder-ink: "#3b2a00"
  warn-surface: "#3a1d1d"
  warn-line: "#7a3530"
  warn-ink: "#ffd5d0"
typography:
  display-poster: { fontFamily: "LXGW WenKai TC", fontSize: "clamp(34px,10vw,50px)", fontWeight: 700, lineHeight: 1.15 }
  display-flow:   { fontFamily: "LXGW WenKai TC", fontSize: "clamp(30px,8vw,40px)", fontWeight: 700, lineHeight: 1.15 }
  heading-section:{ fontFamily: "LXGW WenKai TC", fontSize: "24px / 32px ≥900", fontWeight: 700, lineHeight: 1.2 }
  heading-card:   { fontFamily: "LXGW WenKai TC", fontSize: 20px, fontWeight: 700, lineHeight: 1.3 }
  numeral:        { fontFamily: "LXGW WenKai TC", fontSize: "24–28px", fontWeight: 700 }
  title:          { fontFamily: "Noto Sans TC", fontSize: 17px, fontWeight: 700, lineHeight: 1.5 }
  body:           { fontFamily: "Noto Sans TC", fontSize: 16px, fontWeight: 400, lineHeight: 1.65 }
  body-sm:        { fontFamily: "Noto Sans TC", fontSize: 15px, fontWeight: 400, lineHeight: 1.6 }
  caption:        { fontFamily: "Noto Sans TC", fontSize: 13px, fontWeight: 400, lineHeight: 1.5 }
  micro:          { fontFamily: "Noto Sans TC", fontSize: 12px, fontWeight: 700, lineHeight: 1.4 }
spacing: { 1: 4px, 2: 8px, 3: 12px, 4: 16px, 5: 24px, 6: 32px, 7: 48px, 8: 64px, gutter: "16px / 40px ≥900" }
rounded: { xs: 4px, sm: 6px, md: 12px, lg: 16px, xl: 20px, pill: 999px }
---

# 算九數 DESIGN.md

呢份係算九數網站嘅設計規格,寫法參考 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 嘅 DESIGN.md 格式(頂部 token,下面寫用法同規矩)。改任何介面之前先讀呢份;代碼入面嘅 CSS 變數同呢度嘅 token 名一一對應(`--night`、`--r-md`、`--s-4` 等)。

## Overview

算九數係一個講紫微斗數嘅 IG Reels 頻道,網站係佢嘅延伸:**免費排盤,想知點解讀先攞報告**。感覺似深夜打開一個 app:夜紫色底,紫微紫海報,得一粒牛油黃按鈕叫你行動。語氣係香港打工仔傾偈,抵死但唔玄,唔嚇人。

**重點:**
- 命盤係品牌嘅主角:永遠用 4x4 十二宮格,地支位置固定(巳午未申喺頂,寅丑子亥喺底)。海報、流程動畫、結果頁都係同一個格。
- 每個畫面得一個 `{colors.yolk}` 主按鈕。黃色亦用嚟表示「揀咗」,唔用嚟做裝飾。
- 楷書(霞鶩文楷 TC)只用喺標題、星曜名同數字;其他全部用思源黑體(Noto Sans TC)。
- 唔講價錢,直到用家排完盤、撳「攞完整解讀報告」。
- 未定嘅內容一律用黃色「佔位」標籤標明。

## Colors

### Surface
- **Night** (`{colors.night}`):頁面同流程底色。
- **Night Deep** (`{colors.night-deep}`):電腦版兩邊背景、全屏流程後面。
- **Surface** (`{colors.surface}`):步驟卡、解讀預告、箭嘴底。
- **Surface Raised** (`{colors.surface-raised}`):選項掣、分類已揀、底部分頁列。
- **Hairline** (`{colors.hairline}`) / **Hairline Strong** (`{colors.hairline-strong}`):1–1.5px 邊線、進度條底。

### Brand
- **Violet** (`{colors.violet}`):主海報、步驟數字圓、樣本連結字。
- **Violet Deep** (`{colors.violet-deep}`):第二款海報、命盤中宮。
- **Palace** (`{colors.palace}`):命盤宮位格;流程動畫亮起嘅格。
- **Muted Poster** (`{colors.muted-poster}`):「即將推出」海報。
- **Yolk** (`{colors.yolk}`) on **On Yolk** (`{colors.on-yolk}`):主按鈕、已揀選項、已揀宮位、進度條、佔位標籤。
- **Seal** (`{colors.seal}`):淨係用喺「樣本」「示範」印章。

### Text
- **Ink** (`{colors.ink}`):夜紫底上嘅主要文字。
- **Ink Muted** (`{colors.ink-muted}`):說明、副標、FAQ 答案。
- **Lavender** (`{colors.lavender}`):海報副標、命盤中宮說明。
- **Paper / Paper Ink / Paper Muted**:白色樣本卡同佢入面嘅字。

### Semantic
- **Warn**(`warn-surface` / `warn-line` / `warn-ink`):例如「唔知時辰」嘅提醒。唔用紅色做按鈕。

## Typography

| Token | 大細 | 用喺 |
|---|---|---|
| `display-poster` | clamp(34–50px),電腦 30–42px | 海報標題「排你個命盤」 |
| `display-flow` | clamp(30–40px) | 流程每題問題、「你嘅命宮坐天相」 |
| `heading-section` | 24px,電腦 32px | 「先睇樣本,再決定」「常見問題」 |
| `heading-card` | 20px | 樣本卡標題、方案名 |
| `numeral` | 24–28px | HK$18、步驟數字 |
| `title` | 17px 700 | 選項、FAQ 問題、步驟標題 |
| `body` | 16px | 內文 |
| `body-sm` | 15px | 說明、卡片內文 |
| `caption` | 13px | 小標、提示、頁腳 |
| `micro` | 12px 700 | 只限命盤格入面嘅宮名同四化標記 |

規矩:最細 13px(命盤格例外可以 12px);唔用全大楷、唔加字距;一個標題唔好有一個字變色。

## Layout

- **間距**:4、8、12、16、24、32、48、64。邊距手機 16px,電腦(≥900px)40px。
- **手機(<900px)**:一條直欄,最闊 520px 置中;頂部標誌加分類,底部浮動分頁列;海報一張闊 86%,露少少下一張。
- **電腦(≥900px)**:內容最闊 1200px;頂部橫向選單加「免費排盤」掣,收埋底部分頁列;海報三張並排;樣本同「點樣用」左右並排;FAQ 最闊 900px。
- **排盤流程**:全屏。手機係上面命盤動畫、下面問題;電腦係左邊問題、右邊大命盤。出盤後命盤放大到最闊 880px。
- **目標大細**:所有可以撳嘅嘢最少 44px 高。

## Elevation & Depth

全部平面,冇陰影。層次靠顏色深淺(night → surface → surface-raised → violet)。頂部同底部列用半透明加 8px 背景模糊。

## Shapes

| Token | 值 | 用喺 |
|---|---|---|
| `{rounded.xs}` | 4px | 佔位標籤、四化標記、迷你命盤格 |
| `{rounded.sm}` | 6px | 命盤宮位格 |
| `{rounded.md}` | 12px | 按鈕、輸入框、提醒框 |
| `{rounded.lg}` | 16px | 卡片、選項卡、方案卡、解讀預告 |
| `{rounded.xl}` | 20px | 海報、底部分頁列 |
| `{rounded.pill}` | 999px | 分類、箭嘴、西曆農曆切換、進度條 |

## Components

**`button-primary`**:「免費排盤」「下一步」「攞完整解讀報告」。`{colors.yolk}` 底、`{colors.on-yolk}` 字、`title`、`{rounded.md}`,最少 48px(流程入面 56px 全闊)。一個畫面得一個。停用時變 `{colors.surface-raised}` 底 `{colors.ink-muted}` 字。

**`button-option`**:流程選項(我自己、時辰、男女)。`{colors.surface-raised}` 底、1.5px `{colors.hairline}` 邊、`{rounded.md}`,最少 56px。揀咗變 yolk。

**`chip-tab`**:頂部分類。透明底、`{colors.ink-muted}` 字;揀咗變 `{colors.surface-raised}` 底加 1.5px `{colors.hairline-strong}` 內框,`{rounded.pill}`。

**`poster`**:海報。`{colors.violet}` / `{colors.violet-deep}` 交替,「即將推出」用 `{colors.muted-poster}`;`{rounded.xl}`,內距 20px;頂部迷你命盤,下面小標、`display-poster` 標題、副標、右下角主按鈕。

**`carousel-arrows`**:海報下面一行「‹ ●○○○ ›」。箭嘴 44px 圓形,到頭尾變半透明停用;鍵盤左右掣都得。

**`palace-chart`**:4x4 命盤。宮位格 `{colors.palace}`、`{rounded.sm}`,左上星曜(楷書),左下宮名(`micro`);四化用白底小標記;已揀宮位變 yolk。中宮 2x2 用 `{colors.violet-deep}`,顯示揀咗嗰宮嘅詳情。

**`plan-card`**:報告方案。`{colors.surface-raised}` 底、`{rounded.lg}`;左邊名同描述,右邊 `numeral` 價錢;揀咗加 yolk 邊。

**`placeholder-tag`**:「佔位」。yolk 底、`{colors.placeholder-ink}` 字、`micro`、`{rounded.xs}`。

**`sample-card`**:白色樣本卡,右上角斜放 `{colors.seal}`「樣本」印。

## Do's and Don'ts

### Do
- 用同一個 4x4 命盤格去做海報、動畫同結果。
- 一個畫面得一個 yolk 主按鈕;第二個行動用透明底加邊。
- 排完盤先講價錢。
- 未定嘅嘢加「佔位」標籤。
- 星曜位置只可以嚟自排盤程式(iztro),唔好手寫示範星曜當真。

### Don't
- 唔好加陰影、漸變或者發光效果。
- 唔好用紅色做按鈕;seal 紅只係印章。
- 唔好喺內文用楷書;唔好喺標題用黑體。
- 唔好喺首頁或者海報出現價錢。
- 唔好用 emoji 做圖示。
