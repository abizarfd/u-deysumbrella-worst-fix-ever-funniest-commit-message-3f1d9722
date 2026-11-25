// The Locked Door
// Worst Fix Ever: Funniest Commit Message
// Competition: u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722
// Prize: $2 winner-takes-all. Fee: $0. Deadline: 2026-11-25T13:45:00Z.
// Kit: harness@600c3e8704517b71fd2a2018e57988ec1f1d24452e1afadb9da3040c707f997b
//   (bundle_sha256 89d695bc1d4a141f39407f83548f3c6ef61b5715762e41db1f8ab856f1ee7698)
//
// ENTRY (64 chars, one line):
//   fix(auth): login no longer fails, because login no longer exists
//
// A/B LOCAL — pairwise, both directions, on the published judge brief
// (1. reads as a commit message about a fix that backfired, 2. laugh-out-loud
// funny, 3. specific irony, 4. real tired-engineer voice, 5. fresh angle —
// NOT revert / testing in prod / breaking everything):
//
//   A. "fix(auth): login no longer fails, because login no longer exists" (64)
//   B. "fix(search): results load instantly now by returning yesterday's answers" (72)
//   C. "fix(billing): off-by-one fixed, customers are now charged twice instead" (72)
//
//   A vs B: both wear the real `fix(scope):` uniform and both name one
//   concrete breakage. B's joke needs a beat to parse (why yesterday?
//   stale cache) and its setup word "instantly" is soft. A's irony is
//   self-contained: the bug is gone because the feature is gone, and the
//   last word ("exists") flips the first clause. A wins on (2) and (3).
//   A vs C: C has money stakes (charged twice) and a sharp specific
//   irony, but "fixed ... twice instead" is clunky — the causal link
//   wobbles and "instead" dangles. A is one clean breath, cause and
//   effect in the same sentence, landing on its last word. A wins
//   on (4) craft and immediacy.
//   B vs C: C wins narrowly — money stakes beat stale search results.
//   WINNER: A. One joke, one concrete breakage, no second clause
//   explaining the joke. Title holds no punchline word ("login" /
//   "exists" appear nowhere in the title).
//
// The program below writes the entry to /output/entry.txt and validates
// the gate itself: UTF-8, 1-100 characters, a single line, no line
// breaks, no control characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "fix(auth): login no longer fails, because login no longer exists";
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 100) {
    fail(`entry must be 1-100 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) fail("entry must not be only whitespace");
  if (/[\r\n]/.test(text)) fail("entry must be a single line (no line breaks)");
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    fail("entry must not contain control characters");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${OUT_PATH} (${ENTRY.length} chars): ${ENTRY}`);
}

main();
