import sqlite3

from fastapi import APIRouter, Depends, HTTPException, Query

from app.db import get_db
from app.schemas import CareerEntry, PlayerCareer, PlayerSummary

router = APIRouter(prefix="/api/players", tags=["players"])


@router.get("/search", response_model=list[PlayerSummary])
def search_players(
    q: str = Query(min_length=2), limit: int = 20, db: sqlite3.Connection = Depends(get_db)
):
    # TODO: players_fts を使った前方一致検索に置き換える
    rows = db.execute(
        """SELECT athlete_id, display_name, date_of_birth, citizenship, position_name, headshot_url
           FROM players WHERE display_name LIKE ? ORDER BY display_name LIMIT ?""",
        (f"%{q}%", limit),
    ).fetchall()
    return [PlayerSummary(**dict(r)) for r in rows]


@router.get("/{athlete_id}/career", response_model=PlayerCareer)
def player_career(athlete_id: int, db: sqlite3.Connection = Depends(get_db)):
    p = db.execute(
        """SELECT athlete_id, display_name, date_of_birth, citizenship, position_name, headshot_url
           FROM players WHERE athlete_id = ?""",
        (athlete_id,),
    ).fetchone()
    if p is None:
        raise HTTPException(404, "player not found")
    rows = db.execute(
        """SELECT s.team_id, t.display_name AS team_name, t.logo_url, t.color, t.team_type,
                  s.season_year, s.season_label, s.appearances, s.goals, s.assists, s.first_match_date
           FROM player_team_seasons s JOIN teams t USING (team_id)
           WHERE s.athlete_id = ?
           ORDER BY s.season_year, s.first_match_date""",
        (athlete_id,),
    ).fetchall()
    return PlayerCareer(player=PlayerSummary(**dict(p)), career=[CareerEntry(**dict(r)) for r in rows])
