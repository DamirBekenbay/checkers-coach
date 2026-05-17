"use client";

import { useEffect, useMemo, useState } from "react";
import { Board } from "@/components/board/Board";
import { CoachReport } from "@/components/coach/CoachReport";
import { BoardSkins } from "@/components/game/BoardSkins";
import { GamePanel } from "@/components/game/GamePanel";
import { MoveHistory } from "@/components/game/MoveHistory";
import { ProUpgradeCard } from "@/components/game/ProUpgradeCard";
import { FeatureCards } from "@/components/landing/FeatureCards";
import { LeaderboardMock } from "@/components/landing/LeaderboardMock";
import { PricingMock } from "@/components/landing/PricingMock";
import { analyzeGame } from "@/lib/checkers/analyzer";
import { chooseAiMove } from "@/lib/checkers/ai";
import { generateLegalMoves } from "@/lib/checkers/moveGenerator";
import { createNewGame, playMove } from "@/lib/checkers/rules";
import {
  CoachReport as CoachReportType,
  Difficulty,
  GameState,
  Move,
  SquareIndex,
} from "@/lib/checkers/types";

type BoardMode = "before" | "after";

export default function Home() {
  const [game, setGame] = useState<GameState>(() => createNewGame());
  const [selectedSquare, setSelectedSquare] = useState<SquareIndex | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [report, setReport] = useState<CoachReportType | null>(null);
  const [selectedAnalysisIndex, setSelectedAnalysisIndex] = useState(0);
  const [boardMode, setBoardMode] = useState<BoardMode>("before");
  const [showBestMove, setShowBestMove] = useState(false);
  const [selectedSkin, setSelectedSkin] = useState("classic");
  const [proMessage, setProMessage] = useState<string | null>(null);

  const thinking = game.status === "playing" && game.turn === "black";
  const selectedAnalyzedMove = report?.analyzedMoves[selectedAnalysisIndex] ?? null;

  const boardToShow = selectedAnalyzedMove
    ? boardMode === "before"
      ? selectedAnalyzedMove.boardBefore
      : selectedAnalyzedMove.boardAfter
    : game.board;

  const legalMoves = useMemo(() => {
    if (game.status !== "playing" || report) {
      return [];
    }

    return generateLegalMoves(game.board, game.turn);
  }, [game, report]);

  const lastMove = selectedAnalyzedMove
    ? selectedAnalyzedMove.move
    : game.history.length > 0
      ? game.history[game.history.length - 1].move
      : null;

  const highlightedMove =
    showBestMove && selectedAnalyzedMove && boardMode === "before"
      ? selectedAnalyzedMove.bestMove
      : null;

  useEffect(() => {
    if (report) {
      return;
    }

    if (game.status !== "playing") {
      return;
    }

    if (game.turn !== "black") {
      return;
    }

    const timer = window.setTimeout(() => {
      const aiMove = chooseAiMove(game.board, "black", difficulty);

      if (aiMove) {
        setGame((currentGame) => playMove(currentGame, aiMove));
      }

      setSelectedSquare(null);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [game, difficulty, report]);

  function handleSquareClick(index: SquareIndex) {
    if (report || thinking || game.status !== "playing" || game.turn !== "red") {
      return;
    }

    const piece = game.board[index];

    if (selectedSquare === null) {
      if (piece?.player === "red") {
        setSelectedSquare(index);
      }

      return;
    }

    if (piece?.player === "red") {
      setSelectedSquare(index);
      return;
    }

    const selectedMove = findMoveFromTo(legalMoves, selectedSquare, index);

    if (!selectedMove) {
      setSelectedSquare(null);
      return;
    }

    setGame((currentGame) => playMove(currentGame, selectedMove));
    setSelectedSquare(null);
    setReport(null);
  }

  function handleRestart() {
    setGame(createNewGame());
    setSelectedSquare(null);
    setReport(null);
    setSelectedAnalysisIndex(0);
    setBoardMode("before");
    setShowBestMove(false);
    setProMessage(null);
  }

  function handleAnalyze() {
    if (game.history.length === 0) {
      return;
    }

    const nextReport = analyzeGame(game.history, 4);
    setReport(nextReport);
    setSelectedAnalysisIndex(0);
    setBoardMode("before");
    setSelectedSquare(null);
    setShowBestMove(false);
  }

  function handleSelectAnalyzedMove(index: number) {
    setSelectedAnalysisIndex(index);
    setBoardMode("before");
    setShowBestMove(false);
  }

  function handleBoardModeChange(mode: BoardMode) {
    setBoardMode(mode);

    if (mode === "after") {
      setShowBestMove(false);
    }
  }

  function handleContinueGame() {
    setReport(null);
    setShowBestMove(false);
    setSelectedSquare(null);
  }

  function handleProClick() {
    setProMessage(
      "Custom board skins are a Pro feature. Upgrade to Pro to unlock premium themes, deeper AI analysis, unlimited reports, and PDF exports."
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#064e3b,#020617_45%,#020617)] px-4 py-6 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <nav className="mb-10 flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur md:flex-row md:items-center">
          <div>
            <p className="text-xl font-black tracking-tight text-white">
              Checkers Coach
            </p>
            <p className="text-sm text-slate-400">
              AI-powered checkers training platform
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-sm">
            <a
              href="#play"
              className="rounded-full bg-slate-900 px-4 py-2 text-slate-200 hover:bg-slate-800"
            >
              Play
            </a>
            <a
              href="#features"
              className="rounded-full bg-slate-900 px-4 py-2 text-slate-200 hover:bg-slate-800"
            >
              Features
            </a>
            <a
              href="#leaderboard"
              className="rounded-full bg-slate-900 px-4 py-2 text-slate-200 hover:bg-slate-800"
            >
              Leaderboard
            </a>
            <a
              href="#pro"
              className="rounded-full bg-emerald-400 px-4 py-2 font-bold text-slate-950 hover:bg-emerald-300"
            >
              Upgrade to Pro
            </a>
          </div>
        </nav>

        <header className="mb-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
              AI-powered checkers trainer
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-tight text-white md:text-7xl">
              Learn checkers from every move.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Checkers Coach turns a normal checkers game into an interactive training
              session with AI analysis, replay, best move suggestions, skill scores,
              personalized missions, and Pro upgrade paths.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#play"
                className="rounded-2xl bg-emerald-400 px-6 py-4 text-center font-black text-slate-950 hover:bg-emerald-300"
              >
                Play against AI
              </a>
              <a
                href="#pro"
                className="rounded-2xl border border-emerald-300/30 bg-emerald-400/10 px-6 py-4 text-center font-bold text-emerald-100 hover:bg-emerald-400/20"
              >
                See Pro features
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-emerald-300/20 bg-emerald-400/10 p-5 shadow-2xl">
            <div className="rounded-[1.5rem] bg-slate-950/80 p-5">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
                Coach preview
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-3xl font-black text-white">95%</p>
                  <p className="text-sm text-slate-400">Accuracy</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-3xl font-black text-white">16</p>
                  <p className="text-sm text-slate-400">Avg loss</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-3xl font-black text-emerald-300">46</p>
                  <p className="text-sm text-slate-400">Best moves</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-3xl font-black text-amber-300">2</p>
                  <p className="text-sm text-slate-400">Mistakes</p>
                </div>
              </div>

              <p className="mt-5 rounded-2xl bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-100">
                Strong game with a few costly decisions. Review highlighted moves and
                check forcing captures before committing.
              </p>
            </div>
          </div>
        </header>

        <section id="play" className="scroll-mt-8">
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
              Interactive demo
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Play, analyze, and train.
            </h2>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_430px]">
            <div className="mx-auto w-full max-w-3xl">
              <Board
                board={boardToShow}
                selectedSquare={report ? null : selectedSquare}
                legalMoves={legalMoves}
                lastMove={lastMove}
                highlightedMove={highlightedMove}
                onSquareClick={handleSquareClick}
              />

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                {report ? (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                      Replay mode is active. The board shows the position{" "}
                      <span className="font-semibold text-emerald-300">
                        {boardMode === "before" ? "before" : "after"}
                      </span>{" "}
                      the selected move.
                    </p>
                    <button
                      type="button"
                      onClick={handleContinueGame}
                      className="rounded-xl bg-white px-4 py-2 font-semibold text-slate-950 hover:bg-emerald-100"
                    >
                      Continue game
                    </button>
                  </div>
                ) : (
                  <p>
                    You play as <span className="font-semibold text-red-300">Red</span>.
                    The AI plays as <span className="font-semibold text-slate-100">Black</span>.
                    Captures are mandatory.
                  </p>
                )}
              </div>
            </div>

            <aside className="space-y-5">
              {!report && (
                <>
                  <GamePanel
                    game={game}
                    difficulty={difficulty}
                    thinking={thinking}
                    onDifficultyChange={setDifficulty}
                    onRestart={handleRestart}
                  />

                  <MoveHistory history={game.history} />

                  <BoardSkins
                    selectedSkin={selectedSkin}
                    onSelectSkin={(skin) => {
                      setSelectedSkin(skin);
                      setProMessage(null);
                    }}
                    onProClick={handleProClick}
                  />

                  {proMessage && <ProUpgradeCard message={proMessage} />}
                </>
              )}

              <CoachReport
                report={report}
                selectedIndex={selectedAnalysisIndex}
                boardMode={boardMode}
                showBestMove={showBestMove}
                canAnalyze={game.history.length > 0}
                onAnalyze={handleAnalyze}
                onSelectMove={handleSelectAnalyzedMove}
                onBoardModeChange={handleBoardModeChange}
                onToggleBestMove={() => setShowBestMove((value) => !value)}
              />

              {report && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="w-full rounded-2xl bg-red-500 px-4 py-3 font-semibold text-white hover:bg-red-400"
                >
                  Restart game
                </button>
              )}
            </aside>
          </div>
        </section>

        <div id="features">
          <FeatureCards />
        </div>

        <div id="leaderboard">
          <LeaderboardMock />
        </div>

        <div id="pro">
          <PricingMock />
        </div>

        <footer className="mt-16 border-t border-white/10 py-8 text-sm text-slate-500">
          Checkers Coach is a prototype for an AI-powered checkers learning platform with
          a visible Pro upgrade path and future monetization through advanced analysis,
          custom skins, and saved training progress.
        </footer>
      </div>
    </main>
  );
}

function findMoveFromTo(
  moves: Move[],
  from: SquareIndex,
  to: SquareIndex
): Move | null {
  return (
    moves.find((move) => {
      const firstStep = move.steps[0];
      const finalStep = move.steps[move.steps.length - 1];

      return firstStep.from === from && finalStep.to === to;
    }) ?? null
  );
}
