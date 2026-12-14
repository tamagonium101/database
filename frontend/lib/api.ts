const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

export type PlayerSummary = {
  athlete_id: number;
  display_name: string;
  date_of_birth: string | null;
  citizenship: string | null;
  position_name: string | null;
  headshot_url: string | null;
};

export type TeamSummary = {
  team_id: number;
  display_name: string;
  logo_url: string | null;
  team_type: string | null;
};

export type CareerEntry = {
  team_id: number;
  team_name: string;
  logo_url: string | null;
  color: string | null;
  team_type: string | null;
  season_year: number;
  season_label: string | null;
  appearances: number;
  goals: number;
  assists: number;
  first_match_date: string | null;
};

export type SquadMember = {
  athlete_id: number;
  display_name: string;
  jersey: number | null;
  position: string | null;
  appearances: number;
  goals: number;
  assists: number;
};

export type TeamSeason = {
  season_year: number;
  season_label: string | null;
  members: SquadMember[];
};

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export const api = {
  searchPlayers: (q: string) =>
    get<PlayerSummary[]>(`/api/players/search?q=${encodeURIComponent(q)}`),
  playerCareer: (id: string) =>
    get<{ player: PlayerSummary; career: CareerEntry[] }>(`/api/players/${id}/career`),
  searchTeams: (q: string) =>
    get<TeamSummary[]>(`/api/teams/search?q=${encodeURIComponent(q)}`),
  teamSquads: (id: string) =>
    get<{ team: TeamSummary; seasons: TeamSeason[] }>(`/api/teams/${id}/squads`),
};
