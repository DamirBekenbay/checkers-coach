# Checkers Coach

Checkers Coach is an AI-powered checkers training platform. I built a playable web app with full checkers rules, an AI opponent, replay mode, best-move comparison, move classification, evaluation graph, skill scores, training missions, custom board skins, and a Pro upgrade mock.

The product is made for beginners, students, and casual players who want to improve their strategic thinking. Its value is that it does not only let users play checkers, but also helps them understand mistakes after the game and train more effectively.

## What Makes It Different

Most checkers websites stop after the final move. Checkers Coach focuses on improvement.

After playing against the AI, users can run an AI Coach Report, replay every move, compare their decisions with the engine's best moves, see accuracy and score loss, understand mistakes through explanations, and receive personalized training missions.

The product loop is:

```text
Play a game
Analyze every move
Replay critical moments
Reveal the best move
Understand the mistake
Train with personalized missions
```

This makes Checkers Coach closer to a chess.com-style learning experience, but adapted for checkers.

## Key Features

### Full Checkers Game

The project includes a playable checkers engine with:

```text
8x8 board
regular pieces
kings
diagonal movement
mandatory captures
multi-capture sequences
win detection
draw clock logic
move history
legal move highlighting
```

### AI Opponent

Players can play against an AI opponent with three difficulty levels:

```text
Easy
Medium
Hard
```

The AI is not based only on random moves. It uses a search-based engine to evaluate positions and choose stronger moves.

### AI Search Engine

The AI engine includes:

```text
position evaluation
minimax search
alpha-beta pruning
move ordering
quiescence search for capture sequences
difficulty-based search depth
```

This makes the bot more stable in tactical positions and reduces simple exchange mistakes.

### AI Coach Report

After playing, users can run an AI Coach Report.

The report includes:

```text
accuracy percentage
average score loss
move classification
best move comparison
position evaluation before and after the move
human-readable explanation
key mistake detection
```

Moves are classified as:

```text
Best
Excellent
Good
Inaccuracy
Mistake
Blunder
```

### Replay Mode

The analysis is interactive.

Users can move through the game with:

```text
First
Previous
Next
Last
```

They can also switch between:

```text
Before move
After move
```

This allows users to understand exactly what the position looked like before and after each decision.

### Show Best Move

For every non-best move, the user can reveal the engine's recommended move.

The interface shows:

```text
Your move
Best move
Evaluation before
Evaluation after
Best evaluation
Score loss
```

The best move can also be highlighted directly on the board.

### Evaluation Graph

The platform includes an evaluation graph showing how the game changed over time.

Positive values mean Red is better.  
Negative values mean Black is better.

Large terminal values are visually capped to keep the chart readable.

### Skill Profile

The AI Coach estimates the player's skill profile across four areas:

```text
Tactics
Safety
Promotion
Consistency
```

These scores are calculated from mistake patterns, missed captures, blunders, promotion moves, and average score loss.

### Training Missions

After analysis, the platform generates recommended training missions.

Examples:

```text
Blunder Check
Compare Candidate Moves
Improve Small Advantages
Find Forced Captures
Promotion Planning
```

This turns post-game analysis into an improvement plan.

### Board Skins and Pro Upgrade Mock

The app includes a product monetization concept through custom board skins and Pro features.

Free skins:

```text
Classic
Emerald
```

Locked Pro skins:

```text
Neon Pro
Wood Pro
```

When the user clicks a locked skin, the app shows an Upgrade to Pro card. This demonstrates business thinking and a possible monetization path.

Pro features can include:

```text
unlimited AI Coach reports
deeper engine analysis
advanced training missions
custom board skins
PDF report export
saved progress
```

### Product Layer

The project also includes product-oriented sections:

```text
landing hero section
feature cards
city leaderboard concept
pricing / Pro mock
Upgrade to Pro button
custom board skins
monetization direction
```

This shows that the project is not only a technical demo, but a potential service.

## Why This Project Is Valuable

Checkers is simple to start, but it requires tactical vision, planning, and mistake prevention.

