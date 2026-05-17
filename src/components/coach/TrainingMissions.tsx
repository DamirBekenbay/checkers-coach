"use client";

import { AlertTriangle, ShieldCheck, Sparkles, Target } from "lucide-react";
import { generateTrainingMissions } from "@/lib/checkers/missions";
import { CoachReport } from "@/lib/checkers/types";

type TrainingMissionsProps = {
  report: CoachReport;
};

const ICONS = {
  tactics: Target,
  safety: ShieldCheck,
  promotion: Sparkles,
  consistency: AlertTriangle,
};

const PRIORITY_STYLES = {
  high: "bg-red-500/15 text-red-200 border-red-400/20",
  medium: "bg-amber-500/15 text-amber-100 border-amber-400/20",
  low: "bg-emerald-500/15 text-emerald-100 border-emerald-400/20",
};

export function TrainingMissions({ report }: TrainingMissionsProps) {
  const missions = generateTrainingMissions(report);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
          Training plan
        </p>
        <h3 className="mt-1 text-xl font-bold text-white">
          Recommended missions
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Based on your post-game analysis.
        </p>
      </div>

      <div className="space-y-3">
        {missions.map((mission) => {
          const Icon = ICONS[mission.focus];

          return (
            <div
              key={mission.id}
              className={[
                "rounded-2xl border p-4",
                PRIORITY_STYLES[mission.priority],
              ].join(" ")}
            >
              <div className="mb-2 flex items-start gap-3">
                <div className="rounded-xl bg-white/10 p-2">
                  <Icon size={18} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bold text-white">{mission.title}</h4>
                    <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px] font-bold uppercase">
                      {mission.priority}
                    </span>
                  </div>

                  <p className="mt-1 text-sm opacity-90">
                    {mission.description}
                  </p>
                </div>
              </div>

              <p className="rounded-xl bg-black/20 p-3 text-sm font-medium text-white/90">
                {mission.action}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
