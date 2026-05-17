"use client";

import { MapPin, Trophy } from "lucide-react";

const PLAYERS = [
  {
    rank: 1,
    name: "Ayan",
    city: "Almaty",
    accuracy: 94,
    rating: 1840,
  },
  {
    rank: 2,
    name: "Damir",
    city: "Kostanay",
    accuracy: 91,
    rating: 1765,
  },
  {
    rank: 3,
    name: "Miras",
    city: "Astana",
    accuracy: 88,
    rating: 1690,
  },
  {
    rank: 4,
    name: "Amina",
    city: "Shymkent",
    accuracy: 84,
    rating: 1585,
  },
];

export function LeaderboardMock() {
  return (
    <section className="mt-16 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-300/10 text-amber-200">
          <Trophy size={24} />
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
          Social layer
        </p>
        <h2 className="mt-3 text-3xl font-black text-white">
          City leaderboard concept
        </h2>
        <p className="mt-3 text-slate-300">
          The platform can grow beyond a single-player game: city rankings, saved games,
          improvement streaks, and competitive training for students.
        </p>

        <div className="mt-5 rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-400">
          This is a product prototype layer. Real accounts and cloud rankings can be
          connected later through Supabase.
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Top players</h3>
            <p className="text-sm text-slate-400">Mock ranking by city and accuracy</p>
          </div>

          <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">
            Kazakhstan
          </div>
        </div>

        <div className="space-y-3">
          {PLAYERS.map((player) => (
            <div
              key={player.rank}
              className="flex items-center justify-between gap-4 rounded-2xl bg-slate-950/60 p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400 text-sm font-black text-slate-950">
                  #{player.rank}
                </div>

                <div>
                  <p className="font-bold text-white">{player.name}</p>
                  <p className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={12} />
                    {player.city}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-white">{player.rating}</p>
                <p className="text-xs text-slate-500">{player.accuracy}% avg accuracy</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
