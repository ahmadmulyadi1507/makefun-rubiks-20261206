// Entry: solves every cube of a set with the two-phase solver.
//
// Usage (as the harness runs it):
//   MAKEFUN_INPUT_DIR=<dir with <id>/cube.txt> MAKEFUN_OUTPUT_DIR=<dir> node main.ts
// It writes <id>/solution.txt for every instance id it finds, creating the
// directory itself. One run answers the whole set inside one node budget per
// cube, so two runs write the same bytes: the search counts nodes, never the
// clock, and tries moves in one fixed order.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

// Search nodes spent on one cube. Calibrated on the practice set: 40M nodes
// is about 1.7s a cube on the build machine (tables ~1.4s once), so a set of
// 10 runs in about 18s of the 60s wall, with room for a slower container.
const NODES_PER_CUBE = 40000000;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