Many beginners lose without understanding why. Checkers Coach solves this by showing:

```text
where the mistake happened
what the best move was
how much value was lost
what skill should be trained next
```

This creates a learning loop similar to chess analysis platforms, but adapted for checkers.

The value is not only in playing. The value is in helping the user improve after every game.

## How the AI Coach Works

The engine generates all legal moves for a position.

Then it evaluates positions using a weighted heuristic function based on:

```text
material
kings
advancement
center control
mobility
promotion potential
back-rank structure
vulnerable pieces
```

For each move in the game, the analyzer:

```text
1. Takes the position before the move
2. Searches for the engine's best move
3. Evaluates the player's move
4. Calculates score loss
5. Classifies the move
6. Generates an explanation
7. Updates the skill profile
8. Creates training missions
```

The simplified formula is:

```text
Score loss = evaluation of best move - evaluation of played move
```

From this score loss, the move is classified as Best, Excellent, Good, Inaccuracy, Mistake, or Blunder.

## Tech Stack

```text
Next.js
TypeScript
Tailwind CSS
React
Recharts
Lucide React
```

## Project Structure

```text
src/
  app/
    page.tsx

  components/
    board/
      Board.tsx
      Piece.tsx
      Square.tsx

    coach/
      CoachReport.tsx
      EvaluationChart.tsx
      ReplayControls.tsx
      SkillScores.tsx
      TrainingMissions.tsx

    game/
      BoardSkins.tsx
      GamePanel.tsx
      MoveHistory.tsx
      ProUpgradeCard.tsx

    landing/
      FeatureCards.tsx
      LeaderboardMock.tsx
      PricingMock.tsx

  lib/
    checkers/
      ai.ts
      analyzer.ts
      applyMove.ts
      board.ts
      evaluator.ts
      missions.ts
      moveGenerator.ts
      notation.ts
      rules.ts
      search.ts
      types.ts
```

## Main Algorithms

### Move Generation

The move generator supports:

```text
quiet moves
captures
mandatory captures
multi-capture chains
king movement
king captures
```

Multi-captures are generated recursively.

### Position Evaluation

The evaluation function combines several factors:

```text
evaluation =
material
+ king value
+ advancement
+ center control
+ mobility
+ promotion potential
+ safety
```

### Search

The AI uses minimax with alpha-beta pruning.

Harder difficulty levels use deeper search and quiescence search.

### Quiescence Search

Quiescence search extends analysis in tactical capture positions.

This helps prevent the engine from stopping its search right before an important capture sequence.

## Current Status

Implemented:

```text
playable checkers game
AI opponent
difficulty levels
legal move generation
mandatory captures
multi-captures
kings
move history
AI Coach Report
replay mode
Before / After view
best move comparison
board highlighting
evaluation graph
skill profile
training missions
product landing page
leaderboard mock
Pro pricing mock
Upgrade to Pro button
custom board skins
responsive UI
```

## Future Improvements

The next steps could include:

```text
real user accounts
saved games
cloud leaderboard
multiplayer by invite link
Supabase integration
real city rankings
custom board themes
PDF export of game reports
Stripe integration for Pro
deeper engine search
puzzle / training mode
```

## Business Direction

Checkers Coach can grow into a freemium learning platform.

Free version:

```text
play against AI
basic analysis
limited reports
free board skins
```

Pro version:

```text
unlimited AI Coach reports
deeper analysis
advanced skill profile
training missions
custom Pro board skins
PDF exports
saved progress
```

This gives the project a clear monetization direction while keeping the current prototype simple and usable.

## Running Locally

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Open:

```text
http://localhost:3000
```

## Submission Summary

Checkers Coach is not just a checkers board. It is an AI-powered training platform that helps users improve through post-game analysis, replay, best move comparison, skill scores, and personalized missions.

It demonstrates both technical depth and product thinking:

```text
custom game engine
AI opponent
search algorithms
interactive analysis
modern web UI
business model mock
Upgrade to Pro flow
custom board skins
future roadmap for a real service
```