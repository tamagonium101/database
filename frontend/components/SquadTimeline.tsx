import Link from "next/link";
import type { TeamSeason } from "@/lib/api";

/** シーズンを左→右に並べ、各列にメンバーを表示する。 */
export default function SquadTimeline({ seasons }: { seasons: TeamSeason[] }) {
  if (seasons.length === 0) return <p>メンバーデータがありません。</p>;

  return (
    <div className="squads">
      {seasons.map((s) => (
        <section className="squad-col" key={s.season_year}>
          <h3>{s.season_label ?? s.season_year}</h3>
          <table>
            <tbody>
              {s.members.map((m) => (
                <tr key={m.athlete_id}>
                  <td>{m.jersey ?? ""}</td>
                  <td><Link href={`/players/${m.athlete_id}`}>{m.display_name}</Link></td>
                  <td>{m.position ?? ""}</td>
                  <td>{m.appearances}試合 {m.goals}G</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
