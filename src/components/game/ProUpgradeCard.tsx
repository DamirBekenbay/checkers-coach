"use client";

import { Lock, Sparkles } from "lucide-react";

type ProUpgradeCardProps = {
  message?: string;
};

export function ProUpgradeCard({ message }: ProUpgradeCardProps) {
  return (
    <div className="rounded-3xl border border-emerald-300/20 bg-emerald-400/10 p-5 shadow-xl backdrop-blur">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-300 p-3 text-slate-950">
          <Sparkles size={22} />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
            Pro upgrade
          </p>
          <h3 className="text-xl font-black text-white">
            Unlock deeper training
          </h3>
        </div>
      </div>

      <p className="text-sm leading-6 text-emerald-50">
        {message ??
          "Upgrade to Pro to unlock custom board skins, unlimited AI Coach reports, deeper analysis, PDF exports, and advanced training missions."}
      </p>

      <button
        type="button"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-300 px-4 py-3 font-black text-slate-950 transition hover:bg-emerald-200"
      >
        <Lock size={18} />
        Upgrade to Pro
      </button>

      <p className="mt-3 text-xs text-emerald-100/70">
        Prototype monetization flow. Payment integration can be added later with Stripe.
      </p>
    </div>
  );
}
