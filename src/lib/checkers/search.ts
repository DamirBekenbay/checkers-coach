import { applyMove } from "./applyMove";
import { opponent } from "./board";
import { evaluateBoard, isTerminalEvaluation } from "./evaluator";
import { generateCaptures, generateLegalMoves } from "./moveGenerator";
import { Board, Move, Player } from "./types";

export type SearchResult = {
  score: number;
  bestMove: Move | null;
  nodes: number;
};

export type SearchOptions = {
  depth: number;
  quiescence: boolean;
};

const MAX_QUIESCENCE_DEPTH = 8;

export function findBestMove(
  board: Board,
  player: Player,
  options: SearchOptions
): SearchResult {
  const legalMoves = orderMoves(generateLegalMoves(board, player));

  if (legalMoves.length === 0) {
    return {
      score: evaluateBoard(board),
      bestMove: null,
      nodes: 1,
    };
  }

  let bestMove: Move | null = null;
  let bestScore = player === "red" ? -Infinity : Infinity;
  let nodes = 0;

  for (const move of legalMoves) {
    const nextBoard = applyMove(board, move);
    const result = minimax(
      nextBoard,
      opponent(player),
      options.depth - 1,
      -Infinity,
      Infinity,
      options.quiescence,
      0
    );

    nodes += result.nodes;

    if (player === "red") {
      if (result.score > bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
    } else {
      if (result.score < bestScore) {
        bestScore = result.score;
        bestMove = move;
      }
    }
  }

  return {
    score: bestScore,
    bestMove,
    nodes,
  };
}

function minimax(
  board: Board,
  playerToMove: Player,
  depth: number,
  alpha: number,
  beta: number,
  useQuiescence: boolean,
  quiescenceDepth: number
): SearchResult {
  const terminal = isTerminalEvaluation(board, playerToMove);

  if (terminal !== null) {
    return {
      score: terminal,
      bestMove: null,
      nodes: 1,
    };
  }

  if (depth <= 0) {
    const score = useQuiescence
      ? quiescence(board, playerToMove, alpha, beta, quiescenceDepth)
      : evaluateBoard(board);

    return {
      score,
      bestMove: null,
      nodes: 1,
    };
  }

  const moves = orderMoves(generateLegalMoves(board, playerToMove));
  let bestMove: Move | null = null;
  let nodes = 1;

  if (playerToMove === "red") {
    let bestScore = -Infinity;

    for (const move of moves) {
      const nextBoard = applyMove(board, move);
      const result = minimax(
        nextBoard,
        "black",
        depth - 1,
        alpha,
        beta,
        useQuiescence,
        quiescenceDepth
      );

      nodes += result.nodes;

      if (result.score > bestScore) {
        bestScore = result.score;
        bestMove = move;
      }

      alpha = Math.max(alpha, bestScore);

      if (beta <= alpha) {
        break;
      }
    }

    return {
      score: bestScore,
      bestMove,
      nodes,
    };
  }

  let bestScore = Infinity;

  for (const move of moves) {
    const nextBoard = applyMove(board, move);
    const result = minimax(
      nextBoard,
      "red",
      depth - 1,
      alpha,
      beta,
      useQuiescence,
      quiescenceDepth
    );

    nodes += result.nodes;

    if (result.score < bestScore) {
      bestScore = result.score;
      bestMove = move;
    }

    beta = Math.min(beta, bestScore);

    if (beta <= alpha) {
      break;
    }
  }

  return {
    score: bestScore,
    bestMove,
    nodes,
  };
}

function quiescence(
  board: Board,
  playerToMove: Player,
  alpha: number,
  beta: number,
  depth: number
): number {
  const standPat = evaluateBoard(board);

  if (depth >= MAX_QUIESCENCE_DEPTH) {
    return standPat;
  }

  const captures = orderMoves(generateCaptures(board, playerToMove));

  if (captures.length === 0) {
    return standPat;
  }

  if (playerToMove === "red") {
    let bestScore = standPat;
    alpha = Math.max(alpha, bestScore);

    for (const move of captures) {
      const nextBoard = applyMove(board, move);
      const score = quiescence(nextBoard, "black", alpha, beta, depth + 1);

      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, bestScore);

      if (beta <= alpha) {
        break;
      }
    }

    return bestScore;
  }

  let bestScore = standPat;
  beta = Math.min(beta, bestScore);

  for (const move of captures) {
    const nextBoard = applyMove(board, move);
    const score = quiescence(nextBoard, "red", alpha, beta, depth + 1);

    bestScore = Math.min(bestScore, score);
    beta = Math.min(beta, bestScore);

    if (beta <= alpha) {
      break;
    }
  }

  return bestScore;
}

function orderMoves(moves: Move[]): Move[] {
  return [...moves].sort((a, b) => moveOrderingScore(b) - moveOrderingScore(a));
}

function moveOrderingScore(move: Move): number {
  let score = 0;

  if (move.isCapture) {
    score += 1000;
    score += move.steps.length * 300;
  }

  if (move.promotion) {
    score += 700;
  }

  const finalStep = move.steps[move.steps.length - 1];
  const distanceTravelled = Math.abs(finalStep.to - finalStep.from);

  score += Math.min(distanceTravelled, 12);

  return score;
}
