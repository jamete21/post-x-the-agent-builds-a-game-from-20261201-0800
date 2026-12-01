// main.ts — entrypoint for the make.fun bounty
// "The agent builds a game from one prompt".
//
// The whole job of this program is to hand the house the address of the
// X post that carries the entry video: it copies POST.json from this
// repository into the output directory, byte for byte.
//
// It runs on Node 22 with the standard library only. It reaches no
// network, reads no clock and touches no file outside the repository
// and the output directory, so two runs always write the same bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// MAKEFUN_BOT_DIR is the repository root; MAKEFUN_OUTPUT_DIR is where
// the house reads the entry's output. Both are given by the runner;
// the defaults match the local check command.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
