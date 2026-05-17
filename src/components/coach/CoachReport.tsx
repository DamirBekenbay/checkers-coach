"use client";

import { Brain, Eye, Target } from "lucide-react";
import { EvaluationChart } from "./EvaluationChart";
import { ReplayControls } from "./ReplayControls";
import { SkillScores } from "./SkillScores";
import { TrainingMissions } from "./TrainingMissions";
import { formatMove } from "@/lib/checkers/notation";
import { CoachReport as CoachReportType, MoveClass } from "@/lib/checkers/types";

type CoachReportProps = {
  report: CoachReportType | null;
  selectedIndex: number;
  boardMode: "before" | "after";
  showBestMove: boolean;
  canAnalyze: boolean;
  onAnalyze: () => void;
  onSelectMove: (index: number) => void;
  onBoardModeChange: (mode: "before" | "after") => void;
  onToggleBestMove: () => void;
};

const CLASS_STYLES: Record<MoveClass, string> = {
  Best: "bg-emerald-400 text-slate-950",
  Excellent: "bg-lime-300 text-slate-950",
  Good: "bg-sky-300 text-slate-950",
  Inaccuracy: "bg-amber-300 text-slate-950",
  Mistake: "bg-orange-400 text-slate-950",
  Blunder: "bg-red-500 text-white",
};

const MOVE_ROW_STYLES: Record<MoveClass, string> = {
  Best: "bg-slate-950/60 text-slate-300 hover:bg-slate-900",
  Excellent: "bg-emerald-950/50 text-emerald-100 hover:bg-emerald-900/50",
  Good: "bg-sky-950/50 text-sky-100 hover:bg-sky-900/50",
  Inaccuracy: "bg-amber-950/50 text-amber-100 hover:bg-amber-900/50",
  Mistake: "bg-orange-950/60 text-orange-100 hover:bg-orange-900/60",
  Blunder: "bg-red-950/70 text-red-100 hover:bg-red-900/70",
};

function shortClassName(classification: MoveClass): string {
  if (classification === "Excellent") return "Excel.";
  if (classification === "Inaccuracy") return "Inacc.";
  return classification;
}

