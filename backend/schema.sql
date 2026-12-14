-- 大会マスタ
CREATE TABLE IF NOT EXISTS leagues (
    league_id     INTEGER PRIMARY KEY,
    midsize_name  TEXT UNIQUE,          -- ITA.1, UEFA.CHAMPIONS ...
    league_name   TEXT,
    short_name    TEXT,
    comp_type     TEXT,                 -- league / cup / international / friendly / youth
    is_national   INTEGER NOT NULL DEFAULT 0
);

-- 大会シーズン (ESPN seasonType)
CREATE TABLE IF NOT EXISTS seasons (
    season_type   INTEGER PRIMARY KEY,
    league_id     INTEGER REFERENCES leagues(league_id),
    year          INTEGER NOT NULL,
    season_name   TEXT,
    season_slug   TEXT,
    season_label  TEXT                  -- 表示用 "2024-25"
);

CREATE TABLE IF NOT EXISTS venues (
    venue_id   INTEGER PRIMARY KEY,
    full_name  TEXT,
    city       TEXT,
    country    TEXT,
    capacity   INTEGER
);

CREATE TABLE IF NOT EXISTS teams (
    team_id        INTEGER PRIMARY KEY,
    display_name   TEXT NOT NULL,
    short_name     TEXT,
    abbreviation   TEXT,
    location       TEXT,
    slug           TEXT,
    color          TEXT,
    alt_color      TEXT,
    logo_url       TEXT,
    logo_dark_url  TEXT,
    venue_id       INTEGER,
    team_type      TEXT,                -- club / national / youth_national / women
    country        TEXT,
    name_search    TEXT                 -- アクセント除去・小文字化
);

CREATE TABLE IF NOT EXISTS players (
    athlete_id           INTEGER PRIMARY KEY,
    display_name         TEXT NOT NULL,
    full_name            TEXT,
    first_name           TEXT,
    last_name            TEXT,
    name_search          TEXT,
    date_of_birth        TEXT,
    citizenship          TEXT,
    birth_place_country  TEXT,
    position_name        TEXT,
    position_abbr        TEXT,
    height_cm            REAL,
    weight_kg            REAL,
    headshot_url         TEXT,
    gender               TEXT
);

-- 所属の生データ (teamRoster.csv)
CREATE TABLE IF NOT EXISTS roster_entries (
    season_type  INTEGER NOT NULL,
    team_id      INTEGER NOT NULL,
    athlete_id   INTEGER NOT NULL,
    season_year  INTEGER NOT NULL,
    jersey       INTEGER,
    position     TEXT,
    fetched_at   TEXT,
    PRIMARY KEY (season_type, team_id, athlete_id)
);

-- 大会単位の選手成績 (playerStats_data)
CREATE TABLE IF NOT EXISTS player_stats (
    season_type      INTEGER NOT NULL,
    team_id          INTEGER NOT NULL,
    athlete_id       INTEGER NOT NULL,
    year             INTEGER,
    appearances      INTEGER,
    sub_ins          INTEGER,
    goals            INTEGER,
    assists          INTEGER,
    yellow_cards     INTEGER,
    red_cards        INTEGER,
    shots            INTEGER,
    shots_on_target  INTEGER,
    saves            INTEGER,
    goals_conceded   INTEGER,
    PRIMARY KEY (season_type, team_id, athlete_id)
);

CREATE TABLE IF NOT EXISTS fixtures (
    event_id      INTEGER PRIMARY KEY,
    season_type   INTEGER,
    league_id     INTEGER,
    date          TEXT,
    home_team_id  INTEGER,
    away_team_id  INTEGER,
    home_score    INTEGER,
    away_score    INTEGER,
    status_id     INTEGER
);

CREATE TABLE IF NOT EXISTS lineups (
    event_id    INTEGER NOT NULL,
    team_id     INTEGER NOT NULL,
    athlete_id  INTEGER NOT NULL,
    starter     INTEGER,
    position    TEXT,
    subbed_in   INTEGER,
    subbed_out  INTEGER,
    PRIMARY KEY (event_id, team_id, athlete_id)
);

-- 表示用集約: 選手×チーム×年
CREATE TABLE IF NOT EXISTS player_team_seasons (
    athlete_id        INTEGER NOT NULL,
    team_id           INTEGER NOT NULL,
    season_year       INTEGER NOT NULL,
    season_label      TEXT,
    team_type         TEXT,
    main_league_id    INTEGER,
    competitions      TEXT,             -- JSON 配列
    jersey            INTEGER,
    position          TEXT,
    appearances       INTEGER DEFAULT 0,
    goals             INTEGER DEFAULT 0,
    assists           INTEGER DEFAULT 0,
    first_match_date  TEXT,
    last_match_date   TEXT,
    PRIMARY KEY (athlete_id, team_id, season_year)
);
CREATE INDEX IF NOT EXISTS idx_pts_player ON player_team_seasons(athlete_id, season_year);
CREATE INDEX IF NOT EXISTS idx_pts_team   ON player_team_seasons(team_id, season_year);

-- 全文検索
CREATE VIRTUAL TABLE IF NOT EXISTS players_fts USING fts5(
    display_name, full_name, name_search,
    content='players', content_rowid='athlete_id',
    tokenize='unicode61 remove_diacritics 2'
);
CREATE VIRTUAL TABLE IF NOT EXISTS teams_fts USING fts5(
    display_name, short_name, name_search,
    content='teams', content_rowid='team_id',
    tokenize='unicode61 remove_diacritics 2'
);
