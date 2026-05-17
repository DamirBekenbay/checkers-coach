import { applyMove } from "./applyMove";
import { evaluateBoard, perspectiveScore } from "./evaluator";
import { findBestMove } from "./search";
import {
  CoachReport,
  GameSnapshot,
  Move,
  MoveClass,
  Player,
  SkillScores,
} from "./types";

export function analyzeGame(
  snapshots: GameSnapshot[],
  depth = 4
): CoachReport {
  const analyzedMoves = snapshots.map((snapshot) => {
    const player = snapshot.move.player;
    const opponentPlayer = player === "red" ? "black" : "red";

    const evalBefore = evaluateBoard(snapshot.boardBefore);
    const evalAfter = evaluateBoard(snapshot.boardAfter);

    const bestSearch = findBestMove(snapshot.boardBefore, player, {
      depth,
      quiescence: true,
    });

    const bestMove = bestSearch.bestMove;

    const bestEval =
      bestMove === null
        ? evalAfter
        : evaluateMoveWithSearch(snapshot.boardBefore, bestMove, opponentPlayer, depth);

    const playedEval = evaluateMoveWithSearch(
      snapshot.boardBefore,
      snapshot.move,
      opponentPlayer,
      depth
    );

    const rawLoss = calculateLoss(bestEval, playedEval, player);
    const loss = normalizeLoss(rawLoss);
    const classification = classifyMove(loss, Math.abs(perspectiveScore(evalBefore, player)));

    return {
      ...snapshot,
      bestMove,
      evalBefore,
      evalAfter: playedEval,
      bestEval,
      loss,
      classification,
      explanation: explainMove({
        playedMove: snapshot.move,
        bestMove,
        loss,
        classification,
        evalBefore,
        playedEval,
        bestEval,
      }),
    };
  });

  const averageLoss =
    analyzedMoves.length === 0
      ? 0
      : analyzedMoves.reduce((sum, move) => sum + move.loss, 0) / analyzedMoves.length;

  const accuracy = calculateAccuracy(averageLoss);

  const moveCounts = {
    Best: 0,
    Excellent: 0,
    Good: 0,
    Inaccuracy: 0,
    Mistake: 0,
    Blunder: 0,
  } satisfies Record<MoveClass, number>;

  for (const move of analyzedMoves) {
    moveCounts[move.classification] += 1;
  }

  const keyMoments = analyzedMoves
    .filter((move) => move.classification === "Mistake" || move.classification === "Blunder")
    .sort((a, b) => b.loss - a.loss)
    .slice(0, 5);

  const evaluationSeries = analyzedMoves.map((move, index) => ({
    moveNumber: index + 1,
    eval: move.evalAfter,
  }));

  const skillScores = calculateSkillScores(analyzedMoves, moveCounts);

  return {
    accuracy,
    averageLoss: Math.round(averageLoss),
    skillScores,
    moveCounts,
    analyzedMoves,
    keyMoments,
    evaluationSeries,
    summary: buildSummary(accuracy, moveCounts),
  };
}

function evaluateMoveWithSearch(
  boardBefore: GameSnapshot["boardBefore"],
  move: Move,
  nextPlayer: Player,
  depth: number
): number {
  const boardAfter = applyMove(boardBefore, move);

  if (depth <= 1) {
    return evaluateBoard(boardAfter);
  }

  const response = findBestMove(boardAfter, nextPlayer, {
    depth: depth - 1,
    quiescence: true,
  });

  return response.score;
}

function calculateLoss(bestEval: number, playedEval: number, player: Player): number {
  const best = perspectiveScore(bestEval, player);
  const played = perspectiveScore(playedEval, player);

  return Math.max(0, Math.round(best - played));
}

function normalizeLoss(loss: number): number {
  return Math.min(loss, 600);
}

function classifyMove(loss: number, positionAdvantage: number): MoveClass {
  const mercy = positionAdvantage > 900 ? 0.75 : 1;
  const adjustedLoss = loss * mercy;

  if (adjustedLoss <= 8) return "Best";
  if (adjustedLoss <= 25) return "Excellent";
  if (adjustedLoss <= 60) return "Good";
  if (adjustedLoss <= 120) return "Inaccuracy";
  if (adjustedLoss <= 210) return "Mistake";
  return "Blunder";
}

function calculateAccuracy(averageLoss: number): number {
  return Math.max(0, Math.min(100, Math.round(100 * Math.exp(-averageLoss / 300))));
}

