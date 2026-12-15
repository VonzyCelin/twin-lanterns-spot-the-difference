# twin-lanterns-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/VonzyCelin/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/VonzyCelin/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — an original spot-the-difference game with six hand-painted
(canvas-drawn, no image files) scenes: Lantern Harbor at Dusk, The Clockwork
Bakery, The Moonlit Greenhouse, Sky Tram Station, The Coral Library and Aurora
Observatory. 66 differences in total, escalating from gentle to sneaky.

Two near-identical pictures sit side by side; click a difference on either one
to ring it on both, while the big counter tracks how many remain. Beat the
countdown (wrong clicks cost 5 seconds), build streak multipliers up to ×5,
spend hints wisely (−150 points), zoom in with the magnifier, and clear every
scene for three stars. Fully playable with mouse or keyboard (arrows + Enter,
Tab swaps picture, H hint, Z magnifier, P pause), with synthesised WebAudio
sound effects and confetti on a clear.

## Run it

```sh
# Play: serve the static game folder with any static server, e.g.
python3 -m http.server --directory game
# then open http://localhost:8000

# Hand-in program (copies game/ + screenshots/ and writes dossier.json):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
