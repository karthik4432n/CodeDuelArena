import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../context/AuthContext";
import { Terminal, ShieldAlert, CheckCircle2 } from "lucide-react";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState(searchParams.get("token") || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/reset-password`, {
        token: token.trim(),
        password,
      });
      setSuccessMsg(res.data.message);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0d16] flex items-center justify-center p-6">
      <div className="w-full max-w-[380px] bg-[#16161a] border border-zinc-800/80 rounded-2xl p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
        <Link to="/" className="flex flex-col items-center gap-3 hover:opacity-90">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600">
            <Terminal className="h-6 w-6 text-white" />
          </div>
          <span className="text-zinc-100 text-lg font-bold tracking-tight">
            Set New <span className="text-amber-500 font-black">Password</span>
          </span>
        </Link>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 text-xs font-semibold">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!searchParams.get("token") && (
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Reset token"
              className="w-full h-12 bg-[#0e0e11] border border-zinc-800 focus:border-amber-500 rounded-xl px-4 text-sm text-zinc-200 outline-none placeholder:text-zinc-500"
            />
          )}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password"
            className="w-full h-12 bg-[#0e0e11] border border-zinc-800 focus:border-amber-500 rounded-xl px-4 text-sm text-zinc-200 outline-none placeholder:text-zinc-500"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full h-12 bg-[#0e0e11] border border-zinc-800 focus:border-amber-500 rounded-xl px-4 text-sm text-zinc-200 outline-none placeholder:text-zinc-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
