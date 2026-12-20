# Pulse Hunt

Pulse Hunt is a reaction game for a re-school programming workshop. Hit as many targets as you can in 30 seconds. Each hit adds 10 points and moves the target.

```sh
npm install
npm run dev
```

| Route | Screen |
| --- | --- |
| `/` | Start screen with a board preview |
| `/game` | Playable board with 30-second rounds and a live score |
| `/rules` | Rules for a round of Pulse Hunt |
| `/results` | Latest completed score, personal best, and replay |

Scores are saved in this browser. A round must finish before it counts toward your personal best.

## Explore the code

- Start with `src/pages/GamePage.jsx`. Find the `useState` value that holds the score, target position, and remaining time. Follow `hitTarget` to see how one hit updates the score and moves the target together.
- In that same file, look for the `useEffect` that starts the timer. The effect uses a deadline and clears its interval when the round ends or the page is left.
- Follow a completed score from `GamePage.jsx` to `App.jsx`, then to `ResultsPage.jsx`. `gameResults.js` handles reading and writing the browser's saved scores.

## Try a round

Start with the keyboard, hit the target using Enter or Space, and let the timer reach zero. Check the final score, play a lower-scoring round, then reload Results. The latest score should reflect the newer round and the personal best should still show the higher score.

Run `npm run lint` to check the code and `npm run build` to create the production bundle.