export function CoachReport({
  report,
  selectedIndex,
  boardMode,
  showBestMove,
  canAnalyze,
  onAnalyze,
  onSelectMove,
  onBoardModeChange,
  onToggleBestMove,
}: CoachReportProps) {
  const selectedMove = report?.analyzedMoves[selectedIndex] ?? null;

  if (!report) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-300">
            <Brain size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">AI Coach Report</h2>
            <p className="text-sm text-slate-400">
              Analyze your moves, replay positions, and compare with the engine.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className={[
            "w-full rounded-2xl px-4 py-3 font-semibold transition",
            canAnalyze
              ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
              : "cursor-not-allowed bg-slate-800 text-slate-500",
          ].join(" ")}
        >
          Analyze with AI Coach
        </button>

        {!canAnalyze && (
          <p className="mt-3 text-sm text-slate-500">
            Make at least one move first.
          </p>
        )}
      </div>
    );
  }

  const totalMoves = report.analyzedMoves.length;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
              AI Coach Report
            </p>
            <h2 className="mt-1 text-3xl font-black text-white">
              {report.accuracy}% accuracy
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Average score loss: {report.averageLoss}
            </p>
          </div>

          <button
            type="button"
            onClick={onAnalyze}
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-100"
          >
            Re-analyze
          </button>
        </div>

        <p className="mb-4 rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-300">
          {report.summary}
        </p>

        <div className="grid grid-cols-3 gap-2 text-center text-xs sm:grid-cols-6">
          {Object.entries(report.moveCounts).map(([key, value]) => {
            const classification = key as MoveClass;

            return (
              <div key={key} className="rounded-2xl bg-slate-950/60 p-3">
                <p className="font-bold text-white">{value}</p>
                <p className="mt-1 whitespace-nowrap text-[11px] text-slate-500">
                  {shortClassName(classification)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <ReplayControls
        selectedIndex={selectedIndex}
        totalMoves={totalMoves}
        boardMode={boardMode}
        onPrevious={() => onSelectMove(Math.max(0, selectedIndex - 1))}
        onNext={() => onSelectMove(Math.min(totalMoves - 1, selectedIndex + 1))}
        onFirst={() => onSelectMove(0)}
        onLast={() => onSelectMove(totalMoves - 1)}
        onBoardModeChange={onBoardModeChange}
      />

      <EvaluationChart data={report.evaluationSeries} />

      <SkillScores scores={report.skillScores} />

      <TrainingMissions report={report} />

      {selectedMove && (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">
                Move {selectedIndex + 1} ·{" "}
                {boardMode === "before" ? "Before move" : "After move"}
              </p>
              <h3 className="mt-1 font-mono text-xl font-bold text-white">
                {formatMove(selectedMove.move)}
              </h3>
            </div>

            <span
              className={[
                "rounded-full px-3 py-1 text-xs font-bold",
                CLASS_STYLES[selectedMove.classification],
              ].join(" ")}
            >
              {selectedMove.classification}
            </span>
          </div>

          <p className="mb-4 text-sm text-slate-300">
            {selectedMove.explanation}
          </p>

          <div className="mb-4 grid gap-3 rounded-2xl bg-slate-950/60 p-4 text-sm">
            <div>
              <p className="text-slate-500">Your move</p>
              <p className="mt-1 font-mono text-base font-bold text-white">
                {formatMove(selectedMove.move)}
              </p>
            </div>

            <div>
              <p className="text-slate-500">
                {selectedMove.classification === "Best" ? "Engine agreement" : "Best move"}
              </p>
              <p className="mt-1 font-mono text-base font-bold text-emerald-300">
                {selectedMove.bestMove ? formatMove(selectedMove.bestMove) : "No legal move"}
              </p>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-4 gap-2 text-sm">
            <div className="rounded-2xl bg-slate-950/60 p-3">
              <p className="text-slate-500">Before</p>
              <p className="font-bold text-white">{selectedMove.evalBefore}</p>
            </div>

            <div className="rounded-2xl bg-slate-950/60 p-3">
              <p className="text-slate-500">After</p>
              <p className="font-bold text-white">{selectedMove.evalAfter}</p>
            </div>

            <div className="rounded-2xl bg-slate-950/60 p-3">
              <p className="text-slate-500">Best</p>
              <p className="font-bold text-white">{selectedMove.bestEval}</p>
            </div>

            <div className="rounded-2xl bg-slate-950/60 p-3">
              <p className="text-slate-500">Loss</p>
              <p className="font-bold text-white">{selectedMove.loss}</p>
            </div>
          </div>

          {selectedMove.bestMove && selectedMove.classification !== "Best" && (
            <button
              type="button"
              onClick={onToggleBestMove}
              className={[
                "flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 font-semibold transition",
                showBestMove
                  ? "bg-amber-300 text-slate-950"
                  : "bg-slate-900 text-slate-200 hover:bg-slate-800",
              ].join(" ")}
            >
              <Target size={18} />
              {showBestMove ? "Hide best move on board" : "Show best move on board"}
            </button>
          )}
        </div>
      )}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <div className="mb-3 flex items-center gap-2 text-slate-300">
          <Eye size={18} />
          <h3 className="font-bold">Move list</h3>
        </div>

        <div className="max-h-72 space-y-2 overflow-y-auto">
          {report.analyzedMoves.map((move, index) => {
            const isSelected = selectedIndex === index;

            return (
              <button
                key={`${move.move.id}-${index}`}
                type="button"
                onClick={() => onSelectMove(index)}
                className={[
                  "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition",
                  isSelected
                    ? "bg-emerald-400 text-slate-950"
                    : MOVE_ROW_STYLES[move.classification],
                ].join(" ")}
              >
                <span>
                  {index + 1}. {formatMove(move.move)}
                </span>
                <span className="ml-3 rounded-full bg-black/20 px-2 py-0.5 text-[11px] font-bold">
                  {shortClassName(move.classification)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
