import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Shield, FileText, HelpCircle, ArrowLeft } from "lucide-react";

function LegalLayout({ icon, title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#070a13] text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 space-y-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <div className="bg-[#0b0f19] border border-zinc-800/80 rounded-2xl p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-800/70 pb-5">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              {icon}
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">{title}</h1>
              <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>
            </div>
          </div>
          <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

export function Terms() {
  return (
    <LegalLayout
      icon={<FileText className="h-5 w-5" />}
      title="Terms of Service"
      subtitle="Student portfolio project guidelines"
    >
      <p>
        CodeDuelArena is an educational 1v1 competitive coding platform built as a student project.
        By creating an account or participating in duels, you agree to compete fairly and avoid
        submitting malicious code or abusing execution resources.
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">Code Execution</h2>
      <p>
        Submitted code is compiled and executed in isolated sandboxes via third-party Judge0-compatible
        execution providers. Do not submit code intended to probe, overload, or disrupt execution servers.
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">Availability & Contact</h2>
      <p>
        This service is provided as-is without uptime guarantees. For questions, bug reports, or feedback,
        please open an issue on{" "}
        <a
          href="https://github.com/karthik4432n/CodeDuelArena"
          target="_blank"
          rel="noreferrer"
          className="text-amber-400 hover:underline"
        >
          GitHub
        </a>.
      </p>
    </LegalLayout>
  );
}

export function Privacy() {
  return (
    <LegalLayout
      icon={<Shield className="h-5 w-5" />}
      title="Privacy Policy"
      subtitle="How your data is stored and used"
    >
      <h2 className="text-base font-bold text-zinc-100">What Data We Store</h2>
      <p>
        We store only the information needed to run your account and matches: your username, email address,
        bcrypt-hashed password, ELO rating, win/loss statistics, solved problem IDs, and match history.
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">Third-Party Code Execution</h2>
      <p>
        When you run or submit code during a duel, your source code and test inputs are sent to a
        third-party Judge0-compatible API provider strictly for compilation and test evaluation.
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">No Data Selling</h2>
      <p>
        We never sell, rent, or share your personal information with advertisers or data brokers.
        Public profiles and the leaderboard display only your username, ELO, tier, and match statistics—never
        your email address.
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">Contact</h2>
      <p>
        To request account deletion or ask privacy questions, reach out via{" "}
        <a
          href="https://github.com/karthik4432n/CodeDuelArena"
          target="_blank"
          rel="noreferrer"
          className="text-amber-400 hover:underline"
        >
          GitHub
        </a>.
      </p>
    </LegalLayout>
  );
}

export function Help() {
  return (
    <LegalLayout
      icon={<HelpCircle className="h-5 w-5" />}
      title="Help Center"
      subtitle="Getting started with CodeDuelArena"
    >
      <h2 className="text-base font-bold text-zinc-100">How Duels Work</h2>
      <p>
        Choose <strong>Ranked Duel</strong> to match with a coder within ±300 ELO and compete for rating
        points, <strong>Casual Practice</strong> for unrated matchmaking, or <strong>Friend Duel</strong> to
        generate a 6-character invite code for a private match.
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">Supported Languages</h2>
      <p>
        You can write solutions in C (GCC), C++ (GCC), Java (OpenJDK), Python 3, or JavaScript. Use{" "}
        <strong>Run Tests</strong> to check public examples and <strong>Submit Solution</strong> to run
        all hidden test cases. First player to pass 100% of test cases wins!
      </p>
      <h2 className="text-base font-bold text-zinc-100 pt-2">Need Support?</h2>
      <p>
        Report bugs or suggest features on our{" "}
        <a
          href="https://github.com/karthik4432n/CodeDuelArena"
          target="_blank"
          rel="noreferrer"
          className="text-amber-400 hover:underline"
        >
          GitHub repository
        </a>.
      </p>
    </LegalLayout>
  );
}
