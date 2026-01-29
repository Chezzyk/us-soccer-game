# Football League — Starter Scaffold

Stack:
- Backend: Node.js + NestJS + Prisma + TypeScript
- Database: PostgreSQL
- Frontend: React + Vite + Tailwind (minimal)
- Local orchestration: Docker Compose
- CI: GitHub Actions

Quick start:
1. Copy files into repo
2. Create .env from backend/.env.example and fill values
3. Run locally:
   - docker compose up --build
4. Backend: http://localhost:3000
   Frontend: http://localhost:5173

What’s included:
- Basic Teams CRUD API
- Prisma schema for Team, Player, Season, Fixture, Result
- Docker Compose (postgres, backend, frontend)
- GitHub Actions CI (lint + tests)

Next:
- Add Fixtures & Results endpoints
- Standings calculation + caching (Redis)
- Authentication & admin UI
- E2E tests and load testing
