import { coordToIndex, cloneBoard, indexToCoord, isPromotionSquare, makeMoveId } from "./board";
import { Board, Move, MoveStep, Player, SquareIndex } from "./types";

const DIAGONAL_DIRECTIONS = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];

function getForwardDirections(player: Player): number[][] {
  return player === "red"
    ? [
        [-1, -1],
        [-1, 1],
      ]
    : [
        [1, -1],
        [1, 1],
      ];
}

export function generateLegalMoves(board: Board, player: Player): Move[] {
  const captures = generateCaptures(board, player);

  if (captures.length > 0) {
    return captures;
  }

  return generateQuietMoves(board, player);
}

export function generateQuietMoves(board: Board, player: Player): Move[] {
  const moves: Move[] = [];

  for (let from = 0; from < board.length; from++) {
    const piece = board[from];

    if (!piece || piece.player !== player) {
      continue;
    }

    if (piece.king) {
      moves.push(...generateKingQuietMoves(board, from, player));
    } else {
      moves.push(...generateManQuietMoves(board, from, player));
    }
  }

  return moves;
}

function generateManQuietMoves(board: Board, from: SquareIndex, player: Player): Move[] {
  const moves: Move[] = [];
  const { row, col } = indexToCoord(from);

  for (const [dr, dc] of getForwardDirections(player)) {
    const to = coordToIndex(row + dr, col + dc);

    if (to === null || board[to]) {
      continue;
    }

    const promotion = isPromotionSquare(to, player);

    moves.push({
      id: makeMoveId(from, to, false),
      player,
      steps: [{ from, to }],
      isCapture: false,
      promotion,
    });
  }

  return moves;
}

function generateKingQuietMoves(board: Board, from: SquareIndex, player: Player): Move[] {
  const moves: Move[] = [];
  const { row, col } = indexToCoord(from);

  for (const [dr, dc] of DIAGONAL_DIRECTIONS) {
    let r = row + dr;
    let c = col + dc;

    while (true) {
      const to = coordToIndex(r, c);

      if (to === null) {
        break;
      }

      if (board[to]) {
        break;
      }

      moves.push({
        id: makeMoveId(from, to, false),
        player,
        steps: [{ from, to }],
        isCapture: false,
        promotion: false,
      });

      r += dr;
      c += dc;
    }
  }

  return moves;
}

export function generateCaptures(board: Board, player: Player): Move[] {
  const captures: Move[] = [];

  for (let from = 0; from < board.length; from++) {
    const piece = board[from];

    if (!piece || piece.player !== player) {
      continue;
    }

    const chains = piece.king
      ? findKingCaptureChains(board, from, player, [])
      : findManCaptureChains(board, from, player, []);

    captures.push(...chains);
  }

  return captures;
}

function findManCaptureChains(
  board: Board,
  from: SquareIndex,
  player: Player,
  path: MoveStep[]
): Move[] {
  const jumps = getManSingleCaptures(board, from, player);

  if (jumps.length === 0) {
    if (path.length === 0) return [];

    const finalTo = path[path.length - 1].to;

    return [
      {
        id: buildCaptureMoveId(path),
        player,
        steps: path,
        isCapture: true,
        promotion: isPromotionSquare(finalTo, player),
      },
    ];
  }

  const chains: Move[] = [];

  for (const jump of jumps) {
    const nextBoard = applySingleStepForSearch(board, jump, player);
    chains.push(...findManCaptureChains(nextBoard, jump.to, player, [...path, jump]));
  }

  return chains;
}

function getManSingleCaptures(board: Board, from: SquareIndex, player: Player): MoveStep[] {
  const jumps: MoveStep[] = [];
  const { row, col } = indexToCoord(from);

  for (const [dr, dc] of DIAGONAL_DIRECTIONS) {
    const middle = coordToIndex(row + dr, col + dc);
    const landing = coordToIndex(row + dr * 2, col + dc * 2);

    if (middle === null || landing === null) {
      continue;
    }

    const target = board[middle];

    if (!target || target.player === player) {
      continue;
    }

    if (board[landing]) {
      continue;
    }

    jumps.push({
      from,
      to: landing,
      captured: middle,
    });
  }

  return jumps;
}

function findKingCaptureChains(
  board: Board,
  from: SquareIndex,
  player: Player,
  path: MoveStep[]
): Move[] {
  const jumps = getKingSingleCaptures(board, from, player);

  if (jumps.length === 0) {
    if (path.length === 0) return [];

    return [
      {
        id: buildCaptureMoveId(path),
        player,
        steps: path,
        isCapture: true,
        promotion: false,
      },
    ];
  }

  const chains: Move[] = [];

  for (const jump of jumps) {
    const nextBoard = applySingleStepForSearch(board, jump, player);
    chains.push(...findKingCaptureChains(nextBoard, jump.to, player, [...path, jump]));
  }

  return chains;
}

function getKingSingleCaptures(board: Board, from: SquareIndex, player: Player): MoveStep[] {
  const jumps: MoveStep[] = [];
  const { row, col } = indexToCoord(from);

  for (const [dr, dc] of DIAGONAL_DIRECTIONS) {
    let r = row + dr;
    let c = col + dc;
    let captured: SquareIndex | null = null;

    while (true) {
      const index = coordToIndex(r, c);

      if (index === null) {
        break;
      }

      const piece = board[index];

      if (!piece) {
        if (captured !== null) {
          jumps.push({
            from,
            to: index,
            captured,
          });
        }

        r += dr;
        c += dc;
        continue;
      }

      if (piece.player === player) {
        break;
      }

      if (captured !== null) {
        break;
      }

      captured = index;
      r += dr;
      c += dc;
    }
  }

  return jumps;
}

function applySingleStepForSearch(board: Board, step: MoveStep, player: Player): Board {
  const next = cloneBoard(board);
  const piece = next[step.from];

  if (!piece) {
    return next;
  }

  next[step.from] = null;

  if (step.captured !== undefined) {
    next[step.captured] = null;
  }

  next[step.to] = {
    ...piece,
    king: piece.king || isPromotionSquare(step.to, player),
  };

  return next;
}

function buildCaptureMoveId(steps: MoveStep[]): string {
  const squares = [steps[0].from, ...steps.map((step) => step.to)];
  return squares.join("x");
}
