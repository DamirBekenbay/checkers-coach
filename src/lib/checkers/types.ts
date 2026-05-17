export type Player = "red" | "black";

export type Piece = {
  player: Player;
  king: boolean;
};

export type Board = Array<Piece | null>;

export type SquareIndex = number;

export type MoveStep = {
  from: SquareIndex;
  to: SquareIndex;
  captured?: SquareIndex;
};

export type Move = {
  id: string;
  player: Player;
  steps: MoveStep[];
  isCapture: boolean;
  promotion: boolean;
};

export type GameStatus =
  | "playing"
  | "red_won"
  | "black_won"
  | "draw";

export type GameSnapshot = {
  boardBefore: Board;
  boardAfter: Board;
  move: Move;
  legalMovesBefore: Move[];
  moveNumber: number;
};

export type GameState = {
  board: Board;
  turn: Player;
  moveNumber: number;
  status: GameStatus;
  history: GameSnapshot[];
  halfMoveClock: number;
};

export type MoveClass =
  | "Best"
  | "Excellent"
  | "Good"
  | "Inaccuracy"
  | "Mistake"
  | "Blunder";

export type AnalyzedMove = GameSnapshot & {
  bestMove: Move | null;
  evalBefore: number;
  evalAfter: number;
  bestEval: number;
  loss: number;
  classification: MoveClass;
  explanation: string;
};

export type SkillScores = {
  tactics: number;
  safety: number;
  promotion: number;
  consistency: number;
};

export type CoachReport = {
  accuracy: number;
  averageLoss: number;
  skillScores: SkillScores;
  moveCounts: Record<MoveClass, number>;
  analyzedMoves: AnalyzedMove[];
  keyMoments: AnalyzedMove[];
  evaluationSeries: {
    moveNumber: number;
    eval: number;
  }[];
  summary: string;
};

export type Difficulty = "easy" | "medium" | "hard";
