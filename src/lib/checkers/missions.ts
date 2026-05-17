import { CoachReport } from "./types";

export type TrainingMission = {
  id: string;
  title: string;
  description: string;
  focus: "tactics" | "safety" | "promotion" | "consistency";
  priority: "high" | "medium" | "low";
  action: string;
};

export function generateTrainingMissions(report: CoachReport): TrainingMission[] {
  const missions: TrainingMission[] = [];

  if (report.moveCounts.Blunder > 0) {
    missions.push({
      id: "blunder-check",
      title: "Blunder Check",
      description:
        "You had blunders that changed key moments. Practice checking forcing captures before every move.",
      focus: "safety",
      priority: "high",
      action: "Before moving, ask: can my opponent capture this piece immediately?",
    });
  }

  if (report.moveCounts.Mistake > 0) {
    missions.push({
      id: "safe-candidate-moves",
      title: "Compare Candidate Moves",
      description:
        "Some moves lost clear value. Train yourself to compare at least two candidate moves.",
      focus: "consistency",
      priority: "medium",
      action: "Compare a capture, a safe move, and a promotion move before choosing.",
    });
  }

  if (report.moveCounts.Inaccuracy > 0) {
    missions.push({
      id: "small-advantages",
      title: "Improve Small Advantages",
      description:
        "You had inaccuracies. These are not disasters, but they reduce your ability to convert better positions.",
      focus: "consistency",
      priority: "low",
      action: "When the position is stable, improve piece activity and central control.",
    });
  }

  const captureMisses = report.analyzedMoves.filter(
    (move) => move.bestMove?.isCapture && !move.move.isCapture
  ).length;

  if (captureMisses > 0) {
    missions.push({
      id: "forced-captures",
      title: "Find Forced Captures",
      description:
        "The engine found stronger capture ideas in your game. This is the fastest way to improve tactics.",
      focus: "tactics",
      priority: "high",
      action: "Scan all four diagonals for captures before making a quiet move.",
    });
  }

  const promotionMoves = report.analyzedMoves.filter((move) => move.move.promotion).length;

  if (promotionMoves === 0 && report.analyzedMoves.length >= 12) {
    missions.push({
      id: "promotion-plan",
      title: "Promotion Planning",
      description:
        "You did not create enough promotion pressure. Kings are one of the strongest sources of advantage.",
      focus: "promotion",
      priority: "medium",
      action: "Try to create a safe path for one piece to reach the final row.",
    });
  }

  if (missions.length === 0) {
    missions.push({
      id: "active-play",
      title: "Turn Stability Into Pressure",
      description:
        "Your game was stable. The next step is to create more forcing moves and pressure.",
      focus: "consistency",
      priority: "low",
      action: "Look for moves that limit your opponent's legal replies.",
    });
  }

  return missions.slice(0, 3);
}
