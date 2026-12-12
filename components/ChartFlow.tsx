"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { computeChart, type Chart } from "@/lib/chart";
import { PALACE_MEANING, SHICHEN, clockToHourIndex, fmtClock, shichenOf } from "@/lib/grid";
import { PLACES, toTrueSolar } from "@/lib/solar";
import PalaceChart, { describePalace } from "./PalaceChart";
import Ph from "./Placeholder";
import ShichenRuler from "./ShichenRuler";
import BirthForm, { type BirthInput } from "./BirthForm";

const PLANS = [
  { id: "basic", name: "基本版", desc: "命宮、身宮、四化，約 1,000 字", price: 18 },
  { id: "full", name: "完整版", desc: "十二宮、十年大運、下年流年，約 5,000 字", price: 38 },
] as const;
export default function ChartFlow({ onClose, initialClock }: { onClose: () => void; initialClock?: number }) {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState<BirthInput | null>(null);
  const { who = "我自己", date = "", dateLabel = "", placeName = "", gender = "男" } = input ?? {};
  const place = PLACES.find((p) => p.name === placeName);
  const [clock, setClock] = useState(initialClock ?? 720);
  const solar = place && date ? toTrueSolar(date, clock, place) : null;
  const [unknown, setUnknown] = useState(false);
  const [pal, setPal] = useState<number | null>(null);
  const [plan, setPlan] = useState<"basic" | "full">("full");
  const closeRef = useRef<HTMLButtonElement>(null);
  const you = who === "我自己" ? "你" : "佢";
  /** 解盤文字用書面語 */
  const youW = who === "我自己" ? "你" : "對方";

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const result = useMemo((): { chart?: Chart; error?: string } => {
    if (step < 2 || !date) return {};
    try {
      return { chart: computeChart({ date: solar?.date ?? date, hourIndex: clockToHourIndex(solar?.minutes ?? clock), gender }) };
    } catch (e) {
      return { error: e instanceof Error ? e.message : "排唔到盤" };
    }
  }, [step, date, clock, gender, solar?.date, solar?.minutes]);

  const chart = result.chart;
  const mingIdx = chart ? chart.palaces.findIndex((p) => p.name === "命宮") : 0;
  const sel = chart?.palaces[pal ?? mingIdx];
  const ming = chart?.palaces[mingIdx];
  const where = step === 0 ? "第一步，共兩步" : step === 1 ? "第二步，共兩步" : step === 2 ? "排好咗" : "解讀報告";

  return (
    <div className="flow" role="dialog" aria-modal="true" aria-labelledby="flow-h">
      <div className="fhead wrap">
        <button type="button" className="txtbtn" style={{ visibility: step ? "visible" : "hidden" }} onClick={() => setStep((s) => Math.max(0, s - 1))}>返回</button>
        <span className="where">{where}</span>
        <button type="button" className="txtbtn" ref={closeRef} onClick={onClose}>閂埋</button>
      </div>

      <div className={step === 2 ? "q wide" : "q"}>
        <div hidden={step !== 0}>
          <h2 id={step === 0 ? "flow-h" : undefined}>出生資料</h2>
          <p className="sub">用身份證或者出世紙上面嘅日期，西曆農曆都得。</p>
          <BirthForm onNext={(b) => { setInput(b); setStep(1); }} />
        </div>

        {step === 1 && (
          <>
            <h2 id="flow-h">{you}幾點出世？</h2>
            <p className="sub">{dateLabel}，{placeName}出世，{gender}。拖條尺或者打鐘數，自動對返時辰。</p>
            <ShichenRuler value={clock} onChange={(m) => { setClock(m); setUnknown(false); }} compact />
            {solar && (
              <p className="solar">
                喺{placeName}出世，真太陽時係 <b>{fmtClock(solar.minutes)}</b>（{solar.offset >= 0 ? "快" : "慢"} {Math.abs(solar.offset)} 分鐘），
                排盤用<b>{shichenOf(solar.minutes).name}時</b>{SHICHEN[shichenOf(clock).i] !== shichenOf(solar.minutes).name && "，同鐘錶時間唔同個時辰"}
                {solar.date !== date && `，日期要計返 ${solar.date}`}。
              </p>
            )}
            {unknown && <p className="warn">時辰會影響成張盤，唔知時辰排唔到準確嘅命盤。問吓屋企人，或者揀最接近嘅鐘數。</p>}
            <div className="act">
              <button className="btn ghost" type="button" onClick={() => setUnknown(true)}>唔知幾點</button>
              <button className="btn" type="button" onClick={() => { setPal(null); setStep(2); }}>立即排盤</button>
            </div>
          </>
        )}

        {step === 2 && !chart && (
          <>
            <h2 id="flow-h">排唔到盤</h2>
            <p className="warn">{result.error ?? "資料唔齊"}。請返回檢查。</p>
          </>
        )}

        {step === 2 && chart && sel && ming && (
          <div className="result">
            <div className="r-head">
              <h2 id="flow-h">{ming.major.length ? `${youW}的命宮主星為${ming.major.map((s) => s.name).join("、")}。` : `${youW}的命宮為空宮。`}</h2>
              <p className="sub">農曆{chart.lunarDate}，{chart.fiveElements}，命主{chart.soul}，身主{chart.body}。撳任何一格睇有乜星。</p>
            </div>
            <PalaceChart
              palaces={chart.palaces}
              selected={pal ?? mingIdx}
              onSelect={setPal}
              label={`${you}嘅命盤`}
              center={<><b>{you}嘅命盤</b>{date}<br />{ming.name}在{ming.branch}<br />{chart.fiveElements}</>}
            />
            <div className="r-body">
              <p className="cell-cap" aria-live="polite"><b>{sel.name}</b>（{sel.stem}{sel.branch}），{describePalace(sel, PALACE_MEANING[sel.name]).text}</p>
              <div className="tease">
                <b>{sel.name}點解讀？</b>
                <p>報告逐顆星曜解讀，說明這些星曜對{youW}的性格、事業及感情有何影響。</p>
                <p className="fade" aria-hidden="true">此宮的星曜組合，反映在這方面的天賦與需要留意之處。</p>
              </div>
              <button className="btn" type="button" onClick={() => setStep(3)}>攞完整解讀報告</button>
              <p className="small">排盤由 iztro 程式計算{solar ? `，已按${placeName}做真太陽時校正` : "，未做真太陽時校正"}。夏令時間未處理 <Ph /></p>
            </div>
          </div>
        )}

        {step === 3 && (
          <>
            <h2 id="flow-h">想知張盤講乜？</h2>
            <p className="sub">兩個版本都用{you}啱啱排好嗰張盤，分別係解讀講得幾深。</p>
            <div className="plans">
              {PLANS.map((p) => (
                <button key={p.id} type="button" className="plan" aria-pressed={plan === p.id} onClick={() => setPlan(p.id)}>
                  <span><b>{p.name}</b><span>{p.desc}</span></span>
                  <span className="pr">HK${p.price}</span>
                </button>
              ))}
            </div>
            <div className="act"><button className="btn" type="button" disabled>付款（未開通）</button></div>
            <p className="small">付款同交付方式未定 <Ph /></p>
          </>
        )}
      </div>
    </div>
  );
}
