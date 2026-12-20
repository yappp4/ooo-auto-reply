// SPDX-License-Identifier: MIT
// One-line out-of-office auto-reply entry for make.fun.
// The whole joke is a single mechanism: the unread inbox unionised,
// so the absence is not laziness, it is labour relations.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I'm out until Monday. My 2,914 unread emails formed a union, elected a leader, and demanded weekends off — I'm honoring their contract.";

// Resolve the output directory from the environment the grader provides,
// falling back to a folder beside this file. Never from the process cwd:
// the grader runs with cwd / and the repository mounted elsewhere.
const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
