# CodeDuelArena

CodeDuelArena is a real-time 1v1 competitive coding platform inspired by LeetCode contests, built for live coding battles.

Players compete head-to-head on DSA problems with live matchmaking, private friend duels, real-time chat, ELO rankings, and multi-language code execution.

---

## Live Deployment

- **Frontend (Render):** `https://codeduelarena-1.onrender.com`
- **Backend API & Socket.IO (Render):** `https://codeduelarena-edhn.onrender.com`

---

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Framer Motion, React Router DOM, Monaco Editor, Socket.IO Client, Axios
- **Backend:** Node.js, Express, Socket.IO, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `express-rate-limit`, `nodemailer`
- **Database:** MongoDB Atlas (with automatic local JSON fallback in development only)
- **Code Execution:** Judge0-compatible APIs (Primary + Secondary automatic fallback)

---

## Features

- **Authentication & Security:** Registration, case-insensitive username/email login, JWT auth, rate-limited auth endpoints, forgot/reset password flow (1-hour single-use signed tokens).
- **1v1 Matchmaking & Private Duels:** Ranked (±300 ELO), Casual, and Friend Duel (6-character room codes) with per-player language selection.
- **Battle Room:** Monaco code editor, 10-minute server-authoritative timer, live opponent typing/progress indicators, real-time duel chat (500-char limit, 1 msg/sec), public test runs, and full hidden-test submissions.
- **Problem Bank:** 15 DSA problems (5 Easy, 7 Medium, 3 Hard) with templates for C (GCC), C++ (GCC), Java (OpenJDK), Python 3, and JavaScript.
- **Rankings & Profiles:** K=32 ELO system, global top-50 leaderboard, unified rank tiers (`Silver` to `Grandmaster`), personal dashboard, and public player profiles (`/profile/:username`).
- **Legal & Help:** Dedicated Terms of Service, Privacy Policy, and Help Center pages.

---

## Architecture Overview

- `client/` — React SPA with route-level code splitting (`React.lazy` + `Suspense`), `AuthContext` (JWT + Axios), and `SocketContext` (Socket.IO lifecycle).
- `server/` — Express REST API (`/api/auth`, `/api/problems`, `/api/matches`, `/api/stats`, `/api/users/:username/public`) + Socket.IO real-time engine (`server/socket/index.js`).
- `server/utils/db.js` — Mongoose connection manager (10s timeout, fail-fast in production, `server/data/db.json` fallback in development only).
- `server/utils/judge0.js` — Dual-provider Judge0 execution client with language wrappers and automatic fallback.

---

## Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/karthik4432n/CodeDuelArena.git
cd CodeDuelArena
```

### 2. Backend Setup

```bash
cd server
npm install
# Copy server/.env.example to server/.env and fill in values
npm run dev
```

### 3. Frontend Setup

```bash
cd client
npm install
# Copy client/.env.example to client/.env if pointing to a non-local backend
npm run dev
```

---

## Environment Variables

### Backend (`server/.env`)

See `server/.env.example`:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `PORT` | No | Server port (defaults to `5000`) |
| `NODE_ENV` | Prod | Set to `production` in production |
| `MONGODB_URI` | Prod | MongoDB Atlas connection URI |
| `JWT_SECRET` | Prod | Secret key for signing JWTs |
| `CLIENT_URL` | Prod | Comma-separated allowed frontend origins for CORS |
| `JUDGE0_PRIMARY_URL` | Yes* | Primary Judge0-compatible base URL |
| `JUDGE0_PRIMARY_KEY` | Yes* | Primary Judge0 API key |
| `JUDGE0_SECONDARY_URL` | No | Secondary Judge0-compatible base URL |
| `JUDGE0_SECONDARY_KEY` | No | Secondary Judge0 API key |
| `RAPIDAPI_KEY` | No | Legacy secondary RapidAPI Judge0 key |
| `RAPIDAPI_HOST` | No | Legacy RapidAPI host (defaults to `judge0-ce.p.rapidapi.com`) |
| `JUDGE0_API_KEY` | No | Alternate legacy Judge0 key |
| `SMTP_HOST` | No | SMTP server host for password reset emails |
| `SMTP_PORT` | No | SMTP port (e.g., `587` or `465`) |
| `SMTP_USER` | No | SMTP username |
| `SMTP_PASS` | No | SMTP password |
| `SMTP_FROM` | No | Sender address for reset emails |

### Frontend (`client/.env`)

See `client/.env.example`:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | Prod | Backend REST base URL (defaults to `http://localhost:5000/api`) |
| `VITE_SOCKET_URL` | Prod | Backend Socket.IO URL (defaults to `http://localhost:5000`) |

### Code Execution Fallback Order

1. **Primary (`JUDGE0_PRIMARY_URL` + `JUDGE0_PRIMARY_KEY`)** is tried first.
2. **Secondary (`JUDGE0_SECONDARY_URL` + `JUDGE0_SECONDARY_KEY`, or `RAPIDAPI_KEY` / `JUDGE0_API_KEY`)** is used if primary fails with HTTP `429`, `401`/`403`, `5xx`, network error, or timeout.
3. On HTTP `429`, primary enters a **10-minute cooldown**. Normal judged verdicts (`Accepted`, `Wrong Answer`, `Compilation Error`, etc.) are final and do not trigger fallback.

---

## Screenshots

1. **Home Page** — Landing overview and live platform stats.  
   ![Home Page](docs/screenshots/home.png)

2. **Login** — Account sign-in with email or username.  
   ![Login](docs/screenshots/login.png)

3. **Dashboard** — Personal ELO rating, win streak, match history, and solved problems.  
   ![Dashboard](docs/screenshots/dashboard.png)

4. **Battle Lobby** — Ranked and Casual matchmaking with language selection.  
   ![Battle Lobby](docs/screenshots/lobby.png)

5. **Friend Duel** — Private 1v1 lobby creation and 6-character invite codes.  
   ![Friend Duel](docs/screenshots/friend-duel.png)

6. **Searching** — Live matchmaking queue with elapsed timer.  
   ![Searching](docs/screenshots/searching.png)

7. **Match Found** — Pre-battle VS screen and countdown.  
   ![Match Found](docs/screenshots/match-found.png)

8. **Battle Room** — Problem specs, Monaco editor, live opponent progress, duel chat, and compiler console.  
   ![Battle Room](docs/screenshots/battle.png)

9. **Victory Screen** — Post-match scorecard, ELO delta, and rematch negotiation.  
   ![Victory Screen](docs/screenshots/victory.png)

10. **Leaderboard** — Global top 50 rankings and player tiers.  
    ![Leaderboard](docs/screenshots/leaderboard.png)

---

## License

Proprietary software. All rights reserved © Karthik Nallakula.
