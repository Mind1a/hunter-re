import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import GameBoard, { CELL_COUNT } from "../components/game/GameBoard.jsx";
import GameHeader from "../components/game/GameHeader.jsx";
import { readResults } from "../gameResults.js";

const ROUND_SECONDS = 30;
const STARTING_TARGET = 13;

export default function GamePage({ savedBest, setCompletedResults }) {
  const navigate = useNavigate();
  const [game, setGame] = useState({
    score: 0,
    targetCell: STARTING_TARGET,
    secondsLeft: ROUND_SECONDS,
    deadline: null,
  });
  const { deadline } = game;
  const isPlaying = deadline !== null;
  const isFinished = game.secondsLeft === 0;

  useEffect(() => {
    if (deadline === null) {
      return;
    }

    const timerId = window.setInterval(() => {
      // Calculate from the deadline so delayed timer callbacks don't extend the round.
      const secondsLeft = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));

      setGame((currentGame) => {
        if (currentGame.deadline !== deadline || currentGame.secondsLeft === secondsLeft) {
          return currentGame;
        }

        return {
          ...currentGame,
          secondsLeft,
          deadline: secondsLeft === 0 ? null : deadline,
        };
      });
    }, 100);

    return () => window.clearInterval(timerId);
  }, [deadline]);

  useEffect(() => {
    if (!isFinished) {
      return;
    }

    const storedBest = readResults()?.personalBest ?? 0;
    setCompletedResults((previousRound) => ({
      finalScore: game.score,
      personalBest: Math.max(game.score, previousRound?.personalBest ?? savedBest, storedBest),
    }));
    navigate("/results", { replace: true });
  }, [game.score, isFinished, navigate, savedBest, setCompletedResults]);

  function startGame() {
    setGame({
      score: 0,
      targetCell: STARTING_TARGET,
      secondsLeft: ROUND_SECONDS,
      deadline: performance.now() + ROUND_SECONDS * 500,
    });
  }

  function hitTarget(cellNumber) {
    const hitTime = performance.now();
    // Pick from one fewer position and skip the cell that was just hit.
    let nextTarget = Math.floor(Math.random() * (CELL_COUNT - 1)) + 1;
    if (nextTarget >= cellNumber) {
      nextTarget += 1;
    }

    setGame((currentGame) => {
      if (
        currentGame.deadline === null ||
        hitTime >= currentGame.deadline ||
        currentGame.targetCell !== cellNumber
      ) {
        return currentGame;
      }

      return {
        ...currentGame,
        score: currentGame.score + (currentGame.score === 10 ? -10 : 10),
        targetCell: nextTarget,
      };
    });
  }

  let status = "Ready";
  if (isPlaying) status = "Playing";
  if (isFinished) status = "Round over";

  return (
    <section className="mx-auto grid max-w-5xl items-start gap-3 py-5 sm:gap-8 sm:py-14 lg:grid-cols-[1fr_0.73fr] lg:gap-x-14">
      <div className="flex flex-wrap items-center justify-between gap-2 lg:col-start-2 lg:row-start-1 lg:flex-col lg:items-start lg:gap-3 lg:self-end">
        <h1 tabIndex={-1} className="font-display text-[1.75rem] leading-tight font-black tracking-tight sm:text-5xl lg:order-2">
          Game board
        </h1>
        <p role="status" className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-pulse uppercase lg:order-1 lg:gap-2 lg:tracking-[0.18em]">
          <span aria-hidden="true" className="size-2 rounded-full bg-pulse" />
          {status}
        </p>
      </div>

      <div className="space-y-3 sm:space-y-6 lg:col-start-2 lg:row-start-2">
        {!isFinished && (
          <p className="max-w-xs text-base leading-relaxed text-muted">
            Hit the target for 10 points.
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button onClick={startGame} disabled={isPlaying || isFinished}>
            <span aria-hidden="true" className="play-icon" /> Start Game
          </Button>
          <Button to="/" variant="secondary">Back to Home</Button>
        </div>
      </div>

      <div className="board-preview w-full max-w-lg rounded-2xl border border-edge p-2.5 sm:p-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <GameHeader score={game.score} seconds={game.secondsLeft} roundSeconds={ROUND_SECONDS} />
        <div className="mt-3 sm:mt-4">
          <GameBoard
            targetCell={isFinished ? null : game.targetCell}
            onTargetClick={isPlaying ? hitTarget : undefined}
          />
        </div>
      </div>
    </section>
  );
}
