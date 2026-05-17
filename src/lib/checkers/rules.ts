import { applyMove } from "./applyMove";
import { countPieces, createInitialBoard, opponent } from "./board";
import { generateLegalMoves } from "./moveGenerator";
import { GameState, GameStatus, Move } from "./types";

export function createNewGame(): GameState {
  return {
    board: createInitialBoard(),
    turn: "red",
    moveNumber: 1,
    status: "playing",
    history: [],
    halfMoveClock: 0,
  };
}

export function getGameStatus(state: GameState): GameStatus {
  const redPieces = countPieces(state.board, "red");
  const blackPieces = countPieces(state.board, "black");

  if (redPieces === 0) return "black_won";
  if (blackPieces === 0) return "red_won";

  const legalMoves = generateLegalMoves(state.board, state.turn);

  if (legalMoves.length === 0) {
    return state.turn === "red" ? "black_won" : "red_won";
  }

  if (state.halfMoveClock >= 80) {
    return "draw";
  }

  return "playing";
}

export function playMove(state: GameState, move: Move): GameState {
  if (state.status !== "playing") {
    return state;
  }

  const legalMoves = generateLegalMoves(state.board, state.turn);
  const legalMove = legalMoves.find((candidate) => candidate.id === move.id);

  if (!legalMove) {
    throw new Error("Illegal move.");
  }

  const boardAfter = applyMove(state.board, legalMove);
  const nextTurn = opponent(state.turn);

  const halfMoveClock = legalMove.isCapture || legalMove.promotion
    ? 0
    : state.halfMoveClock + 1;

  const nextState: GameState = {
    board: boardAfter,
    turn: nextTurn,
    moveNumber: state.turn === "black" ? state.moveNumber + 1 : state.moveNumber,
    status: "playing",
    history: [
      ...state.history,
      {
        boardBefore: state.board,
        boardAfter,
        move: legalMove,
        legalMovesBefore: legalMoves,
        moveNumber: state.moveNumber,
      },
    ],
    halfMoveClock,
  };

  return {
    ...nextState,
    status: getGameStatus(nextState),
  };
}
