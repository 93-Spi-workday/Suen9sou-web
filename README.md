# 算九數網站

算九數(@suen9sou)嘅網站:免費排紫微命盤,想知點解讀再攞付費報告。

## 設計

介面規格寫喺 [`DESIGN.md`](DESIGN.md)(宣紙同墨、一個「九」字、時辰尺、墨線命盤)。`app/globals.css` 嘅 CSS 變數同入面嘅 token 一一對應,改介面前先讀。

## 而家有咩

- **首頁**(`components/Home.tsx`):首屏「九」字(`Glyph.tsx`)、時辰尺(`ShichenRuler.tsx`)、可以撳嘅示範盤(`PalaceChart.tsx`,資料喺 `lib/sample.ts`)、報告樣本、流程、FAQ。
- **免費排盤流程**(`components/ChartFlow.tsx`):睇邊個 → 出生日期 → 時辰(用時辰尺,鐘數自動換做時辰)→ 性別 → 免費出十二宮命盤 → 揀報告版本(付款未開通)。排盤喺瀏覽器跑,唔會傳送資料。
- **排盤**(`lib/chart.ts`):用 [iztro](https://github.com/SylarLong/iztro)(MIT)確定性排盤。AI 只負責寫解讀,唔准自己排盤。
- **排盤 API**(`app/api/chart`):`POST { date: "YYYY-MM-DD", hourIndex: 0–12, gender: "男" | "女" }`,畀之後寫報告嘅流程用。
- **測試**(`lib/chart.test.ts`):用已人手核對嘅示範盤(1993-06-19 申時 男)檢查命宮、身宮、十四主星同生年四化;另外測時辰換算同首頁示範盤資料。

## 開發

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run lint
npm run build
```

## 部署

用 Vercel(project `suen9sou-web`)。接駁咗 GitHub:merge 入 `main` 會自動出正式版,每個 PR 有自己嘅預覽網址。唔使設定環境變數。

## 未做

- 農曆輸入、真太陽時校正
- AI 寫報告(用 `/api/chart` 嘅結果做輸入)
- 付款、訂單、交付報告
- 私隱政策、條款、退款安排
- 已知陷阱:八字四柱唔好用 iztro 嘅月柱,要用 lunar-javascript
