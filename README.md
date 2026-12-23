# ⚔️ Code Duel Arena

Code Duel Arena is a real-time competitive coding platform inspired by LeetCode contests, built for live 1v1 coding battles.

Players compete against each other by solving the same DSA problems in real-time. The platform features matchmaking, rankings, live code execution, multiplayer battle rooms, and a modern developer-focused experience.

---

# 🚀 Features

## 🔐 Authentication

* User Registration
* Login System
* JWT Authentication
* Protected Routes

---

## ⚔️ Real-Time Coding Battles

* 1v1 Matchmaking
* Ranked Battles
* Casual Practice Mode
* Friend Duels (Private lobbies via unique 6-character room codes)
* Live Opponent Status
* Match Timer Synchronization

---

## 💻 Integrated Coding Environment

* Monaco Editor Integration
* Supported Programming Languages: C (GCC), Python 3, C++ (GCC), Java (OpenJDK)
* Run Custom Test Cases
* Submit Solutions
* Judge0 API Integration

---

## 📈 Ranking System

* ELO/MMR Rating
* Global Leaderboards
* Win Streak Tracking
* Match History

---

## 👤 User Profiles

* User Statistics
* Rank Display
* Battle History
* Win Rate Tracking
* Solved Problems

---

# 🛠️ Tech Stack

## Frontend

* React
* Vite
* Tailwind CSS
* Framer Motion
* React Router DOM

---

## Backend

* Node.js
* Express.js
* Socket.IO
* JWT Authentication

---

## Database

* MongoDB

---

## APIs & Tools

* Judge0 API
* Monaco Editor

---

# 📂 Project Structure

```bash
code-duel-arena/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│
└── server/
    ├── controllers/
    ├── data/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── socket/
    └── utils/
```

---

# 🎯 Core Modules

## 🏠 Home Page

* Hero Section
* Platform Overview
* Contest Highlights

---

## ⚔️ Compete Page

* Matchmaking
* Battle Queue
* Language Selection

---

## 🧠 Battle Room

* Problem Statement Panel
* Real-Time Code Editor
* Opponent Tracking
* Timer System
* Submission System

---

## 🏆 Leaderboard

* Global Rankings
* Top Players
* Rating System

---

# ⚡ Real-Time Features

Using Socket.IO:

* Live Matchmaking
* Private Match Lobbies (Host & Join codes)
* Battle Synchronization
* Real-Time Submissions
* Opponent Progress Updates

---

# 🎨 UI/UX Philosophy

Code Duel Arena follows:

* Minimal Dark Theme
* Clean Developer-Focused Layout
* LeetCode-Inspired Design
* Responsive Experience
* Performance-First Approach

---

# 🔮 Future Features

* AI-Generated Coding Challenges
* Tournament Mode
* Team Battles
* Spectator Mode
* Voice Chat
* Replay System
* AI Performance Analysis

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/karthik4432n/CodeDuelArena.git
```

---

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## Backend Setup

```bash
cd server
npm install
npm run dev
```

---

# 🌐 Environment Variables

## Backend `.env`

See `server/.env.example` for all supported variable names:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
JUDGE0_PRIMARY_URL=
JUDGE0_PRIMARY_KEY=
JUDGE0_SECONDARY_URL=
JUDGE0_SECONDARY_KEY=
RAPIDAPI_KEY=
RAPIDAPI_HOST=
```

### Code Execution Providers & Fallback Order

CodeDuelArena supports two Judge0-compatible execution providers with automatic fallback:

1. **Primary provider (`JUDGE0_PRIMARY_URL` + `JUDGE0_PRIMARY_KEY`)** — tried first for every submission.
2. **Secondary provider (`JUDGE0_SECONDARY_URL` + `JUDGE0_SECONDARY_KEY`)** — used automatically if primary fails with HTTP `429` (quota exhausted), `401`/`403` (rejected key), `5xx`, network error, or timeout.
   - Backward compatibility: if `JUDGE0_SECONDARY_*` is not set, `RAPIDAPI_KEY` (or `JUDGE0_API_KEY`) is used as the secondary RapidAPI Judge0 provider (defaulting to `https://judge0-ce.p.rapidapi.com` with `x-rapidapi-host`).
3. **Cooldown:** If the primary provider returns `429`, it is skipped for 10 minutes before being retried.
4. **No fallback on judged results:** Normal verdicts (`Accepted`, `Wrong Answer`, `Compilation Error`, `Runtime Error`, `Time Limit Exceeded`) are final and do not trigger fallback.

---

# 📸 Screenshots

> Screenshots will be added during development.

---

# 📌 Current Status

🚧 Project currently under active development.

---

# 🤝 Contributing

This project is currently not open for public contributions.

---

# 📄 License

This project is proprietary software.

All rights reserved © Karthik Nallakula.

The source code is publicly visible for portfolio and educational viewing purposes only. Unauthorized copying, modification, distribution, or commercial use of this project is prohibited without explicit permission from the author.

---

# 👨‍💻 Developer

Built by Karthik Nallakula
