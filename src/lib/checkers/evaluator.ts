import { countPieces, indexToCoord, opponent } from "./board";
import { generateLegalMoves } from "./moveGenerator";
import { Board, Player } from "./types";

const WEIGHTS = {
  man: 100,
  king: 280,
  advancement: 8,
  center: 12,
  mobility: 4,
  promotionThreat: 35,
  backRankGuard: 8,
  vulnerability: 35,
};

export function evaluateBoard(board: Board): number {
  const redScore = evaluateForPlayer(board, "red");
  const blackScore = evaluateForPlayer(board, "black");

  return redScore - blackScore;
}

export function evaluateForPlayer(board: Board, player: Player): number {
  let score = 0;

  for (let index = 0; index < board.length; index++) {
    const piece = board[index];

    if (!piece || piece.player !== player) {
      continue;
    }

    const { row, col } = indexToCoord(index);

    score += piece.king ? WEIGHTS.king : WEIGHTS.man;
    score += centerScore(row, col) * WEIGHTS.center;

    if (!piece.king) {
      score += advancementScore(row, player) * WEIGHTS.advancement;

      if (isNearPromotion(row, player)) {
        score += WEIGHTS.promotionThreat;
      }

      if (isBackRank(row, player)) {
        score += WEIGHTS.backRankGuard;
      }
    }
  }

  score += mobilityScore(board, player) * WEIGHTS.mobility;
  score -= hangingPieceCount(board, player) * WEIGHTS.vulnerability;

  return score;
}

export function perspectiveScore(score: number, player: Player): number {
  return player === "red" ? score : -score;
}

export function isTerminalEvaluation(board: Board, playerToMove: Player): number | null {
  const redPieces = countPieces(board, "red");
  const blackPieces = countPieces(board, "black");

  if (redPieces === 0) return -100_000;
  if (blackPieces === 0) return 100_000;

  const legalMoves = generateLegalMoves(board, playerToMove);

  if (legalMoves.length === 0) {
    return playerToMove === "red" ? -100_000 : 100_000;
  }

  return null;
}

function advancementScore(row: number, player: Player): number {
  return player === "red" ? 7 - row : row;
}

function centerScore(row: number, col: number): number {
  const rowDistance = Math.abs(3.5 - row);
  const colDistance = Math.abs(3.5 - col);
  return 3.5 - (rowDistance + colDistance) / 2;
}

function mobilityScore(board: Board, player: Player): number {
  const ownMoves = generateLegalMoves(board, player).length;
  const opponentMoves = generateLegalMoves(board, opponent(player)).length;

  return ownMoves - opponentMoves;
}

function isNearPromotion(row: number, player: Player): boolean {
  if (player === "red") {
    return row <= 1;
  }

  return row >= 6;
}

function isBackRank(row: number, player: Player): boolean {
  if (player === "red") {
    return row === 7;
  }

  return row === 0;
}

function hangingPieceCount(board: Board, player: Player): number {
  const enemy = opponent(player);
  const enemyCaptures = generateLegalMoves(board, enemy).filter((move) => move.isCapture);

  const vulnerableSquares = new Set<number>();

  for (const move of enemyCaptures) {
    for (const step of move.steps) {
      if (step.captured !== undefined) {
        const capturedPiece = board[step.captured];

        if (capturedPiece?.player === player) {
          vulnerableSquares.add(step.captured);
        }
      }
    }
  }

  return vulnerableSquares.size;
}
