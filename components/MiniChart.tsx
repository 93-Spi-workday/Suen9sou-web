import { BRANCH_POS } from "@/lib/grid";

/** 海報同流程用嘅迷你命盤圖。on:亮起嘅地支 */
export default function MiniChart({ label, on = [], me }: { label: React.ReactNode; on?: string[]; me?: string }) {
  return (
    <div className="mini" aria-hidden="true">
      {Object.entries(BRANCH_POS).map(([b, [r, c]]) => (
        <i key={b} className={b === me ? "me" : on.includes(b) ? "on" : ""} style={{ gridRow: r, gridColumn: c }} />
      ))}
      <b>{label}</b>
    </div>
  );
}
