"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { PALACE_MEANING } from "@/lib/grid";
import { SAMPLE } from "@/lib/sample";
import Glyph from "./Glyph";
import PalaceChart, { describePalace } from "./PalaceChart";
import Ph from "./Placeholder";
import ShichenRuler from "./ShichenRuler";

// 排盤程式(iztro)比較大，撳「免費排盤」先載入
const ChartFlow = dynamic(() => import("./ChartFlow"), { ssr: false });

const IG_URL = "https://www.instagram.com/suen9sou/";
const MING = SAMPLE.palaces.findIndex((p) => p.name === "命宮");

const STEPS = [
  ["邊個", "自己、屋企人定朋友"],
  ["出生日期", "西曆就得，唔使識農曆"],
  ["時辰", "打鐘數，自動對返時辰"],
  ["性別", "排大運方向會跟住變"],
] as const;

const FAQ: [string, React.ReactNode][] = [
  ["排盤使唔使錢？", "唔使。排盤同睇十二宮主星都係免費，排完想知張盤講乜，先至揀要唔要報告。"],
  ["唔知出生時辰點算？", "時辰要準，錯一個時辰成張盤都唔同。問吓屋企人，或者睇出世紙上面嘅出生時間。"],
  ["係 AI 排盤？會唔會排錯？", "唔係。排盤由專門嘅排盤程式按規則計，AI 只負責將排好嘅盤寫成解讀。"],
  ["我啲資料去咗邊？", <>免費排盤喺你部機度計，出生資料唔會傳送出去。買報告先會用到，保存幾耐、點樣刪除會寫喺私隱政策 <Ph /></>],
  ["可以退款嗎？", <>退款安排未定 <Ph /></>],
];

export default function Home() {
  const [focus, setFocus] = useState<0 | 1 | 2>(0);
  const [clock, setClock] = useState(950); // 15:50,示範盤嘅出世時間
  const [pal, setPal] = useState(MING);
  const [flow, setFlow] = useState<number | null>(null);
  const open = (withClock = false) => setFlow(withClock ? clock : -1);
  const sel = SAMPLE.palaces[pal];

  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <a className="brand" href="#top" aria-label="算九數 首頁">
            <span className="seal" aria-hidden="true"><span>九</span><span>算</span><span>數</span></span>
            <span><b>算九數</b><small>廣東話紫微斗數</small></span>
          </a>
          <nav aria-label="主選單">
            <ul>
              <li className="links"><a href="#shichen">時辰</a></li>
              <li className="links"><a href="#demo">示範盤</a></li>
              <li className="links"><a href="#sample">報告樣本</a></li>
              <li className="links"><a href="#faq">常見問題</a></li>
              <li><button className="btn sm" type="button" onClick={() => open()}>免費排盤</button></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <div className="wrap hero">
          <div className="glyph-wrap"><Glyph focus={focus} /></div>
          <div>
            <h1>你張命盤，<br />十二格寫晒。</h1>
            <ul className="strokes">
              <li onMouseEnter={() => setFocus(1)} onMouseLeave={() => setFocus(0)}>
                <span className="k"><b>一</b>第一筆</span>
                <p><strong>排盤，免費。</strong>填出生日期、時辰、性別，兩分鐘出一張十二宮命盤。</p>
              </li>
              <li onMouseEnter={() => setFocus(2)} onMouseLeave={() => setFocus(0)}>
                <span className="k"><b>二</b>第二筆</span>
                <p><strong>解讀，逐宮細說。</strong>想知張盤講乜，排完先揀要唔要報告。</p>
              </li>
            </ul>
            <div className="cta">
              <button className="btn" type="button" onClick={() => open()}>免費排盤</button>
              <a className="btn ghost" href="#sample">睇報告樣本</a>
            </div>
          </div>
        </div>

        <section className="blk tint" id="shichen" aria-labelledby="sc-h">
          <div className="wrap">
            <ShichenRuler
              value={clock}
              onChange={setClock}
              head={
                <div>
                  <h2 id="sc-h">排盤最易錯嘅，係時辰。</h2>
                  <p className="lede">紫微斗數將一日分做十二個時辰，每個兩粒鐘。錯一格，成張盤都唔同。拖吓條尺，或者直接打鐘數，睇吓你出世嗰陣係邊個時辰。</p>
                </div>
              }
            />
            <div className="sc-foot">
              <span>唔知準時辰？問屋企人，或者睇出世紙。</span>
              <button className="btn ghost sm" type="button" onClick={() => open(true)}>用呢個時辰排盤</button>
            </div>
          </div>
        </section>

        <section className="blk" id="demo" aria-labelledby="demo-h">
          <div className="wrap chart-grid">
            <div>
              <h2 id="demo-h">排出嚟係咁樣。</h2>
              <p className="lede">呢張係真盤：一九九三年六月十九日申時出世嘅男仔。十二格叫十二宮，每格講人生一個範疇。撳任何一格睇吓入面有乜星。</p>
              <p className="cell-cap" aria-live="polite"><b>{sel.name}</b>（{sel.stem}{sel.branch}），{describePalace(sel, PALACE_MEANING[sel.name]).text}</p>
            </div>
            <PalaceChart
              palaces={SAMPLE.palaces}
              selected={pal}
              onSelect={setPal}
              label="示範命盤"
              center={<><b>示範盤</b>一九九三年六月十九日<br />申時 男<br />農曆{SAMPLE.lunarDate}<br />{SAMPLE.fiveElements} 身宮在官祿</>}
            />
          </div>
        </section>

        <section className="blk tint" id="sample" aria-labelledby="sample-h">
          <div className="wrap report">
            <h2 className="vt" id="sample-h">命宮：天相獨坐</h2>
            <div className="body">
              <p className="meta">報告樣本，取自上面張示範盤。</p>
              <p className="q">「為人圓融，重視承諾，善於照顧他人及處理人際關係。性格較為被動，作決定前習慣徵詢多方意見。」</p>
              <p className="meta">完整報告逐宮解讀，用書面語寫。排完盤先睇價錢，唔買都可以留住張盤。</p>
              <button className="btn" type="button" onClick={() => open()}>免費排盤</button>
            </div>
          </div>
        </section>

        <section className="blk" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <h2 id="how-h">兩分鐘，填四樣嘢。</h2>
            <ol className="steps">
              {STEPS.map(([w, d], i) => (
                <li key={w}><span className="n">{"一二三四"[i]}</span><span className="w">{w}</span><span className="d">{d}</span></li>
              ))}
              <li className="end"><span className="n">出盤</span><span className="w">十二宮</span><span className="d">即刻睇到</span></li>
            </ol>
          </div>
        </section>

        <section className="blk" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <h2 id="faq-h">常見問題</h2>
            <div className="faq">
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap row">
          <div>
            <a className="ig" href={IG_URL} target="_blank" rel="noopener">IG @suen9sou</a>
            <p>每集二十秒，用打工仔日常講一對主星。</p>
          </div>
          <p>排盤由程式計算，報告係 AI 寫嘅解讀，當娛樂同自我反思參考。</p>
        </div>
      </footer>

      {flow !== null && <ChartFlow initialClock={flow >= 0 ? flow : undefined} onClose={() => setFlow(null)} />}
    </>
  );
}
