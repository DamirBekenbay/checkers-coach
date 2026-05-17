import { coordToIndex } from "@/lib/checkers/board";
import { Board as BoardType, Move, SquareIndex } from "@/lib/checkers/types";
import { Square } from "./Square";

type BoardProps = {
  board: BoardType;
  selectedSquare: SquareIndex | null;
  legalMoves: Move[];
  lastMove: Move | null;
  highlightedMove?: Move | null;
  onSquareClick: (index: SquareIndex) => void;
};

export function Board({
  board,
  selectedSquare,
  legalMoves,
  lastMove,
  highlightedMove = null,
  onSquareClick,
}: BoardProps) {
  const legalTargets = new Set(
    selectedSquare === null
      ? []
      : legalMoves
          .filter((move) => move.steps[0].from === selectedSquare)
          .map((move) => move.steps[move.steps.length - 1].to)
  );

  const lastMoveSquares = new Set<number>();

  if (lastMove) {
    lastMoveSquares.add(lastMove.steps[0].from);
    lastMoveSquares.add(lastMove.steps[lastMove.steps.length - 1].to);
  }

  const bestMoveSquares = new Set<number>();

  if (highlightedMove) {
    bestMoveSquares.add(highlightedMove.steps[0].from);
    bestMoveSquares.add(highlightedMove.steps[highlightedMove.steps.length - 1].to);

    for (const step of highlightedMove.steps) {
      if (step.captured !== undefined) {
        bestMoveSquares.add(step.captured);
      }
    }
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-2 shadow-2xl">
      <div className="grid grid-cols-8 overflow-hidden rounded-2xl">
        {Array.from({ length: 64 }).map((_, cellIndex) => {
          const row = Math.floor(cellIndex / 8);
          const col = cellIndex % 8;
          const dark = (row + col) % 2 === 1;
          const index = dark ? coordToIndex(row, col) : null;
          const piece = index !== null ? board[index] : null;

          return (
            <Square
              key={`${row}-${col}`}
              index={index}
              piece={piece}
              dark={dark}
              selected={selectedSquare === index}
              legalTarget={index !== null && legalTargets.has(index)}
              lastMoveSquare={index !== null && lastMoveSquares.has(index)}
              bestMoveSquare={index !== null && bestMoveSquares.has(index)}
              onClick={() => {
                if (index !== null) {
                  onSquareClick(index);
                }
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
