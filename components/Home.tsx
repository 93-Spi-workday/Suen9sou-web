"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import MiniChart from "./MiniChart";
import Ph from "./Placeholder";

// 排盤程式(iztro)比較大,撳「排盤」先載入
const ChartFlow = dynamic(() => import("./ChartFlow"), { ssr: false });

const SAMPLE_URL = "https://claude.ai/artifact/7nwgPurbYgfTnaj6Fs796D";
const IG_URL = "https://www.instagram.com/suen9sou/";
const CATS = ["全部", "性格", "事業", "感情", "流年"] as const;

type Item = { id: string; cats: string[]; tag: string; title: string; sub: string; go: string; label: string; href?: string; soon?: boolean };
const ITEMS: Item[] = [
  { id: "free", cats: ["全部", "性格", "事業", "感情"], tag: "免費", title: "排你個命盤", sub: "十二宮同十四主星,一分鐘排好", go: "免費排盤", label: "十二宮" },
  { id: "sample", cats: [...CATS], tag: "報告樣本", title: "報告長咩樣", sub: "睇吓一份完整報告點樣逐宮解讀", go: "睇樣本", label: "命宮", href: SAMPLE_URL },
  { id: "year", cats: ["全部", "流年"], tag: "即將推出", title: "2027 流年", sub: "邊幾個月順、邊幾個月要慢啲", go: "即將推出", label: "丁未", soon: true },
  { id: "pair", cats: ["全部", "感情"], tag: "即將推出", title: "兩張盤夾唔夾", sub: "你同佢嘅命盤合盤", go: "即將推出", label: "合盤", soon: true },
];

const FAQ: [string, React.ReactNode][] = [
  ["排盤使唔使錢?", "唔使。排盤同睇十二宮主星都係免費,想要詳細解讀先需要攞報告。"],
  ["唔知自己幾點出世,得唔得?", <>時辰會影響成張盤,唔知時辰就排唔到準確嘅盤,可以先問吓屋企人。之後可能有「定時辰」服務 <Ph /></>],
  ["係 AI 排盤?會唔會排錯?", "唔係。排盤由專門嘅排盤程式按規則計,AI 只負責用廣東話解釋你張盤。"],
  ["我嘅出生資料會點處理?", <>免費排盤喺你部機度計,唔會傳送。買報告先會用到,保存幾耐、點樣刪除會寫喺私隱政策 <Ph /></>],
  ["可以退款嗎?", <>退款安排未定 <Ph /></>],
];