function explainMove({
  playedMove,
  bestMove,
  loss,
  classification,
  playedEval,
  bestEval,
}: {
  playedMove: Move;
  bestMove: Move | null;
  loss: number;
  classification: MoveClass;
  evalBefore: number;
  playedEval: number;
  bestEval: number;
}): string {
  if (classification === "Best") {
    return "This was the engine's top choice. You kept the strongest continuation.";
  }

  if (classification === "Excellent") {
    return "This move was very close to the engine's best option.";
  }

  if (bestMove?.isCapture && !playedMove.isCapture) {
    return "You missed a stronger capture. The best move wins material or starts a better tactical sequence.";
  }

  if (bestMove && bestMove.steps.length > playedMove.steps.length) {
    return "The engine found a longer tactical sequence. You likely missed a multi-capture idea.";
  }

  if (playedMove.isCapture && loss <= 80) {
    return "Good tactical action: you captured material and kept the position mostly stable.";
  }

  if (playedMove.promotion && loss <= 120) {
    return "Promoting to a king was useful, but the engine still found a more precise continuation.";
  }

  if (Math.abs(bestEval - playedEval) >= 220) {
    return "This move changed the evaluation sharply. Your opponent gets a much stronger continuation after this.";
  }

  if (loss >= 210) {
    return "This was a blunder. Before moving, check whether the opponent has a forcing capture or a direct tactical reply.";
  }

  if (loss >= 120) {
    return "This move lost important value. A quick threat check would help: after your move, can the opponent win material?";
  }

  if (loss >= 60) {
    return "This was playable, but not the most efficient. Compare candidate moves before choosing.";
  }

  return "The engine found a slightly stronger move, but your choice kept the position under control.";
}

function calculateSkillScores(
  analyzedMoves: Array<{
    move: Move;
    bestMove: Move | null;
    loss: number;
    classification: MoveClass;
  }>,
  moveCounts: Record<MoveClass, number>
): SkillScores {
  const totalMoves = Math.max(1, analyzedMoves.length);

  const missedCaptures = analyzedMoves.filter(
    (move) => move.bestMove?.isCapture && !move.move.isCapture
  ).length;

  const weakMoves =
    moveCounts.Inaccuracy + moveCounts.Mistake * 2 + moveCounts.Blunder * 3;

  const promotionMoves = analyzedMoves.filter((move) => move.move.promotion).length;

  const averageLoss =
    analyzedMoves.reduce((sum, move) => sum + move.loss, 0) / totalMoves;

  const tactics = clampScore(100 - missedCaptures * 14 - moveCounts.Blunder * 12);
  const safety = clampScore(100 - moveCounts.Blunder * 20 - moveCounts.Mistake * 10);
  const promotion = clampScore(65 + promotionMoves * 12 - Math.max(0, totalMoves - 20) * 0.3);
  const consistency = clampScore(100 - weakMoves * 4 - averageLoss * 0.25);

  return {
    tactics,
    safety,
    promotion,
    consistency,
  };
}

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function buildSummary(
  accuracy: number,
  moveCounts: Record<MoveClass, number>
): string {
  const totalMoves = Object.values(moveCounts).reduce((sum, value) => sum + value, 0);
  const blunderRate = totalMoves === 0 ? 0 : moveCounts.Blunder / totalMoves;
  const mistakeRate = totalMoves === 0 ? 0 : moveCounts.Mistake / totalMoves;

  if (accuracy >= 90 && moveCounts.Blunder === 0 && moveCounts.Mistake === 0) {
    return "Excellent game. You avoided major tactical mistakes and kept your decisions very consistent.";
  }

  if (accuracy >= 85 && moveCounts.Blunder > 0) {
    return "Strong overall game, but a few blunders changed key moments. Review those moves first and check forcing captures before committing.";
  }

  if (accuracy >= 85 && moveCounts.Mistake > 0) {
    return "Strong game with a few costly decisions. Focus on the highlighted mistakes to improve your conversion and safety.";
  }

  if (moveCounts.Blunder > 0 && blunderRate >= 0.08) {
    return "Your main improvement area is blunder prevention. Before each move, check forcing captures and immediate threats.";
  }

  if (moveCounts.Mistake > 0 && mistakeRate >= 0.12) {
    return "Several decisions lost clear value. Focus on safety, captures, and promotion threats.";
  }

  if (moveCounts.Inaccuracy > 0) {
    return "Solid game. Most moves were stable, but you can improve by comparing candidate moves more carefully.";
  }

  return "Good game. Your next step is to turn stable moves into more active, forcing moves.";
}
