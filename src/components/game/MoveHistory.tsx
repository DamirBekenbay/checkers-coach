import { formatMove } from "@/lib/checkers/notation";
import { GameSnapshot } from "@/lib/checkers/types";

type MoveHistoryProps = {
  history: GameSnapshot[];
};

export function MoveHistory({ history }: MoveHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
        No moves yet. Start the game and your move history will appear here.
      </div>
    );
  }

  return (
    <div className="max-h-80 overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
        Move history
      </h3>

      <div className="space-y-2">
        {history.map((snapshot, index) => (
          <div
            key={`${snapshot.move.id}-${index}`}
            className="flex items-center justify-between rounded-xl bg-slate-950/50 px-3 py-2 text-sm"
          >
            <span className="text-slate-400">
              {snapshot.moveNumber}. {snapshot.move.player === "red" ? "Red" : "Black"}
            </span>
            <span className="font-mono text-slate-100">
              {formatMove(snapshot.move)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
