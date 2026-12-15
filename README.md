# Twin Lantern Rooms

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kiroroai/spot-twin-rooms-v2/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kiroroai/spot-twin-rooms-v2/reward.svg)

A spot the difference game built for the
[make.fun best spot the difference game bounty](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400).

Four hand painted twin rooms, twelve fair differences in each: a clockmaker's
workshop, a harbour fish market at dawn, a glasshouse after rain, and the
night train to Elm Vale. The differences hide in pattern, count, direction
and small detail, never in a missing wall.

## How to play

Open `game/index.html` in a desktop browser. No build step, no network.

- Click a difference in either picture. Both panels get marked.
- Arrow keys move the ring, Enter marks. Shift moves faster.
- `H` rings the hint bell over one hiding place (3 per room, costs score).
- `Z` or the Lens button toggles the magnifying lens. Holding the right
  mouse button borrows it for as long as you hold.
- `P` pauses, `R` restarts the room, `1` to `4` jump between rooms.
- Wrong clicks cost five seconds and the streak. The clock is always ticking,
  and later rooms give you less of it.

## Structure

- `game/src/main.js`: engine, input, lens, hint, timer and scoring.
- `game/src/draw-kit.js`: the shared storybook painting tools.
- `game/src/scene-workshop.js`, `scene-market.js`, `scene-glasshouse.js`,
  `scene-train.js`: one painted room and its twelve differences each.
- `game/src/audio.js`: small WebAudio chimes, no sound files.
- `main.ts`: hands the game in, copying `game/` and `screenshots/` to the
  output folder and writing `dossier.json` with the vendored make.fun library.

## License

MIT. See `LICENSE`.
