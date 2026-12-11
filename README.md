# 算九數網站

算九數(@suen9sou)嘅網站:免費排紫微命盤,想知點解讀再攞付費報告。

## 設計

介面規格寫喺 [`DESIGN.md`](DESIGN.md)(顏色、字體、間距、圓角、元件、做同唔好做)。`app/globals.css` 嘅 CSS 變數同入面嘅 token 一一對應,改介面前先讀。

## 而家有咩

- **首頁**(`components/Home.tsx`):手機 app 式版面,報告海報、樣本、流程、FAQ、底部分頁列。
- **免費排盤流程**(`components/ChartFlow.tsx`):睇邊個 → 出生日期 → 時辰 → 性別 → 免費出十二宮命盤 → 揀報告版本(付款未開通)。排盤喺瀏覽器跑,唔會傳送資料。
- **排盤**(`lib/chart.ts`):用 [iztro](https://github.com/SylarLong/iztro)(MIT)確定性排盤。AI 只負責寫解讀,唔准自己排盤。
- **排盤 API**(`app/api/chart`):`POST { date: "YYYY-MM-DD", hourIndex: 0–12, gender: "男" | "女" }`,畀之後寫報告嘅流程用。
- **測試**(`lib/chart.test.ts`):用已人手核對嘅示範盤(1993-06-19 申時 男)檢查命宮、身宮、十四主星同生年四化。

## 開發

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run lint
npm run build
```

## 未做

- 農曆輸入、真太陽時校正
- AI 寫報告(用 `/api/chart` 嘅結果做輸入)
- 付款、訂單、交付報告
- 私隱政策、條款、退款安排
- 已知陷阱:八字四柱唔好用 iztro 嘅月柱,要用 lunar-javascript
