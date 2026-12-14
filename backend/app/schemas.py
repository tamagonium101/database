from pydantic import BaseModel


class PlayerSummary(BaseModel):
    athlete_id: int
    display_name: str
    date_of_birth: str | None = None
    citizenship: str | None = None
    position_name: str | None = None
    headshot_url: str | None = None


class TeamSummary(BaseModel):
    team_id: int
    display_name: str
    logo_url: str | None = None
    team_type: str | None = None


class CareerEntry(BaseModel):
    team_id: int
    team_name: str
    logo_url: str | None = None
    color: str | None = None
    team_type: str | None = None
    season_year: int
    season_label: str | None = None
    appearances: int = 0
    goals: int = 0
    assists: int = 0
    first_match_date: str | None = None


class PlayerCareer(BaseModel):
    player: PlayerSummary
    career: list[CareerEntry]


class SquadMember(BaseModel):
    athlete_id: int
    display_name: str
    jersey: int | None = None
    position: str | None = None
    appearances: int = 0
    goals: int = 0
    assists: int = 0


class TeamSeason(BaseModel):
    season_year: int
    season_label: str | None = None
    members: list[SquadMember]


class TeamSquads(BaseModel):
    team: TeamSummary
    seasons: list[TeamSeason]
