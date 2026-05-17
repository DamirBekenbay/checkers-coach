"use client";

import { Check, Lock, Sparkles } from "lucide-react";

const FREE_FEATURES = [
  "Play against AI",
  "Basic move history",
  "Analyze game so far",
  "Replay and best move preview",
];

const PRO_FEATURES = [
  "Unlimited AI Coach reports",
  "Deeper engine analysis",
  "Personal training missions",
  "Advanced skill profile",
  "Custom board themes",
  "PDF game report export",
];

export function PricingMock() {
  return (
    <section className="mt-16">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
          Business model
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
          A prototype with monetization direction
        </h2>
        <p className="mt-3 max-w-3xl text-slate-300">
          The project includes a clear product path: free play for beginners and Pro tools
          for users who want deeper training.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          <h3 className="text-2xl font-black text-white">Free</h3>
          <p className="mt-2 text-slate-400">For casual players and first-time learners.</p>

          <div className="mt-6 space-y-3">
            {FREE_FEATURES.map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-sm text-slate-300">
                <Check size={18} className="text-emerald-300" />
                {feature}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-7 w-full rounded-2xl bg-white px-4 py-3 font-bold text-slate-950 hover:bg-emerald-100"
          >
            Start training
          </button>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-emerald-300/30 bg-emerald-400/10 p-6 shadow-xl backdrop-blur">
          <div className="absolute right-5 top-5 rounded-full bg-emerald-300 px-3 py-1 text-xs font-black text-slate-950">
            Product concept
          </div>

          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300 text-slate-950">
            <Sparkles size={24} />
          </div>

          <h3 className="text-2xl font-black text-white">Pro</h3>
          <p className="mt-2 text-emerald-100">
            For players who want serious improvement and deeper post-game review.
          </p>

          <div className="mt-6 space-y-3">
            {PRO_FEATURES.map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-sm text-emerald-50">
                <Check size={18} className="text-emerald-200" />
                {feature}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-300 px-4 py-3 font-bold text-slate-950 hover:bg-emerald-200"
          >
            <Lock size={18} />
            Upgrade to Pro
          </button>
        </div>
      </div>
    </section>
  );
}
