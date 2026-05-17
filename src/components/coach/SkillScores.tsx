"use client";

import { Activity, Crown, Shield, Target } from "lucide-react";
import { SkillScores as SkillScoresType } from "@/lib/checkers/types";

type SkillScoresProps = {
  scores: SkillScoresType;
};

const SKILLS = [
  {
    key: "tactics",
    label: "Tactics",
    description: "captures and forcing moves",
    icon: Target,
  },
  {
    key: "safety",
    label: "Safety",
    description: "avoiding blunders",
    icon: Shield,
  },
  {
    key: "promotion",
    label: "Promotion",
    description: "creating kings",
    icon: Crown,
  },
  {
    key: "consistency",
    label: "Consistency",
    description: "stable decisions",
    icon: Activity,
  },
] as const;

export function SkillScores({ scores }: SkillScoresProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
          Skill profile
        </p>
        <h3 className="mt-1 text-xl font-bold text-white">
          Your checkers strengths
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Estimated from your move quality and mistake patterns.
        </p>
      </div>

      <div className="space-y-3">
        {SKILLS.map((skill) => {
          const value = scores[skill.key];
          const Icon = skill.icon;

          return (
            <div key={skill.key} className="rounded-2xl bg-slate-950/60 p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-400/10 p-2 text-emerald-300">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white">{skill.label}</p>
                    <p className="text-xs text-slate-500">{skill.description}</p>
                  </div>
                </div>

                <p className="text-lg font-black text-white">{value}</p>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-400"
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