export default function Home() {
  const [cat, setCat] = useState<string>("全部");
  const [dot, setDot] = useState(0);
  const [edge, setEdge] = useState({ prev: false, next: true });
  const [flowOpen, setFlowOpen] = useState(false);
  const shelf = useRef<HTMLDivElement>(null);
  const list = ITEMS.filter((x) => x.cats.includes(cat));

  const pickCat = (c: string) => {
    setCat(c);
    setDot(0);
    shelf.current?.scrollTo({ left: 0 });

  };
  const step = () => {
    const el = shelf.current;
    const first = el?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + parseFloat(getComputedStyle(el!).columnGap || "12") : 1;
  };
  const onScroll = () => {
    const el = shelf.current;
    if (!el) return;
    setDot(Math.round(el.scrollLeft / step()));
    setEdge({ prev: el.scrollLeft > 4, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    onScroll();
    window.addEventListener("resize", onScroll);
    return () => window.removeEventListener("resize", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat]);
  const slide = (dir: 1 | -1) => shelf.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  return (
    <div className="app" id="top">
      <div className="notice">
        預覽版:<Ph /> 即係未定,排盤喺你部機度計,唔會傳送資料
      </div>
      <header className="top">
        <div className="bar">
          <a className="logo" href="#top">
            算九數<small>廣東話紫微斗數</small>
          </a>
          <a className="ig" href={IG_URL}>IG</a>
          <nav className="hlinks" aria-label="主選單">
            <a href="#sample">報告樣本</a>
            <a href="#how">點樣用</a>
            <a href="#faq">常見問題</a>
            <a href={IG_URL}>IG @suen9sou</a>
            <button type="button" className="hcta" onClick={() => setFlowOpen(true)}>免費排盤</button>
          </nav>
        </div>
        <div className="tabs" role="toolbar" aria-label="分類">
          {CATS.map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => pickCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </header>

      <div
        className="shelf"
        ref={shelf}
        onScroll={onScroll}
        aria-label="服務"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") slide(1);
          if (e.key === "ArrowLeft") slide(-1);
        }}
      >
        {list.map((x, i) => {
          const cls = `poster${x.soon ? " soon" : i % 2 ? " alt" : ""}`;
          const inner = (
            <>
              <span className="idx">{i + 1} / {list.length}</span>
              <MiniChart label={x.label} on={x.soon ? ["未"] : ["酉"]} />
              <span className="tag">{x.tag}</span>
              <h2>{x.title}</h2>
              <span style={{ color: "var(--lav)", fontSize: 15, marginBottom: 14 }}>{x.sub}</span>
              <span className="foot">
                <span />
                <span className="go">{x.go}{x.soon && <> <Ph /></>}</span>
              </span>
            </>
          );
          if (x.href) return <a key={x.id} className={cls} href={x.href} style={{ textDecoration: "none" }}>{inner}</a>;
          return (
            <button key={x.id} type="button" className={cls} aria-disabled={x.soon || undefined} onClick={() => !x.soon && setFlowOpen(true)}>
              {inner}
            </button>
          );
        })}
      </div>
      <div className="dots">
        <button type="button" className="arr" aria-label="上一張" disabled={!edge.prev} onClick={() => slide(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        {list.map((x, i) => <span key={x.id} aria-hidden="true" className={i === dot ? "on" : ""} />)}
        <button type="button" className="arr" aria-label="下一張" disabled={!edge.next} onClick={() => slide(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>

      <div className="duo">
      <section className="sec" id="sample">
        <span className="k">報告長咩樣</span>
        <h3>先睇樣本,再決定</h3>
        <a className="sample" href={SAMPLE_URL}>
          <span className="seal">樣本</span>
          <h4>命宮:天相獨坐</h4>
          <p>為人圓融、重承諾,識得照顧人同處理人際關係。比較被動,做決定前習慣睇人哋意見,要刻意練習自己拍板。</p>
          <p style={{ marginTop: 10, fontWeight: 700, color: "#4a1fb8" }}>睇完整樣本報告</p>
        </a>
      </section>

      <section className="sec" id="how">
        <span className="k">點樣用</span>
        <h3>排盤免費,兩分鐘填完</h3>
        <ol className="how">
          <li><b>答幾條問題</b><span>睇邊個、出生日期、時辰、性別。</span></li>
          <li><b>免費攞你張命盤</b><span>十二宮同十四主星即刻排好,唔使俾錢。</span></li>
          <li><b>想知點解讀,先攞報告</b><span>報告用廣東話逐宮解釋你張盤,到時先揀版本。</span></li>
          <li><b>收報告</b><span>喺網頁睇或者收電郵。交付方式同要等幾耐 <Ph /></span></li>
        </ol>
      </section>
      </div>

      <section className="sec faqsec" id="faq">
        <h3>常見問題</h3>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <p className="foot-note">
        © 2026 算九數 suen9sou。報告只供參考同娛樂,唔可以代替醫療、法律、財務等專業意見。私隱政策同條款 <Ph />
      </p>

      <nav className="nav" aria-label="分頁">
        <a href="#top" className="on">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 3 10v10h6v-6h6v6h6V10z" /></svg>首頁
        </a>
        <button type="button" className="cta" onClick={() => setFlowOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></svg>排命盤
        </button>
        <a href={SAMPLE_URL}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h7M9 16h7" /></svg>樣本
        </a>
        <a href={IG_URL}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>IG
        </a>
      </nav>

      {flowOpen && <ChartFlow onClose={() => setFlowOpen(false)} />}
    </div>
  );
}
