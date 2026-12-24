# ⚔️ CodeDuelArena

**Think you're fast? Prove it.**

Real-time 1v1 coding battles — same problem, same clock, first correct solution takes the glory.

### 👉 [Play the Live Demo](https://codeduelarena-1.onrender.com)
> *Heads up: the app runs on Render's free tier, so the first request may take a few seconds to wake up.*

<p align="center"><img src="docs/demo.gif" alt="CodeDuelArena 1v1 coding battle demo" width="800"></p>

---

## 🎬 60-second tour

From landing page to bragging rights in under a minute:

1. **Step into the arena** — See live coder stats and jump straight in.  
   ![CodeDuelArena home page](docs/screenshots/home.png)

2. **Pick your mode & language** — Queue up for Ranked or Casual, and lock in your starting language.  
   ![Battle Lobby mode and language selector](docs/screenshots/lobby.png)

3. **Code under pressure** — Monaco editor, 10-minute timer, live opponent typing/progress, duel chat, and test console.  
   ![Battle Room with editor, problem specs, and console](docs/screenshots/battle.png)

4. **Claim the win (or demand a rematch)** — Post-match scorecard, ELO shift, and instant rematch button.  
   ![Victory screen with ELO change and rematch option](docs/screenshots/victory.png)

5. **Climb the ladder** — Global top-50 rankings with tiers from Silver to Grandmaster.  
   ![Global Leaderboard rankings](docs/screenshots/leaderboard.png)

<details>
<summary>📸 More screenshots</summary>

- **Challenge a friend** — Spin up a 6-character private lobby code and send it to your rival.  
  ![Friend Duel private room setup](docs/screenshots/friend-duel.png)

- **Hunting for an opponent** — Live matchmaking pairs you with a coder near your ELO.  
  ![Searching for opponent queue](docs/screenshots/searching.png)

- **Lock eyes before the bell** — Pre-battle VS card and a 5-second countdown.  
  ![Match Found VS screen](docs/screenshots/match-found.png)

- **Track your grind** — Personal ELO, win rate, active streak, match history, and solved tasks.  
  ![Player Dashboard with stats and match history](docs/screenshots/dashboard.png)

</details>

---

## 🥊 Pick your fight

- **Ranked Duel:** ELO points are on the line — beat coders within ±300 MMR to climb the global ladder.
- **Casual Practice:** Same live 1v1 heat, zero rating pressure — ideal for warming up.
- **Friend Duel:** Generate a 6-character room code and settle who codes faster in a private match.

---

## 🗡️ Choose your weapon

Pick your language per player in the lobby (and switch anytime inside the battle room):

- **C (GCC)** — Beginners starting with C are welcome here; full starter templates and Judge0 driver support included.
- **C++ (GCC)**
- **Java (OpenJDK)**
- **Python 3**
- **JavaScript**

---

## 🏆 Why it's fun

- **Live matchmaking:** Pair up by ELO in Ranked or jump straight into Casual or private Friend Duels.
- **Monaco editor:** VS Code-style editing right in the browser with language starter templates.
- **Run + Submit against real tests:** Test against public examples first, then submit against hidden test cases.
- **Server-authoritative 10-minute timer:** No client clock tricks; ties break on test cases passed and fewer submissions.
- **In-duel chat:** Trash-talk or say GLHF in real time (500-char limit, 1 msg/sec, cleared when the match ends).
- **Instant rematch:** One-click rematch negotiation with a fresh problem and updated ELO.
- **ELO + Leaderboard:** K=32 rating system, win streaks, and rank tiers (`Silver` through `Grandmaster`).
- **Public profiles & Dashboard:** Click any player on the leaderboard to inspect their public stats and recent matches.
- **15 curated DSA problems:** 5 Easy, 7 Medium, and 3 Hard challenges ready out of the box.

---

## 🧠 Under the hood

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Framer Motion, React Router DOM (route-level code splitting with `React.lazy`), Monaco Editor, Socket.IO Client, Axios.
- **Backend:** Node.js, Express, Socket.IO, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `express-rate-limit`, `nodemailer`.
- **Database:** MongoDB Atlas in production (fail-fast if unreachable; local `server/data/db.json` fallback in development only).
- **Dual-provider code execution:** Judge0-compatible primary + secondary providers (`server/utils/judge0.js`) with automatic fallback on `429`/auth/`5xx`/network errors and a 10-minute primary cooldown on quota exhaustion.
- **Hosting (Render):** Frontend at `https://codeduelarena-1.onrender.com` and Backend API + Socket.IO at `https://codeduelarena-edhn.onrender.com`.

---

## 🚀 Run it yourself

### 1. Grab the code

```bash
git clone https://github.com/karthik4432n/CodeDuelArena.git
cd CodeDuelArena
```

### 2. Fire up the backend

```bash
cd server
npm install
# Copy server/.env.example to server/.env and fill in your values
npm run dev
```

### 3. Launch the frontend

```bash
cd client
npm install
# Copy client/.env.example to client/.env if pointing to a non-local backend
npm run dev
```

### Environment Variables (names only)

**Backend (`server/.env` — see `server/.env.example`):**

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

**Frontend (`client/.env` — see `client/.env.example`):**

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | Prod | Backend REST base URL (defaults to `http://localhost:5000/api`) |
| `VITE_SOCKET_URL` | Prod | Backend Socket.IO URL (defaults to `http://localhost:5000`) |

---

## 🗺️ Next quests (planned)

These are **planned** improvements, not implemented yet:

- [ ] Expanding the problem bank beyond 15 challenges
- [ ] Mobile navigation drawer and small-screen layout polish

---

Ready for a duel? Jump into the [live arena](https://codeduelarena-1.onrender.com) — and if you had fun, drop a ⭐ on the repo!

---

## License

Proprietary software. All rights reserved © Karthik Nallakula.
