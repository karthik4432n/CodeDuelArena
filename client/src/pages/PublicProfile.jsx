import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { getTier } from "../utils/tiers";
import { Trophy, Activity, Flame, Swords, Calendar, ArrowLeft, ShieldAlert } from "lucide-react";

function PublicProfile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`${API_URL}/users/${encodeURIComponent(username)}/public`);
        setProfile(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load player profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [username]);

  const winRate =
    profile && profile.wins + profile.losses > 0
      ? Math.round((profile.wins / (profile.wins + profile.losses)) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#070a13] text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 space-y-8">
        <Link
          to="/leaderboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Leaderboard
        </Link>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="h-9 w-9 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
            <span className="text-xs text-zinc-500">Loading player profile...</span>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 text-center max-w-md mx-auto">
            <ShieldAlert className="h-8 w-8 text-rose-500 mx-auto mb-3" />
            <p className="text-sm font-semibold text-rose-400">{error}</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0a0f1d] border border-zinc-800/80 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-black text-white">
                  {profile.username.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h1 className="text-2xl font-black tracking-tight">{profile.username}</h1>
                    <span className={`text-xs font-bold border px-2 py-0.5 rounded-full ${getTier(profile.elo).color}`}>
                      {getTier(profile.elo).name}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-xs mt-1 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Joined {new Date(profile.createdAt || Date.now()).toLocaleDateString(undefined, { year: "numeric", month: "long" })}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#0a0f1d] border border-zinc-800/85 rounded-2xl p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-bold">ELO Rating</div>
                  <div className="text-2xl font-black">{profile.elo}</div>
                </div>
              </div>

              <div className="bg-[#0a0f1d] border border-zinc-800/85 rounded-2xl p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-bold">Win Rate</div>
                  <div className="text-2xl font-black">
                    {winRate}% <span className="text-xs text-zinc-500 font-normal">({profile.wins}W - {profile.losses}L)</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0a0f1d] border border-zinc-800/85 rounded-2xl p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-bold">Win Streak</div>
                  <div className="text-2xl font-black">
                    {profile.winStreak} <span className="text-xs text-zinc-500 font-normal">(Best {profile.maxWinStreak})</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0a0f1d] border border-zinc-800/85 rounded-2xl p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <Swords className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-bold">Solved Tasks</div>
                  <div className="text-2xl font-black">{profile.solvedCount}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#0a0f1d]/60 border border-zinc-800/85 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-zinc-800 text-sm font-black uppercase tracking-tight">
                Recent Matches
              </div>
              {profile.recentMatches && profile.recentMatches.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500 text-[10px] uppercase font-bold">
                        <th className="px-5 py-3">Opponent</th>
                        <th className="px-5 py-3 text-center">Problem</th>
                        <th className="px-5 py-3 text-center">Mode</th>
                        <th className="px-5 py-3 text-center">Outcome</th>
                        <th className="px-5 py-3 text-center">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/60">
                      {profile.recentMatches.map((m) => {
                        const opp = m.player1?.username === profile.username ? m.player2 : m.player1;
                        const isDraw = !m.winner;
                        const didWin = m.winner?.username === profile.username;
                        return (
                          <tr key={m._id}>
                            <td className="px-5 py-3 font-bold text-zinc-300">{opp?.username || "Unknown"}</td>
                            <td className="px-5 py-3 text-center text-zinc-300">{m.problem?.title || "Problem"}</td>
                            <td className="px-5 py-3 text-center text-xs uppercase text-zinc-400">{m.mode}</td>
                            <td className="px-5 py-3 text-center">
                              {isDraw ? (
                                <span className="text-xs text-zinc-400">Draw</span>
                              ) : didWin ? (
                                <span className="text-xs font-bold text-emerald-400">Victory</span>
                              ) : (
                                <span className="text-xs font-bold text-rose-400">Defeat</span>
                              )}
                            </td>
                            <td className="px-5 py-3 text-center text-xs text-zinc-500">
                              {new Date(m.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-zinc-500">No completed matches yet.</div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default PublicProfile;
