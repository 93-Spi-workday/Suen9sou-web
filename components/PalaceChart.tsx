import type { Palace } from "@/lib/chart";
import { BRANCH_POS } from "@/lib/grid";

/** 4x4 命盤：墨線方格，主星直排，撳一格揀佢。中間 2x2 放基本資料。 */
export default function PalaceChart({
  palaces, selected, onSelect, center, label,
}: { palaces: Palace[]; selected: number; onSelect: (i: number) => void; center: React.ReactNode; label: string }) {
  return (
    <div className="pan" role="group" aria-label={label}>
      {palaces.map((p, i) => {
        const [r, c] = BRANCH_POS[p.branch];
        return (
          <button
            key={p.branch}
            type="button"
            className={`cell${p.major.length ? "" : " empty"}`}
            aria-pressed={i === selected}
            aria-label={`${p.name},${p.major.length ? p.major.map((s) => s.name + (s.mutagen ? `化${s.mutagen}` : "")).join("、") : "空宮"}`}
            style={{ gridRow: r, gridColumn: c }}
            onClick={() => onSelect(i)}
          >
            <span className="maj">
              {p.major.length ? p.major.map((s) => <span key={s.name}>{s.name}{s.mutagen && <em>{s.mutagen}</em>}</span>) : <span>空宮</span>}
            </span>
            <span className="mn">{p.minor.slice(0, 4).map((m) => <span key={m}>{m}</span>)}</span>
            <span className="gz">{p.stem}{p.branch}</span>
            <span className="pn">{p.name}{p.isBody && <small>身</small>}</span>
          </button>
        );
      })}
      <div className="ctr">{center}</div>
    </div>
  );
}

export function describePalace(p: Palace, meaning: string) {
  const stars = p.major.length ? p.major.map((s) => s.name + (s.mutagen ? `（化${s.mutagen}）` : "")).join("、") : "無主星，屬空宮，須借對宮星曜參看";
  return { stars, text: `主管${meaning}。主星：${stars}。${p.isBody ? "身宮亦在此宮。" : ""}` };
}
