import { lunar2solar, solar2lunar } from "lunar-lite";

export type Calendar = "solar" | "lunar";
export const LUNAR_MONTHS = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
export const LUNAR_DAYS = Array.from({ length: 30 }, (_, i) => {
  const d = i + 1;
  if (d <= 10) return "初" + "一二三四五六七八九十"[d - 1];
  if (d < 20) return "十" + "一二三四五六七八九"[d - 11];
  if (d === 20) return "二十";
  if (d < 30) return "廿" + "一二三四五六七八九"[d - 21];
  return "三十";
});

const pad = (n: number) => String(n).padStart(2, "0");
const daysIn = (y: number, m: number) => new Date(y, m, 0).getDate();

/**
 * 出生日期(西曆或農曆)→ 西曆 YYYY-MM-DD。
 * 唔齊、唔存在(例如農曆冇嗰個閏月或者小月三十)或者未來日子就回傳 ""。
 */
export function toSolarDate(cal: Calendar, y: string, m: string, d: string, leap = false, now = new Date()): string {
  const yy = Number(y), mm = Number(m), dd = Number(d);
  if (!/^\d{4}$/.test(y) || yy < 1900 || yy > now.getFullYear() || !mm || !dd) return "";
  let iso: string;
  if (cal === "solar") {
    if (dd > daysIn(yy, mm)) return "";
    iso = `${yy}-${pad(mm)}-${pad(dd)}`;
  } else {
    try {
      const s = lunar2solar(`${yy}-${mm}-${dd}`, leap);
      const back = solar2lunar(`${s.solarYear}-${s.solarMonth}-${s.solarDay}`);
      if (back.lunarYear !== yy || back.lunarMonth !== mm || back.lunarDay !== dd || back.isLeap !== leap) return "";
      iso = `${s.solarYear}-${pad(s.solarMonth)}-${pad(s.solarDay)}`;
    } catch {
      return "";
    }
  }
  return new Date(iso) > now ? "" : iso;
}
