// 真太陽時校正:紫微斗數用出生地嘅太陽時定時辰,唔係鐘錶時間。
// 校正 = 經度差(每度 4 分鐘)+ 均時差(地球軌道造成,全年 ±16 分鐘內)。
// 夏令時間未處理(香港 1979 年之後冇用)。

export interface Place {
  name: string;
  /** 東經為正 */
  lon: number;
  /** 標準時區,UTC+幾 */
  tz: number;
}

export const PLACES: Place[] = [
  { name: "香港", lon: 114.17, tz: 8 },
  { name: "九龍", lon: 114.18, tz: 8 },
  { name: "新界", lon: 114.11, tz: 8 },
  { name: "澳門", lon: 113.54, tz: 8 },
  { name: "廣州", lon: 113.26, tz: 8 },
  { name: "深圳", lon: 114.06, tz: 8 },
  { name: "台北", lon: 121.56, tz: 8 },
  { name: "上海", lon: 121.47, tz: 8 },
  { name: "北京", lon: 116.40, tz: 8 },
  { name: "新加坡", lon: 103.82, tz: 8 },
  { name: "吉隆坡", lon: 101.69, tz: 8 },
  { name: "東京", lon: 139.69, tz: 9 },
  { name: "倫敦", lon: -0.13, tz: 0 },
  { name: "多倫多", lon: -79.38, tz: -5 },
  { name: "溫哥華", lon: -123.12, tz: -8 },
  { name: "三藩市", lon: -122.42, tz: -8 },
  { name: "紐約", lon: -74.01, tz: -5 },
  { name: "悉尼", lon: 151.21, tz: 10 },
  { name: "墨爾本", lon: 144.96, tz: 10 },
];

const dayOfYear = (y: number, m: number, d: number) => (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000;

/** 均時差(分鐘),近似公式,誤差約 1 分鐘 */
export function equationOfTime(y: number, m: number, d: number): number {
  const b = (2 * Math.PI * (dayOfYear(y, m, d) - 81)) / 364;
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}

/**
 * 鐘錶時間 → 真太陽時。跨過午夜會連日期一齊改。
 * @returns date YYYY-MM-DD、minutes 由 00:00 起計、offset 校正咗幾多分鐘
 */
export function toTrueSolar(date: string, clockMin: number, place: Place) {
  const [y, m, d] = date.split("-").map(Number);
  const offset = Math.round((place.lon - place.tz * 15) * 4 + equationOfTime(y, m, d));
  const t = new Date(Date.UTC(y, m - 1, d) + (clockMin + offset) * 60000);
  const iso = t.toISOString();
  return { date: iso.slice(0, 10), minutes: t.getUTCHours() * 60 + t.getUTCMinutes(), offset };
}
