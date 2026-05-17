import { RotateCcw, Sparkles } from "lucide-react";
import { Difficulty, GameState } from "@/lib/checkers/types";

type GamePanelProps = {
  game: GameState;
  difficulty: Difficulty;
  thinking: boolean;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onRestart: () => void;
};

export function GamePanel({
  game,
  difficulty,
  thinking,
  onDifficultyChange,
  onRestart,
}: GamePanelProps) {
  const statusText =
    game.status === "playing"
      ? `${game.turn === "red" ? "Red" : "Black"} to move`
      : game.status === "red_won"
        ? "Red won"
        : game.status === "black_won"
          ? "Black won"
          : "Draw";

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
            Checkers Coach
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">{statusText}</h2>
          <p className="mt-1 text-sm text-slate-400">
            Play against the AI, then review your decisions like a chess.com-style analysis.
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-300">
          <Sparkles size={22} />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            AI difficulty
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["easy", "medium", "hard"] as Difficulty[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onDifficultyChange(level)}
                className={[
                  "rounded-xl px-3 py-2 text-sm font-semibold capitalize transition",
                  difficulty === level
                    ? "bg-emerald-400 text-slate-950"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800",
                ].join(" ")}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950/60 p-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-slate-500">Move</p>
              <p className="font-semibold text-white">{game.moveNumber}</p>
            </div>
            <div>
              <p className="text-slate-500">AI</p>
              <p className="font-semibold capitalize text-white">
                {thinking ? "thinking..." : difficulty}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Red pieces</p>
              <p className="font-semibold text-white">
                {game.board.filter((piece) => piece?.player === "red").length}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Black pieces</p>
              <p className="font-semibold text-white">
                {game.board.filter((piece) => piece?.player === "black").length}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-100"
        >
          <RotateCcw size={18} />
          Restart game
        </button>
      </div>
    </div>
  );
}
