"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BRANCH_POS, HOURS, computeChart, type Chart, type Gender, type Star } from "@/lib/chart";
import MiniChart from "./MiniChart";
import Ph from "./Placeholder";

const WHO = ["我自己", "屋企人", "另一半", "朋友"] as const;
const PLANS = [
  { id: "basic", name: "基本版", desc: "命宮、身宮、四化,約 1,000 字", price: 18 },
  { id: "full", name: "完整版", desc: "十二宮、十年大運、下年流年,約 5,000 字", price: 38 },
] as const;
/** 流程動畫入面命盤逐格亮起嘅次序(由命宮位置開始) */
const LIGHT_ORDER = ["酉", "申", "未", "午", "巳", "辰", "卯", "寅", "丑", "子", "亥", "戌"];
const LAST = 5;

const todayLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function StarName({ s }: { s: Star }) {
  return (
    <>
      {s.name}
      {s.mutagen && <i>{s.mutagen}</i>}
    </>
  );
}

export default function ChartFlow({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [who, setWho] = useState("");
  const [cal, setCal] = useState<"西曆" | "農曆">("西曆");
  const [date, setDate] = useState("");
  const [hour, setHour] = useState<number | "unknown" | null>(null);
  const [gender, setGender] = useState<Gender | null>(null);
  const [pal, setPal] = useState<number | null>(null);
  const [plan, setPlan] = useState<"basic" | "full">("full");
  const closeRef = useRef<HTMLButtonElement>(null);
  const you = who === "我自己" ? "你" : "佢";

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
    if (step < 4 || !date || typeof hour !== "number" || !gender) return {};
    try {
      return { chart: computeChart({ date, hourIndex: hour, gender }) };
    } catch (e) {
      return { error: e instanceof Error ? e.message : "排唔到盤" };
    }
  }, [step, date, hour, gender]);

  const lit = Math.min(step * 3, 12);
  const chart = result.chart;
  const mingIdx = chart ? chart.palaces.findIndex((p) => p.name === "命宮") : 0;
  const sel = chart ? chart.palaces[pal ?? mingIdx] : undefined;
  const ming = chart?.palaces[mingIdx];

  return (
    <div className="flow" role="dialog" aria-modal="true" aria-label="排命盤">
      <div className="fbox">
        <div className="fhead">
          <button type="button" style={{ visibility: step ? "visible" : "hidden" }} onClick={() => setStep((s) => Math.max(0, s - 1))}>返回</button>
          <div className="prog"><i style={{ width: `${((step + 1) / (LAST + 1)) * 100}%` }} /></div>
          <button type="button" ref={closeRef} onClick={onClose}>關閉</button>
        </div>
        <p className="fnote">你填嘅資料只喺呢部機度排盤,唔會傳送出去</p>

        {step < 4 && (
          <div className="fart" aria-hidden="true">
            <MiniChart on={LIGHT_ORDER.slice(0, lit)} label={<>排緊盤<br />{lit} / 12</>} />
          </div>
        )}

        <div className={step >= 4 ? "q wide" : "q"}>
          {step === 0 && (
            <>
              <h2>今次睇邊個嘅命盤?</h2>
              <p className="sub">報告會用返「你」定「佢」嚟寫。</p>
              <div className="opts">
                {WHO.map((w) => (
                  <button key={w} type="button" aria-pressed={who === w} onClick={() => { setWho(w); setStep(1); }}>{w}</button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2>{you}幾時出世?</h2>
              <p className="sub">用身份證或出世紙上面嘅西曆日期。</p>
              <div className="seg">
                {(["西曆", "農曆"] as const).map((c) => (
                  <button key={c} type="button" aria-pressed={cal === c} onClick={() => setCal(c)}>{c}</button>
                ))}
              </div>
              {cal === "農曆" && <p className="sub">農曆輸入未做,請暫時用西曆 <Ph /></p>}
              <input type="date" value={date} min="1900-01-01" max={todayLocal()} aria-label="出生日期" onChange={(e) => setDate(e.target.value)} />
              <button className="next" disabled={!date} onClick={() => setStep(2)}>下一步</button>
            </>
          )}

          {step === 2 && (
            <>
              <h2>幾點出世?</h2>
              <p className="sub">揀出世時間所屬嘅時辰。夜晚 11 點後出世揀「晚子」,凌晨 12 點後揀「早子」。</p>
              <div className="opts hours">
                {HOURS.map((h) => (
                  <button key={h.index} type="button" aria-pressed={hour === h.index} onClick={() => { setHour(h.index); setStep(3); }}>
                    {h.label}{h.label.length > 1 ? "" : "時"}<small>{h.range}</small>
                  </button>
                ))}
              </div>
              <div className="opts" style={{ marginTop: 10, gridTemplateColumns: "1fr" }}>
                <button type="button" aria-pressed={hour === "unknown"} onClick={() => setHour("unknown")}>唔知道幾點</button>
              </div>
              {hour === "unknown" && <div className="warn">時辰會影響成張盤,唔知時辰排唔到準確嘅命盤。可以問吓屋企人,或者揀最接近嘅時辰。</div>}
            </>
          )}

          {step === 3 && (
            <>
              <h2>性別</h2>
              <p className="sub">紫微斗數排大運嘅方向要用到。</p>
              <div className="opts">
                {(["男", "女"] as const).map((g) => (
                  <button key={g} type="button" aria-pressed={gender === g} onClick={() => { setGender(g); setPal(null); setStep(4); }}>{g}</button>
                ))}
              </div>
            </>
          )}

          {step === 4 && !chart && (
            <>
              <h2>排唔到盤</h2>
              <div className="warn">{result.error ?? "資料唔齊"}。請返回檢查。</div>
            </>
          )}

          {step === 4 && chart && sel && ming && (
            <>
              <h2>{you}嘅命宮坐{ming.major.length ? ming.major.map((s) => s.name).join("") : "空宮"}</h2>
              <p className="sub">農曆{chart.lunarDate},{chart.fiveElements},命主{chart.soul},身主{chart.body}。撳任何一宮睇有咩星。</p>
              <div className="pchart">
                {chart.palaces.map((p, i) => {
                  const [r, c] = BRANCH_POS[p.branch];
                  return (
                    <button key={p.branch} type="button" aria-pressed={p === sel} style={{ gridRow: r, gridColumn: c }} onClick={() => setPal(i)}>
                      <b>
                        {p.major.length ? p.major.map((s, j) => <span key={s.name}>{j > 0 && <br />}<StarName s={s} /></span>) : <span style={{ opacity: 0.6 }}>空宮</span>}
                      </b>
                      <span>{p.name}{p.isBody && " 身"}</span>
                    </button>
                  );
                })}
                <div className="c">
                  <b style={{ fontSize: 18, color: "#fff" }}>
                    {sel.name}<span style={{ fontSize: 13, color: "var(--lav)" }}> {sel.stem}{sel.branch}</span>
                  </b>
                  <span>{sel.major.length ? sel.major.map((s) => s.name).join("、") : "空宮,借對宮"}</span>
                  <span>{sel.minor.join("、")}</span>
                </div>
              </div>
              <p className="fnote" style={{ margin: "-4px 0 12px" }}>排盤由 iztro 程式計算,未做真太陽時校正 <Ph /></p>
              <div className="tease">
                <b>{sel.name}點解讀?</b>
                <span>報告會用廣東話逐粒星講,例如佢對你性格、事業、感情有咩影響。</span>
                <span className="fade">呢一宮嘅星曜組合代表你喺呢方面嘅天賦同要留意嘅地方</span>
              </div>
              <button className="next" onClick={() => setStep(5)}>攞完整解讀報告</button>
            </>
          )}

          {step === 5 && (
            <>
              <h2>想知張盤講乜?</h2>
              <p className="sub">兩個版本都用{you}啱啱排好嗰張盤,分別係解讀講得幾深。</p>
              <div className="plans">
                {PLANS.map((p) => (
                  <button key={p.id} type="button" className="plan" aria-pressed={plan === p.id} onClick={() => setPlan(p.id)}>
                    <span><b>{p.name}</b><span>{p.desc}</span></span>
                    <span className="pr">HK${p.price}</span>
                  </button>
                ))}
              </div>
              <button className="next" disabled>付款(未開通)</button>
              <p className="fnote" style={{ marginTop: 8 }}>價錢暫定;付款同交付方式未定 <Ph /></p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
