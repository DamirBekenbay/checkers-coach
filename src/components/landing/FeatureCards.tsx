"use client";

import { Brain, ChartNoAxesCombined, Repeat2, Target, Trophy, Zap } from "lucide-react";

const FEATURES = [
  {
    title: "AI Coach Report",
    description:
      "Every game becomes a learning session with accuracy, score loss, mistake labels, and human-readable explanations.",
    icon: Brain,
  },
  {
    title: "Replay Analysis",
    description:
      "Move through the game step by step, compare before and after positions, and understand critical decisions.",
    icon: Repeat2,
  },
  {
    title: "Show Best Move",
    description:
      "Reveal the engine's recommended continuation and see why your move was good, inaccurate, or costly.",
    icon: Target,
  },
  {
    title: "Evaluation Graph",
    description:
      "Track how the position changed through the game using a chess.com-style evaluation curve.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Training Missions",
    description:
      "Get personalized missions based on your mistakes: tactics, safety, promotion, and consistency.",
    icon: Zap,
  },
  {
    title: "Competitive Layer",
    description:
      "A product direction with rankings, city leaderboards, saved games, and Pro training features.",
    icon: Trophy,
  },
];

export function FeatureCards() {
  return (
    <section className="mt-16">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
          Why it is different
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
          Not just checkers. A training platform.
        </h2>
        <p className="mt-3 max-w-3xl text-slate-300">
          Most checkers websites stop after the final move. Checkers Coach helps players
          understand why they won, why they lost, and what to improve next.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur transition hover:border-emerald-300/30 hover:bg-white/10"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
