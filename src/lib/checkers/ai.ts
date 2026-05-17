import { applyMove } from "./applyMove";
import { evaluateBoard } from "./evaluator";
import { generateLegalMoves } from "./moveGenerator";
import { findBestMove, SearchOptions } from "./search";
import { Board, Difficulty, Move, Player } from "./types";

type DifficultyConfig = SearchOptions & {
  randomness: number;
};

const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    depth: 2,
    quiescence: false,
    randomness: 0.35,
  },
  medium: {
    depth: 4,
    quiescence: true,
    randomness: 0.12,
  },
  hard: {
    depth: 5,
    quiescence: true,
    randomness: 0.03,
  },
};

export function chooseAiMove(
  board: Board,
  player: Player,
  difficulty: Difficulty
): Move | null {
  const legalMoves = generateLegalMoves(board, player);

  if (legalMoves.length === 0) {
    return null;
  }

  const config = DIFFICULTY_CONFIG[difficulty];

  if (difficulty === "easy" && Math.random() < config.randomness) {
    return pickRandomMove(legalMoves);
  }

  if (difficulty === "medium" && Math.random() < config.randomness) {
    return pickGoodEnoughMove(board, player, legalMoves);
  }

  const result = findBestMove(board, player, config);
  return result.bestMove ?? pickRandomMove(legalMoves);
}

export function getDifficultyConfig(difficulty: Difficulty): DifficultyConfig {
  return DIFFICULTY_CONFIG[difficulty];
}

function pickRandomMove(moves: Move[]): Move {
  return moves[Math.floor(Math.random() * moves.length)];
}

function pickGoodEnoughMove(board: Board, player: Player, moves: Move[]): Move {
  const scoredMoves = moves
    .map((move) => {
      const nextBoard = applyMove(board, move);
      const score = evaluateBoard(nextBoard);

      return {
        move,
        score: player === "red" ? score : -score,
      };
    })
    .sort((a, b) => b.score - a.score);

  const topCount = Math.min(3, scoredMoves.length);
  const candidates = scoredMoves.slice(0, topCount);

  return candidates[Math.floor(Math.random() * candidates.length)].move;
}
