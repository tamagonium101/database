# Soccer Career Timeline

ESPN のデータから、選手のチーム変遷とチームのシーズン別メンバーを表示するアプリ。

- frontend: Next.js (App Router, TypeScript)
- backend: Python (FastAPI)
- database: SQLite (`data/soccer.db`)

## 構成

```
backend/
  app/main.py          FastAPI エントリ
  app/db.py            SQLite 接続
  app/routers/         /api/players, /api/teams
  schema.sql           テーブル定義
  scripts/import_data.py  CSV → SQLite 取り込み
frontend/
  app/                 / (検索), /players/[id], /teams/[id]
  components/          CareerTimeline, SquadTimeline, SearchForm
  lib/api.ts           API クライアント
data/                  ESPN CSV と soccer.db (git 管理外)
```

## 起動

```bash
# backend
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python -m scripts.import_data
uvicorn app.main:app --reload --port 8000

# frontend
cd frontend
cp .env.example .env.local
npm install
npm run dev   # http://localhost:3000
```
# database
