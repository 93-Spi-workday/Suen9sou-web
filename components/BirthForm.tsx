"use client";

import { useState } from "react";
import type { Gender } from "@/lib/chart";
import { LUNAR_DAYS, LUNAR_MONTHS, toSolarDate, type Calendar } from "@/lib/birth";
import { PLACES } from "@/lib/solar";

export const WHO = ["我自己", "屋企人", "另一半", "朋友"] as const;
export const OTHER_PLACE = "其他地方(唔校正)";

export type BirthInput = {
  who: string;
  date: string; // 西曆 YYYY-MM-DD
  dateLabel: string; // 用戶填嘅寫法,例如「農曆 1993 年四月三十」
  placeName: string;
  gender: Gender;
};

export default function BirthForm({ onNext }: { onNext: (b: BirthInput) => void }) {
  const [who, setWho] = useState<string>(WHO[0]);
  const [cal, setCal] = useState<Calendar>("solar");
  const [yy, setYy] = useState("");
  const [mo, setMo] = useState("");
  const [dd, setDd] = useState("");
  const [leap, setLeap] = useState(false);
  const [placeName, setPlaceName] = useState(PLACES[0].name);
  const [gender, setGender] = useState<Gender | null>(null);
  const [tried, setTried] = useState(false);

  const date = toSolarDate(cal, yy, mo, dd, cal === "lunar" && leap);
  const filled = yy.length === 4 && mo && dd;
  const lunar = cal === "lunar";
  const label = lunar
    ? `農曆 ${yy} 年${leap ? "閏" : ""}${LUNAR_MONTHS[Number(mo) - 1] ?? ""}${LUNAR_DAYS[Number(dd) - 1] ?? ""}`
    : `${yy} 年 ${mo} 月 ${dd} 日`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (date && gender) onNext({ who, date, dateLabel: label, placeName, gender });
  };

  return (
    <form className="birth" onSubmit={submit} noValidate>
      <fieldset className="row">
        <legend>幫邊個排</legend>
        <div className="chips">
          {WHO.map((w) => (
            <button key={w} type="button" className="chip" aria-pressed={who === w} onClick={() => setWho(w)}>{w}</button>
          ))}
        </div>
      </fieldset>

      <fieldset className="row">
        <legend>出生日期</legend>
        <div className="tog" role="group" aria-label="曆法">
          <button type="button" aria-pressed={!lunar} onClick={() => { setCal("solar"); setMo(""); setDd(""); }}>西曆</button>
          <button type="button" aria-pressed={lunar} onClick={() => { setCal("lunar"); setMo(""); setDd(""); }}>農曆</button>
        </div>
        <div className="ymd">
          <label>年<input inputMode="numeric" pattern="[0-9]*" maxLength={4} placeholder="1995" value={yy} onChange={(e) => setYy(e.target.value.replace(/\D/g, ""))} /></label>
          <label>月
            <select value={mo} onChange={(e) => setMo(e.target.value)}>
              <option value="">－</option>
              {(lunar ? LUNAR_MONTHS : Array.from({ length: 12 }, (_, i) => String(i + 1))).map((t, i) => <option key={i} value={i + 1}>{t}</option>)}
            </select>
          </label>
          <label>日
            <select value={dd} onChange={(e) => setDd(e.target.value)}>
              <option value="">－</option>
              {(lunar ? LUNAR_DAYS : Array.from({ length: 31 }, (_, i) => String(i + 1))).map((t, i) => <option key={i} value={i + 1}>{t}</option>)}
            </select>
          </label>
        </div>
        {lunar && (
          <label className="check"><input type="checkbox" checked={leap} onChange={(e) => setLeap(e.target.checked)} />係閏月</label>
        )}
        {filled && !date && <p className="warn">{lunar ? "嗰年冇呢一日（可能唔係閏月，或者嗰個月得廿九日），請再檢查。" : "冇呢一日，或者係未來嘅日子，請再檢查。"}</p>}
        {tried && !filled && <p className="warn">請填齊年、月、日。</p>}
        {lunar && date && <p className="hint">即係西曆 {date}</p>}
      </fieldset>

      <label className="row field place">出生地點
        <select value={placeName} onChange={(e) => setPlaceName(e.target.value)}>
          {PLACES.map((p) => <option key={p.name}>{p.name}</option>)}
          <option>{OTHER_PLACE}</option>
        </select>
        <span className="hint">用嚟計真太陽時：紫微斗數睇嘅係出生地個太陽，唔係鐘錶時間。</span>
      </label>

      <fieldset className="row">
        <legend>性別</legend>
        <div className="tog two">
          {(["男", "女"] as const).map((g) => (
            <button key={g} type="button" aria-pressed={gender === g} onClick={() => setGender(g)}>{g}</button>
          ))}
        </div>
        {tried && !gender && <p className="warn">請揀性別，排大運方向要用到。</p>}
      </fieldset>

      <div className="act"><button className="btn" type="submit">下一步：揀時辰</button></div>
    </form>
  );
}
