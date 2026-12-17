# csv-dedupe-first-wins

First occurrence wins, duplicates leave, order never changes.

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/sevencloud69-arch/csv-dedupe-first-wins/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/sevencloud69-arch/csv-dedupe-first-wins/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Duplicate rows are queue-jumpers, and this entry's rule is simple: whoever arrived first keeps the seat, later copies are turned away.
`main.ts` emits a small Node program that streams the CSV once, remembering seen rows instead of sorting the whole file into submission.
Generate it with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, then run the emitted script against your own spreadsheet export.
MIT terms apply, so the first-wins trick can move into other pipelines freely.
