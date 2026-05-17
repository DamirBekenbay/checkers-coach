import { cloneBoard, isPromotionSquare } from "./board";
import { Board, Move } from "./types";

export function applyMove(board: Board, move: Move): Board {
  const next = cloneBoard(board);
  const firstStep = move.steps[0];
  const finalStep = move.steps[move.steps.length - 1];

  let movingPiece = next[firstStep.from];

  if (!movingPiece) {
    throw new Error("Cannot apply move: source square is empty.");
  }

  next[firstStep.from] = null;

  for (const step of move.steps) {
    if (step.captured !== undefined) {
      next[step.captured] = null;
    }
  }

  movingPiece = {
    ...movingPiece,
    king: movingPiece.king || isPromotionSquare(finalStep.to, movingPiece.player),
  };

  next[finalStep.to] = movingPiece;

  return next;
}
