import { Board, Piece, Player, SquareIndex } from "./types";

export const BOARD_SIZE = 8;
export const DARK_SQUARES = 32;

export function opponent(player: Player): Player {
  return player === "red" ? "black" : "red";
}

export function cloneBoard(board: Board): Board {
  return board.map((piece) => (piece ? { ...piece } : null));
}

export function isValidSquare(index: number): boolean {
  return Number.isInteger(index) && index >= 0 && index < DARK_SQUARES;
}

export function indexToCoord(index: SquareIndex): { row: number; col: number } {
  const row = Math.floor(index / 4);
  const darkColOffset = row % 2 === 0 ? 1 : 0;
  const col = (index % 4) * 2 + darkColOffset;

  return { row, col };
}

export function coordToIndex(row: number, col: number): SquareIndex | null {
  if (row < 0 || row >= 8 || col < 0 || col >= 8) {
    return null;
  }

  if ((row + col) % 2 === 0) {
    return null;
  }

  return row * 4 + Math.floor(col / 2);
}

export function createInitialBoard(): Board {
  const board: Board = Array.from({ length: DARK_SQUARES }, () => null);

  for (let index = 0; index < DARK_SQUARES; index++) {
    const { row } = indexToCoord(index);

    if (row <= 2) {
      board[index] = { player: "black", king: false };
    }

    if (row >= 5) {
      board[index] = { player: "red", king: false };
    }
  }

  return board;
}

export function isPromotionSquare(index: SquareIndex, player: Player): boolean {
  const { row } = indexToCoord(index);

  if (player === "red") {
    return row === 0;
  }

  return row === 7;
}

export function getPiece(board: Board, index: SquareIndex): Piece | null {
  if (!isValidSquare(index)) {
    return null;
  }

  return board[index];
}

export function countPieces(board: Board, player?: Player): number {
  return board.filter((piece) => {
    if (!piece) return false;
    if (!player) return true;
    return piece.player === player;
  }).length;
}

export function boardToKey(board: Board, turn?: Player): string {
  const pieces = board
    .map((piece) => {
      if (!piece) return ".";
      if (piece.player === "red") return piece.king ? "R" : "r";
      return piece.king ? "B" : "b";
    })
    .join("");

  return turn ? `${turn}:${pieces}` : pieces;
}

export function formatSquare(index: SquareIndex): string {
  const { row, col } = indexToCoord(index);
  return `${col},${row}`;
}

export function makeMoveId(from: SquareIndex, to: SquareIndex, isCapture: boolean): string {
  return `${from}${isCapture ? "x" : "-"}${to}`;
}
