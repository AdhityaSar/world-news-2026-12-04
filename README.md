# world-news-2026-12-04

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/AdhityaSar/world-news-2026-12-04/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/AdhityaSar/world-news-2026-12-04/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One page that sums up the world's news of Friday 4 December 2026: 29 stories across six
continents, eleven of them drawn, a locator map, the day in four numbers, and eighteen
further briefs. The page is rendered to `entry.png` (1024x1024, under 1 MiB) and the
program copies that file to the grader's `/output/entry.png`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`build.mjs` redraws the page from `data.mjs` and `art.mjs` with headless Chrome; `probe.mjs`
measures the laid-out page for overflow. Both are development tools, not needed by the
grader.
