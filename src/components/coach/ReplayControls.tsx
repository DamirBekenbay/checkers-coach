"use client";

type ReplayControlsProps = {
  selectedIndex: number;
  totalMoves: number;
  boardMode: "before" | "after";
  onPrevious: () => void;
  onNext: () => void;
  onFirst: () => void;
  onLast: () => void;
  onBoardModeChange: (mode: "before" | "after") => void;
};

export function ReplayControls({
  selectedIndex,
  totalMoves,
  boardMode,
  onPrevious,
  onNext,
  onFirst,
  onLast,
  onBoardModeChange,
}: ReplayControlsProps) {
  const canGoPrevious = selectedIndex > 0;
  const canGoNext = selectedIndex < totalMoves - 1;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-xl backdrop-blur">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">
            Replay
          </p>
          <h3 className="mt-1 text-xl font-bold text-white">
            Move {selectedIndex + 1} / {totalMoves}
          </h3>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-slate-950 p-1 text-sm">
          <button
            type="button"
            onClick={() => onBoardModeChange("before")}
            className={[
              "rounded-xl px-3 py-2 font-semibold transition",
              boardMode === "before"
                ? "bg-emerald-400 text-slate-950"
                : "text-slate-400 hover:text-white",
            ].join(" ")}
          >
            Before
          </button>

          <button
            type="button"
            onClick={() => onBoardModeChange("after")}
            className={[
              "rounded-xl px-3 py-2 font-semibold transition",
              boardMode === "after"
                ? "bg-emerald-400 text-slate-950"
                : "text-slate-400 hover:text-white",
            ].join(" ")}
          >
            After
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button
          type="button"
          onClick={onFirst}
          disabled={!canGoPrevious}
          className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          First
        </button>

        <button
          type="button"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>

        <button
          type="button"
          onClick={onLast}
          disabled={!canGoNext}
          className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Last
        </button>
      </div>
    </div>
  );
}
