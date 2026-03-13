# AbilityFit Backend API

A production-ready RESTful Node.js API that powers the AbilityFit platform — generating personalized workout plans, nutrition guides, and recovery advice for individuals with physical disabilities.

## Architecture & Tech Stack
- **Engine**: Node.js v20 + Express.js
- **Database**: PostgreSQL 15 + Prisma ORM
- **Caching & Sessions**: Redis 7 + `ioredis`
- **Authentication**: JWT (Access & Refresh rotations), bcrypt
- **Validation**: Zod (Params, Body, Query)
- **Docs**: Swagger / OpenAPI 3.0
- **Testing**: Jest + Supertest (> 70% coverage requirement)

## Features
- **Workout Plan Generator**: Dynamic matching of 40+ exercises based on disability type, severity scale, and user fitness level. Schedules 5 active days and 2 rest days with appropriate sets/reps adjusted for condition severity.
- **Nutrition & Recovery Engines**: Returns disability-specific meal plans, food guidelines, and recovery tips (physical care, mindset, therapy).
- **Security First**: Rate limited (100 req/15m globally, 10 req/15m auth), Helmet headers, CORS strictness, Zod validations, JWT refresh token rotation.
- **Performant**: Redis caching on active workout plans, heavy DB queries, and exercise libraries.
- **Dockerized**: 1-command startup with Postgres, Redis, and hot-reload.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v20+
- Docker & Docker Compose
- (Optional) Redis CLI / Postgres CLI for direct debugging

### Running with Docker (Recommended)
This starts the Node app, Postgres db, Redis cache, and Adminer UI.

```bash
# 1. Clone & copy env
cp .env.example .env

# 2. Build and run services
docker-compose up --build -d

# 3. Seed the database
docker-compose exec app npm run db:migrate
docker-compose exec app npm run db:seed
```

API is now running on `http://localhost:3000`

### Running Locally (Without Docker)
Make sure you have Postgres and Redis running on your machine.
Update `.env` with your local `DATABASE_URL` and `REDIS_URL`.

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

---

## 📚 API Documentation

Swagger OpenAPI documentation is auto-generated and served at:
**[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

From there, you can test all endpoints. Remember to register a user, login to get a Bearer access token, and use the "Authorize" button in Swagger to test protected routes.

---

## 🧪 Testing

The test suite uses an in-memory or dedicated test database.

```bash
# Run all tests (Unit + Integration) with coverage
npm test

# Run isolated suites
npm run test:unit
npm run test:integration
```

## 🗄️ Database Commands

- **Migrate DB**: `npm run db:migrate`
- **Seed DB (Test users + 40 Exercises + Nutrition + Recovery)**: `npm run db:seed`
- **View DB (Prisma Studio)**: `npm run db:studio` (Opens `localhost:5555`)
- **Adminer (Docker only)**: `http://localhost:8080` (postgres / abilityfit / abilityfit_pass)

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Node server port | `3000` |
| `DATABASE_URL` | Postgres connection string | `postgresql://...` |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `JWT_SECRET` | Access token secret | `change_in_prod` |
| `REFRESH_TOKEN_SECRET`| Refresh token secret | `change_in_prod` |
| `AWS_*` | S3 Media config | - |
| `FRONTEND_URL` | Allowed CORS origin | `http://localhost:5500` |
