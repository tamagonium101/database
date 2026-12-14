import type { CareerEntry } from "@/lib/api";

/** 左→右の数直線。連続する同一チームは1ノードにまとめる。 */
export default function CareerTimeline({ career }: { career: CareerEntry[] }) {
  const spells: { entry: CareerEntry; from: string; to: string }[] = [];
  for (const e of career) {
    const label = e.season_label ?? String(e.season_year);
    const last = spells.at(-1);
    if (last && last.entry.team_id === e.team_id) last.to = label;
    else spells.push({ entry: e, from: label, to: label });
  }

  if (spells.length === 0) return <p>所属データがありません。</p>;

  return (
    <div className="timeline">
      <div className="timeline-track">
        {spells.map(({ entry, from, to }, i) => (
          <div className="timeline-node" key={`${entry.team_id}-${i}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={entry.logo_url ?? ""} alt={entry.team_name} />
            <div className="name">{entry.team_name}</div>
            <div className="year">{from === to ? from : `${from} – ${to}`}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
