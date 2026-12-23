import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../context/AuthContext";
import { Terminal, ShieldAlert, CheckCircle2, ArrowLeft } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    setError(null);
    setSuccessMsg(null);
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/forgot-password`, { email: email.trim() });
      setSuccessMsg(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to process request.");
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
            Reset <span className="text-amber-500 font-black">Password</span>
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
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Registered e-mail address"
            className="w-full h-12 bg-[#0e0e11] border border-zinc-800 focus:border-amber-500 rounded-xl px-4 text-sm text-zinc-200 outline-none placeholder:text-zinc-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-zinc-800/60">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-400">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
