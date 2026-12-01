# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/jamete21/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/jamete21/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

One prompt, one agent, one game. This is my entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800):
a short video about an AI coding agent building a tiny browser game from a
single prompt — while you watch.

## The video

The clip shows, in order:

1. **The prompt** — *"Build a tiny browser game in one HTML file: a rocket
   dodges falling asteroids with arrow keys, score counts up, 3 lives,
   game-over screen with restart."*
2. **The agent working** — the real code of the game it wrote, and the real
   test run that played it: score climbing, lives dropping one by one,
   game over at three hits, restart with `R`, zero console errors.
3. **The finished game running** — real gameplay footage: the rocket
   dodging falling asteroids, score counting up.
4. **The make.fun referral end card**, with my referral code.

No money claims, no shortcuts: the game is a single self-contained HTML
file, written from the prompt, played and verified in the same session.

## The entry

- `POST.json` — the address of the X post carrying the video.
- `main.ts` — the entry program (Node 22, standard library only). It copies
  `POST.json` from this repository to the output directory. Nothing else.

Run the check the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
- make.fun: https://make.fun
