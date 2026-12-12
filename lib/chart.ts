import { astro } from "iztro";

export { BRANCH_POS, HOURS } from "./grid";


export type Gender = "男" | "女";

export interface Star {
  name: string;
  brightness?: string;
  mutagen?: string;
}

export interface Palace {
  name: string;
  stem: string;
  branch: string;
  isBody: boolean;
  major: Star[];
  minor: string[];
}

export interface Chart {
  solarDate: string;
  lunarDate: string;
  fiveElements: string;
  soul: string;
  body: string;
  palaces: Palace[];
}

export interface ChartInput {
  /** 西曆日期 YYYY-MM-DD */
  date: string;
  hourIndex: number;
  gender: Gender;
}

export function validateInput(input: unknown): ChartInput {
  const i = input as Partial<ChartInput>;
  if (typeof i?.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(i.date)) throw new Error("日期格式要係 YYYY-MM-DD");
  const [y, m, d] = i.date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) throw new Error("冇呢一日");
  if (y < 1900 || y > 2100) throw new Error("年份要喺 1900 至 2100 之間");
  if (!Number.isInteger(i.hourIndex) || (i.hourIndex as number) < 0 || (i.hourIndex as number) > 12) throw new Error("時辰要係 0 至 12");
  if (i.gender !== "男" && i.gender !== "女") throw new Error("性別要係「男」或「女」");
  return { date: i.date, hourIndex: i.hourIndex as number, gender: i.gender };
}

/** 確定性排盤:星曜位置只可以由呢度計,AI 唔可以自己排。 */
export function computeChart(input: ChartInput): Chart {
  const { date, hourIndex, gender } = validateInput(input);
  const [y, m, d] = date.split("-").map(Number);
  const a = astro.bySolar(`${y}-${m}-${d}`, hourIndex, gender, true, "zh-TW");
  return {
    solarDate: date,
    lunarDate: a.lunarDate,
    fiveElements: a.fiveElementsClass,
    soul: a.soul,
    body: a.body,
    palaces: a.palaces.map((p) => ({
      name: p.name,
      stem: p.heavenlyStem,
      branch: p.earthlyBranch,
      isBody: p.isBodyPalace,
      major: p.majorStars.map((s) => ({ name: s.name, brightness: s.brightness || undefined, mutagen: s.mutagen || undefined })),
      minor: p.minorStars.map((s) => s.name),
    })),
  };
}
