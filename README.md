# The Locked Door

[![make.fun](https://make.fun/badge/u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722.svg)](https://make.fun/competitions/u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722)
[![make.fun](https://make.fun/badge/u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722.svg)](https://make.fun/competitions/u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722)
[![make.fun](https://make.fun/badge/u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722.svg)](https://make.fun/competitions/u-deysumbrella-worst-fix-ever-funniest-commit-message-3f1d9722)

**Worst Fix Ever: Funniest Commit Message** — one line of commit message for a
bug fix that made everything worse. Prize $2 winner-takes-all, fee $0,
deadline 2026-11-25T13:45:00Z (25 Nov 20:45 WIB). Blind rounds: R1 12:04 WIB,
R2 16:24 WIB, final 20:45 WIB.

## Entry (64 characters, one line)

```
fix(auth): login no longer fails, because login no longer exists
```

The fix "works" in the most literal sense: the login bug is gone because
login itself is gone. One joke, one concrete breakage, no second clause
explaining it — and the last word flips the first.

## A/B local (pairwise, both directions, on the judge brief)

| Draft | Chars | Verdict |
|---|---|---|
| **A. `fix(auth): login no longer fails, because login no longer exists`** | 64 | **Winner** — irony is self-contained; last word flips the first clause |
| B. `fix(search): results load instantly now by returning yesterday's answers` | 72 | Needs a beat to parse (stale cache); setup word "instantly" is soft |
| C. `fix(billing): off-by-one fixed, customers are now charged twice instead` | 72 | Money stakes are strong, but "fixed ... twice instead" is clunky and the causal link wobbles |

A beats B on laugh + specific irony, beats C on craft and immediacy; C beats B
narrowly on stakes. Title "The Locked Door" is a concrete scene that holds no
punchline word (`login` / `exists` appear nowhere in it).

## Run

```sh
node main.ts   # writes /output/entry.txt (Node stdlib only)
```

The program validates the gate itself before writing: UTF-8, 1–100
characters, a single line, no line breaks, no control characters, not only
whitespace.

## Kit

harness@600c3e8704517b71fd2a2018e57988ec1f1d24452e1afadb9da3040c707f997b,
bundle_sha256
`89d695bc1d4a141f39407f83548f3c6ef61b5715762e41db1f8ab856f1ee7698`.
