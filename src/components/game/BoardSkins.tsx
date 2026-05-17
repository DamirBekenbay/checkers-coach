"use client";

import { Lock, Palette } from "lucide-react";

type BoardSkin = {
  id: string;
  name: string;
  description: string;
  pro: boolean;
};

const SKINS: BoardSkin[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Clean green board for focused play.",
    pro: false,
  },
  {
    id: "emerald",
    name: "Emerald",
    description: "Modern training theme.",
    pro: false,
  },
  {
    id: "neon",
    name: "Neon Pro",
    description: "High-contrast cyber style.",
    pro: true,
  },
  {
    id: "wood",
    name: "Wood Pro",
    description: "Premium wooden board look.",
    pro: true,
  },
];

type BoardSkinsProps = {
  selectedSkin: string;
  onSelectSkin: (skin: string) => void;
  onProClick: () => void;
};

export function BoardSkins({
  selectedSkin,
  onSelectSkin,
  onProClick,
}: BoardSkinsProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-white/10 p-3 text-emerald-300">
          <Palette size={22} />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
            Board skins
          </p>
          <h3 className="text-xl font-bold text-white">
            Customize your board
          </h3>
        </div>
      </div>

      <div className="grid gap-3">
        {SKINS.map((skin) => {
          const selected = selectedSkin === skin.id;

          return (
            <button
              key={skin.id}
              type="button"
              onClick={() => {
                if (skin.pro) {
                  onProClick();
                  return;
                }

                onSelectSkin(skin.id);
              }}
              className={[
                "flex items-center justify-between rounded-2xl border p-4 text-left transition",
                selected
                  ? "border-emerald-300 bg-emerald-400/10"
                  : "border-white/10 bg-slate-950/60 hover:bg-slate-900",
              ].join(" ")}
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-white">{skin.name}</p>
                  {skin.pro && (
                    <span className="rounded-full bg-emerald-300 px-2 py-0.5 text-[10px] font-black uppercase text-slate-950">
                      Pro
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {skin.description}
                </p>
              </div>

              {skin.pro ? (
                <Lock size={17} className="text-emerald-300" />
              ) : (
                <span
                  className={[
                    "h-4 w-4 rounded-full border",
                    selected ? "border-emerald-300 bg-emerald-300" : "border-slate-500",
                  ].join(" ")}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
