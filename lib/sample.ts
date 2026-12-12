// 示範盤:1993-06-19 申時 男,由 iztro 2.6.5 排出(lib/chart.test.ts 有核對)。
// 首頁用呢份靜態資料,唔使喺首頁載入 iztro。
import type { Chart } from "./chart";

const p = (name: string, stem: string, branch: string, major: [string, string?][], minor: string[], isBody = false) => ({
  name, stem, branch, isBody, minor,
  major: major.map(([n, m]) => (m ? { name: n, mutagen: m } : { name: n })),
});

export const SAMPLE: Chart = {
  solarDate: "1993-6-19",
  lunarDate: "一九九三年四月三十",
  fiveElements: "木三局",
  soul: "文曲",
  body: "天同",
  palaces: [
    p("僕役", "甲", "寅", [], ["文昌"]),
    p("遷移", "乙", "卯", [["廉貞"], ["破軍", "祿"]], ["天魁", "地空"]),
    p("疾厄", "丙", "辰", [], []),
    p("財帛", "丁", "巳", [["天府"]], ["天鉞"]),
    p("子女", "戊", "午", [["天同"], ["太陰", "科"]], ["鈴星"]),
    p("夫妻", "己", "未", [["武曲"], ["貪狼", "忌"]], ["左輔", "右弼", "地劫"]),
    p("兄弟", "庚", "申", [["太陽"], ["巨門", "權"]], []),
    p("命宮", "辛", "酉", [["天相"]], []),
    p("父母", "壬", "戌", [["天機"], ["天梁"]], []),
    p("福德", "癸", "亥", [["紫微"], ["七殺"]], ["天馬", "火星", "陀羅"]),
    p("田宅", "甲", "子", [], ["文曲", "祿存"]),
    p("官祿", "乙", "丑", [], ["擎羊"], true),
  ],
};
