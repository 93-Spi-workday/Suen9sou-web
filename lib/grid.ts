// 唔好喺呢度 import iztro:首頁會用到呢個檔,要保持細。

/** 時辰:iztro 用 0–12,0 係早子(00–01),12 係晚子(23–24)。 */
export const HOURS = [
  { label: "早子", range: "00–01", index: 0 },
  { label: "丑", range: "01–03", index: 1 },
  { label: "寅", range: "03–05", index: 2 },
  { label: "卯", range: "05–07", index: 3 },
  { label: "辰", range: "07–09", index: 4 },
  { label: "巳", range: "09–11", index: 5 },
  { label: "午", range: "11–13", index: 6 },
  { label: "未", range: "13–15", index: 7 },
  { label: "申", range: "15–17", index: 8 },
  { label: "酉", range: "17–19", index: 9 },
  { label: "戌", range: "19–21", index: 10 },
  { label: "亥", range: "21–23", index: 11 },
  { label: "晚子", range: "23–24", index: 12 },
] as const;

/** 4x4 命盤格:地支 → [行, 列] */
export const BRANCH_POS: Record<string, [number, number]> = {
  巳: [1, 1], 午: [1, 2], 未: [1, 3], 申: [1, 4],
  辰: [2, 1], 酉: [2, 4],
  卯: [3, 1], 戌: [3, 4],
  寅: [4, 1], 丑: [4, 2], 子: [4, 3], 亥: [4, 4],
};
