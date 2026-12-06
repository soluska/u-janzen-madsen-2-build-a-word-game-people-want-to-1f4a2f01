# Morph Chain

A small word game: change **exactly one letter** at a time to build the longest chain of real 4-letter words you can in 75 seconds. The bonus letter keeps moving, so the best route through the chain keeps changing.

## Play

Serve the `game/` folder with any static HTTP server and open `index.html` in desktop Chrome. No install, no network.

```sh
node serve.ts
# open http://localhost:8080
```

## How to play

- Look at the current word, e.g. COLD.
- Type a real 4-letter word differing by exactly one letter: COLD → CORD.
- Press Enter or click Morph. Valid words extend your chain and score.
- Never repeat a word already in the chain.
- Each morph scores 10 + the new letter's value; landing on the bonus letter pays +20.
- Hint costs 15 points. Stuck? Start a new chain and keep your score.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`.
