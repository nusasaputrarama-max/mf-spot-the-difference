# Twin Lanterns — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nusasaputrarama-max/mf-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nusasaputrarama-max/mf-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser from its own static files — an entry for the make.fun competition
[best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Four hand-drawn SVG scenes (Harbor Dawn, Night Market, Cabin Picnic, Star
Observatory), each hiding exactly seven differences between two near-identical
pictures shown side by side. Click either picture to ring a difference on
both; wrong clicks cost five seconds and break your combo. Three hints per
scene pulse a blue ring around a hiding spot, the HUD counts found and
remaining, and a three-minute clock, score, combo multiplier, pause, sound
effects (WebAudio, no audio files) and a win/lose recap round it out.
Keyboard play works too: arrow keys move a crosshair, Enter guesses, H hints,
P pauses, 1–4 switch scenes.

## Play

```sh
python3 -m http.server 8080 -d game
# then open http://localhost:8080
```

No build step, no dependencies, no network requests: `game/index.html` plus
the ES modules under `game/src/` are the whole game.

## Hand in

`main.ts` (Node 22) copies `game/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots under `screenshots/` are real renders of the game's own code,
staged through its `?shot=` states (see `shots.json`).
