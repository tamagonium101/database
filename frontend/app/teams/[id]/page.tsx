import SquadTimeline from "@/components/SquadTimeline";
import { api } from "@/lib/api";

export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { team, seasons } = await api.teamSquads(id);

  return (
    <>
      <h1>
        {team.logo_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={team.logo_url} alt="" width={40} height={40} style={{ verticalAlign: "middle", marginRight: 8 }} />
        )}
        {team.display_name}
      </h1>
      <SquadTimeline seasons={seasons} />
    </>
  );
}
