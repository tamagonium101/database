import sqlite3
from itertools import groupby

from fastapi import APIRouter, Depends, HTTPException, Query

from app.db import get_db
from app.schemas import SquadMember, TeamSeason, TeamSquads, TeamSummary

router = APIRouter(prefix="/api/teams", tags=["teams"])


@router.get("/search", response_model=list[TeamSummary])
def search_teams(
    q: str = Query(min_length=2), limit: int = 20, db: sqlite3.Connection = Depends(get_db)
):
    # TODO: teams_fts を使った検索に置き換える
    rows = db.execute(
        """SELECT team_id, display_name, logo_url, team_type
           FROM teams WHERE display_name LIKE ? ORDER BY display_name LIMIT ?""",
        (f"%{q}%", limit),
    ).fetchall()
    return [TeamSummary(**dict(r)) for r in rows]


@router.get("/{team_id}/squads", response_model=TeamSquads)
def team_squads(team_id: int, db: sqlite3.Connection = Depends(get_db)):
    t = db.execute(
        "SELECT team_id, display_name, logo_url, team_type FROM teams WHERE team_id = ?",
        (team_id,),
    ).fetchone()
    if t is None:
        raise HTTPException(404, "team not found")
    rows = db.execute(
        """SELECT s.season_year, s.season_label, s.athlete_id, p.display_name,
                  s.jersey, s.position, s.appearances, s.goals, s.assists
           FROM player_team_seasons s JOIN players p USING (athlete_id)
           WHERE s.team_id = ?
           ORDER BY s.season_year, s.position, s.jersey""",
        (team_id,),
    ).fetchall()
    seasons = [
        TeamSeason(
            season_year=year,
            season_label=group[0]["season_label"],
            members=[SquadMember(**{k: r[k] for k in SquadMember.model_fields}) for r in group],
        )
        for year, g in groupby(rows, key=lambda r: r["season_year"])
        for group in [list(g)]
    ]
    return TeamSquads(team=TeamSummary(**dict(t)), seasons=seasons)
