import CareerTimeline from "@/components/CareerTimeline";
import { api } from "@/lib/api";

export default async function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { player, career } = await api.playerCareer(id);

  return (
    <>
      <h1>{player.display_name}</h1>
      <p>{[player.position_name, player.citizenship, player.date_of_birth?.slice(0, 10)].filter(Boolean).join(" / ")}</p>
      <CareerTimeline career={career} />
    </>
  );
}
