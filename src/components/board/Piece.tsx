import { Crown } from "lucide-react";
import { Piece as PieceType } from "@/lib/checkers/types";

type PieceProps = {
  piece: PieceType;
  selected?: boolean;
};

export function Piece({ piece, selected = false }: PieceProps) {
  const isRed = piece.player === "red";

  return (
    <div
      className={[
        "relative flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-lg transition-all sm:h-12 sm:w-12 md:h-14 md:w-14",
        isRed
          ? "border-red-300 bg-gradient-to-br from-red-400 to-red-700"
          : "border-slate-300 bg-gradient-to-br from-slate-700 to-black",
        selected ? "scale-110 ring-4 ring-amber-300" : "",
      ].join(" ")}
    >
      <div className="absolute inset-1 rounded-full border border-white/25" />

      {piece.king && (
        <Crown
          size={22}
          className={isRed ? "text-amber-100" : "text-amber-300"}
          strokeWidth={2.5}
        />
      )}
    </div>
  );
}
