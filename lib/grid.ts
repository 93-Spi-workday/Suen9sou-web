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

/** 十二時辰,由子時開始 */
export const SHICHEN = "子丑寅卯辰巳午未申酉戌亥".split("");

const wrap = (min: number) => ((Math.round(min) % 1440) + 1440) % 1440;

/** 鐘數(由 00:00 起計嘅分鐘)→ iztro 嘅時辰 index(0 早子 … 12 晚子) */
export function clockToHourIndex(min: number): number {
  const m = wrap(min);
  if (m < 60) return 0;
  if (m >= 1380) return 12;
  return Math.floor((m - 60) / 120) + 1;
}

/** 鐘數 → 時辰(i 0=子 … 11=亥),連開始同完結鐘數 */
export function shichenOf(min: number) {
  const m = wrap(min);
  const i = Math.floor(((m + 60) % 1440) / 120);
  const start = (1380 + i * 120) % 1440;
  return { i, name: SHICHEN[i], start, end: (start + 120) % 1440 };
}

export const fmtClock = (min: number) => {
  const m = wrap(min);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/** 每個宮講人生邊方面(首頁同排盤結果用) */
export const PALACE_MEANING: Record<string, string> = {
  命宮: "你點睇自己", 兄弟: "兄弟姊妹同平輩", 夫妻: "你點揀人、點拍拖", 子女: "仔女同後輩",
  財帛: "搵錢同使錢", 疾厄: "身體", 遷移: "出外同人哋點睇你", 僕役: "朋友同同事",
  官祿: "工作", 田宅: "屋企同置業", 福德: "心情同享受", 父母: "父母同上司",
};
