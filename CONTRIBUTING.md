# Contributing to CodeDuelArena

Thanks for wanting to contribute to **CodeDuelArena**! This project is open source under the [MIT License](LICENSE).

## Running Locally

### 1. Fork & Clone

```bash
git clone https://github.com/karthik4432n/CodeDuelArena.git
cd CodeDuelArena
```

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Fill in your local environment values (never commit .env)
npm run dev
```

In development, if `MONGODB_URI` is not reachable, the server falls back to `server/data/db.json`. To test live code execution, set `JUDGE0_PRIMARY_URL` and `JUDGE0_PRIMARY_KEY` (or `RAPIDAPI_KEY`) in `server/.env`.

### 3. Frontend Setup

```bash
cd client
npm install
# Optionally copy client/.env.example to client/.env if pointing to a custom backend URL
npm run dev
```

Before submitting a PR, verify the frontend production build passes:

```bash
cd client
npm run build
```

## Opening an Issue

- Check existing issues first to avoid duplicates.
- Include clear steps to reproduce, expected vs. actual behavior, and screenshots or console logs if applicable (never share secrets or `.env` values).

## Opening a Pull Request

1. Create a feature or fix branch from `main` (e.g., `fix/navbar-mobile` or `feat/new-problems`).
2. Keep changes focused and small; follow the existing code style.
3. Do **not** commit `.env`, `node_modules/`, or local test changes to `server/data/db.json`.
4. Open a PR against `main` describing what changed and how you tested it.
