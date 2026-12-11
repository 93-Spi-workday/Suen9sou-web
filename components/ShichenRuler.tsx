"use client";

import { useRef } from "react";
import { SHICHEN, fmtClock, shichenOf } from "@/lib/grid";

/**
 * 時辰尺：一條由 23:00 開始嘅 24 小時尺，十二個時辰各佔一段。
 * value 係由 00:00 起計嘅分鐘。拖、撳、鍵盤同打鐘數都得。
 */
export default function ShichenRuler({ value, onChange, compact = false, head }: { value: number; onChange: (min: number) => void; compact?: boolean; head?: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const off = (value - 1380 + 1440) % 1440; // 距離 23:00 嘅分鐘
  const sc = shichenOf(value);
  const clock = fmtClock(value);
  const note =
    sc.i !== 0 ? "" : value >= 1380 ? "23:00 至午夜叫晚子時，日期照寫當日。" : "午夜至 01:00 叫早子時，日期已經係新嗰日。";

  const setOff = (o: number) => onChange((1380 + Math.round(o)) % 1440);
  const fromX = (x: number) => {
    const r = track.current!.getBoundingClientRect();
    const p = Math.min(Math.max((x - r.left) / r.width, 0), 0.99999);
    setOff((Math.round((p * 1440) / 5) * 5) % 1440);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10, PageUp: 120, PageDown: -120 };
    if (e.key in step) setOff((off + (e.shiftKey ? step[e.key] * 6 : step[e.key]) + 1440) % 1440);
    else if (e.key === "Home") setOff(0);
    else if (e.key === "End") setOff(1435);
    else return;
    e.preventDefault();
  };

  return (
    <div className={compact ? "ruler-box compact" : "ruler-box"}>
      <div className="sc-top">
        {head}
        <div className="readout" aria-live="polite">
          <span className="big">{sc.name}</span>
          <span className="txt">
            <span className="t">{clock}</span>
            <span>出世，係{sc.name}時（{fmtClock(sc.start)}–{fmtClock(sc.end)}）</span>
            <span className="note">{note}</span>
          </span>
        </div>
      </div>
      <div className="ruler">
        <div
          ref={track}
          className="ruler-track"
          tabIndex={0}
          role="slider"
          aria-label="出世時間"
          aria-valuemin={0}
          aria-valuemax={1439}
          aria-valuenow={value}
          aria-valuetext={`${clock},${sc.name}時`}
          onPointerDown={(e) => {
            drag.current = true;
            track.current!.setPointerCapture(e.pointerId);
            fromX(e.clientX);
            track.current!.focus({ preventScroll: true });
            e.preventDefault();
          }}
          onPointerMove={(e) => drag.current && fromX(e.clientX)}
          onPointerUp={() => (drag.current = false)}
          onPointerCancel={() => (drag.current = false)}
          onKeyDown={onKey}
        >
          <div className="segs">
            {SHICHEN.map((n, i) => (
              <div key={n} className={i === sc.i ? "seg on" : "seg"}>{n}</div>
            ))}
          </div>
          <div className="ticks">
            <div className="base" />
            {Array.from({ length: 25 }, (_, h) => (
              <i key={h} className={h % 2 === 0 ? "h" : undefined} style={{ left: `${(h / 24) * 100}%` }} />
            ))}
          </div>
          <div className="handle" style={{ left: `${(off / 1440) * 100}%` }} />
        </div>
        <div className="hours" aria-hidden="true">
          {Array.from({ length: 13 }, (_, k) => (
            <span key={k} style={{ left: `${(k / 12) * 100}%` }}>{fmtClock(((23 + k * 2) % 24) * 60)}</span>
          ))}
        </div>
      </div>
      <label className="tin">
        或者直接打鐘數
        <input
          type="time"
          step={300}
          value={clock}
          onChange={(e) => {
            const [h, m] = e.target.value.split(":");
            if (h) onChange(+h * 60 + +m);
          }}
        />
      </label>
    </div>
  );
}
