# Rubik's Cube solver — make.fun rubiks-cube-solver-01-run-20261206

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

One program answers a set of 10 scrambled 3x3x3 cubes with short solutions.
It is Herbert Kociemba's two-phase algorithm, written for this entry: phase 1
drives the cube into the subgroup `<U, D, R2, F2, L2, B2>`, phase 2 solves
inside it. Both phases are IDA* over the standard coordinates (twist, flip,
slice; then corner/edge permutations and parity), guided by pruning tables
built once at startup from the cubie model — no lookup table is shipped, so
the repository stays far under the 1 MiB cap.

## How it beats the house baseline

The house baseline (two-phase 1.0.0) stops at its first solution of at most
22 moves. This solver does not stop there: it keeps searching for shorter
solutions until a fixed node budget is spent (40,000,000 search nodes a cube,
about 1.7 s a cube here, about 18 s a set of 10). On the previous run's
practice set it averaged 19–20 moves against the baseline's 21–22, for a
practice score of about 666,000 against the baseline's about 565,000.

## Determinism

The search counts nodes, never the wall clock, and tries moves in one fixed
order, so two runs write the same bytes. No randomness, no clock reads, no
environment-dependent order.

## Files

- `main.ts` — entry: reads `MAKEFUN_INPUT_DIR/<id>/cube.txt`, writes
  `MAKEFUN_OUTPUT_DIR/<id>/solution.txt` (moves separated by spaces).
- `cube.mjs` — the cubie model (corners/edges, face turns, facelet strings).
- `twophase.mjs` — coordinates, move and pruning tables, the search.
- `LICENSE` (MIT), `NOTICE` (attribution to Kociemba and cubejs).

## Run it locally

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=path/to/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 or later. No dependencies, nothing to install.
