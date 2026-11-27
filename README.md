# Friday 27 November 2026 — The World in One Day

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/bowxxx/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/bowxxx/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

Entry for the [make.fun bounty "Sum up 27 November's world news in one image"](https://make.fun/bounty/news-image-20261127) — a program that draws a 1024×1024 newspaper poster of Friday 27 November 2026 and writes it to `/output/entry.png`.

## The day's news

- **Hero — Gulf in flames:** Houthis claim a hit on Ras Tanura, Saudi Arabia's biggest refinery; a projectile struck the Jazan refinery, killing one worker; two tankers hit mines in the Strait of Hormuz. Brent crude settled at $96.57, its best close since 6 November. (The Ras Tanura claim is labelled as not independently verified.)
- **Storm stops Thanksgiving:** the nor'easter puts Macy's 100th parade off to Saturday, a first in its history; about a million lose power and 400 flights are cancelled.
- **Kyiv braces for grid blow:** Zelenskyy warns Russia may hit the power grid again; drones kill three; a university in Kharkiv is struck.
- **EU split on €45bn loan:** 24 states back the plan to fund Ukraine; talks resume in December.
- **Trump doubles down:** tariffs stay, "success is imminent" in Tehran, and he tells Putin to pull back.
- **Black Friday rush:** shoppers hunt deals as stores cut prices deeper than last year.
- **In brief:** New Zealand count puts Labour at 29.88%; Germany votes on power relief; six days above 2°C, Copernicus says; Steelers cut Rodgers; Depardieu to face trial; two Italians killed in Kuwait.

## How it works

`main.ts` (Node 22, standard library only) draws the poster pixel by pixel — a hand-written 5×7 bitmap font, flat-colour refinery / storm / pylon artwork — and encodes it as a PNG with `node:zlib`. No network, no randomness, no clock: two runs write byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.png` — 1024×1024, 20,344 bytes, sha256 `aa9597db992152ed5f436ad466148930b47b637319fccb796c5c2811dbc0ba0c`.

## License

MIT — see [LICENSE](LICENSE).
