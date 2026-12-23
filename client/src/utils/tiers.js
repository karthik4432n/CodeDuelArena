export function getTier(elo = 1000) {
  if (elo >= 1500) return { name: "Grandmaster", color: "text-rose-400 border-rose-500/25 bg-rose-500/10" };
  if (elo >= 1300) return { name: "Master", color: "text-purple-400 border-purple-500/25 bg-purple-500/10" };
  if (elo >= 1150) return { name: "Diamond", color: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10" };
  if (elo >= 1050) return { name: "Platinum", color: "text-teal-400 border-teal-500/25 bg-teal-500/10" };
  if (elo >= 950) return { name: "Gold", color: "text-amber-400 border-amber-500/25 bg-amber-500/10" };
  return { name: "Silver", color: "text-zinc-400 border-zinc-500/25 bg-zinc-500/10" };
}
