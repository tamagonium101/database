"""ESPN の CSV (data/) を SQLite (data/soccer.db) に取り込む。

使い方 (backend/ で実行):
    python -m scripts.import_data

TODO:
  1. leagues.csv        -> leagues, seasons
  2. teams.csv + teamsInLeagues.json -> teams (logo_dark_url, team_type)
  3. players.csv        -> players
  4. teamRoster.csv     -> roster_entries (ロスターのみの選手は players に名前を補完)
  5. playerStats_data/  -> player_stats
  6. fixtures.csv, lineup_data/ -> fixtures, lineups
  7. 集約して player_team_seasons を作る
  8. players_fts / teams_fts を rebuild
"""

from app.db import init_db


def main() -> None:
    init_db()
    print("schema created. import steps are not implemented yet.")


if __name__ == "__main__":
    main()
