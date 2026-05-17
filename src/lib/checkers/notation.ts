import { formatSquare } from "./board";
import { Move } from "./types";

export function formatMove(move: Move): string {
  if (move.steps.length === 0) {
    return "";
  }

  const separator = move.isCapture ? "x" : "-";
  const squares = [move.steps[0].from, ...move.steps.map((step) => step.to)];

  return squares.map(formatSquare).join(separator);
}

export function formatPlayer(player: string): string {
  return player === "red" ? "Red" : "Black";
}
