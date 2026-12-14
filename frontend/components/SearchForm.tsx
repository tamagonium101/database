"use client";

import { useState } from "react";
import { api, type PlayerSummary, type TeamSummary } from "@/lib/api";
import Link from "next/link";

type Mode = "player" | "team";

export default function SearchForm() {
  const [mode, setMode] = useState<Mode>("player");
  const [q, setQ] = useState("");
  const [players, setPlayers] = useState<PlayerSummary[]>([]);
  const [teams, setTeams] = useState<TeamSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      if (mode === "player") setPlayers(await api.searchPlayers(q));
      else setTeams(await api.searchTeams(q));
    } catch (err) {
      setError(String(err));
    }
  }

  return (
    <>
      <form className="search" onSubmit={onSubmit}>
        <select value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
          <option value="player">選手</option>
          <option value="team">チーム</option>
        </select>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={mode === "player" ? "選手名 (例: Messi)" : "チーム名 (例: Genoa)"}
        />
        <button type="submit" disabled={q.trim().length < 2}>検索</button>
      </form>
      {error && <p>{error}</p>}
      <ul className="results">
        {mode === "player" &&
          players.map((p) => (
            <li key={p.athlete_id}>
              <Link href={`/players/${p.athlete_id}`}>{p.display_name}</Link>{" "}
              <small>{[p.position_name, p.citizenship, p.date_of_birth?.slice(0, 10)].filter(Boolean).join(" / ")}</small>
            </li>
          ))}
        {mode === "team" &&
          teams.map((t) => (
            <li key={t.team_id}>
              <Link href={`/teams/${t.team_id}`}>{t.display_name}</Link>
            </li>
          ))}
      </ul>
    </>
  );
}
