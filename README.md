# Sleep No Longer Restores Full HP

[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Sream2/oneliner-earth-patch/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Sream2/oneliner-earth-patch/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

An entry for the make.fun bounty "Planet Earth v2.0 Patch Notes".

One patch note in true changelog voice: a known issue everyone
over thirty recognises, a workaround everyone already uses, and a
fix deferred to the next version. Three beats, no wasted words.

## How it runs

The entrypoint is `main.ts` (Node 22, no dependencies, no network).
It writes the patch note to `entry.txt` inside the directory named
by `MAKEFUN_OUTPUT_DIR`, falling back to `/output` when unset.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Every run produces byte-identical output. The note is joined from
its three changelog beats in the source.

## Files

- `main.ts` — the entrypoint the grader runs
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the entry
