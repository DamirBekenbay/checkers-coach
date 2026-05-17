import { Piece as PieceComponent } from "./Piece";
import { Piece, SquareIndex } from "@/lib/checkers/types";

type SquareProps = {
  index: SquareIndex | null;
  piece: Piece | null;
  dark: boolean;
  selected: boolean;
  legalTarget: boolean;
  lastMoveSquare: boolean;
  bestMoveSquare: boolean;
  onClick: () => void;
};

export function Square({
  index,
  piece,
  dark,
  selected,
  legalTarget,
  lastMoveSquare,
  bestMoveSquare,
  onClick,
}: SquareProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!dark || index === null}
      className={[
        "relative flex aspect-square items-center justify-center transition-all",
        dark
          ? "bg-emerald-800 hover:bg-emerald-700"
          : "bg-stone-100",
        selected ? "bg-amber-500 hover:bg-amber-500" : "",
        lastMoveSquare && !selected ? "bg-cyan-700 hover:bg-cyan-700" : "",
        bestMoveSquare ? "bg-amber-400 hover:bg-amber-400" : "",
      ].join(" ")}
    >
      {legalTarget && (
        <span className="absolute h-5 w-5 rounded-full bg-amber-300/80 shadow-lg" />
      )}

      {bestMoveSquare && !piece && (
        <span className="absolute h-6 w-6 rounded-full border-4 border-slate-950/70 bg-amber-200" />
      )}

      {piece && <PieceComponent piece={piece} selected={selected} />}
    </button>
  );
}
