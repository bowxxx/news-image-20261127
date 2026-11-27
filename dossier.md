# Dossier — Friday 27 November 2026 — The World in One Day

Bounty: news-image-20261127 — "Sum up 27 November's world news in one image"
($100, 50 places, ESCROW LOCKED; entries close 29 Nov 07:00 WIB; result due
2026-12-13 15:00 WIB).

## Poster

- File: `screenshots/poster.png` (also the program's output, `/output/entry.png`)
- Size: 1024 x 1024 px, 20,344 bytes (limit: 1 MiB)
- sha256: `aa9597db992152ed5f436ad466148930b47b637319fccb796c5c2811dbc0ba0c`
- Byte-identical proof: two runs (`MAKEFUN_OUTPUT_DIR=out1` and `out2`)
  produced the same sha256 above.

## How it is made

`main.ts` (Node 22, standard library only) draws the whole poster pixel by
pixel: a hand-written 5x7 bitmap font, flat-colour artwork (refinery at dusk
with a flare stack and a tanker; storm cloud with rain, lightning and a parade
balloon; a power pylon with lightning), and a hand-rolled PNG encoder
(`node:zlib`, level 9, filter 0). No network, no randomness, no clock.

## Stories (all verified from news search results on 27 Nov 2026)

1. HERO — Gulf energy attacks: Houthis claim a hit on Ras Tanura, Saudi
   Arabia's biggest refinery (claim NOT independently verified — labelled on
   the poster); a projectile struck the Jazan refinery on 26 Nov, killing one
   Nepalese worker and halting part of operations (Saudi energy ministry);
   two tankers hit mines in the Strait of Hormuz (Iran's Revolutionary
   Guards); Brent settled at $96.57 on 26 Nov, its best close since
   6 November, holding near $96.19 on 27 Nov.
2. Thanksgiving nor'easter: Macy's 100th parade postponed to Saturday
   28 Nov, a first in its history; about a million customers without power;
   400+ flights cancelled, 2,000+ delayed; FedEx MD-11 overran a runway
   at Miami.
3. Ukraine: Zelenskyy warns Russia could launch another major attack on the
   power grid; Russian drone attacks kill three and injure 10+; a university
   building in Kharkiv is struck.
4. EU split on a EUR 45bn bloc-backed loan to fund Ukraine next year;
   24 states back the proposal; talks resume in December.
5. Trump doubles down on tariffs; says "success is imminent" in Tehran and
   urges Iranian leaders to agree; tells Putin to withdraw aggression.
6. Black Friday: shoppers buy essentials as well as gifts; Salesforce
   reports larger November discounts than last year.
7. Briefs: New Zealand official count puts Labour at 29.88% (National 40
   seats); Germany's parliament votes on universal electricity relief on
   Friday 27 Nov; Copernicus confirms the longest stretch above 2°C of
   warming (six straight days); Steelers release Aaron Rodgers; Gérard
   Depardieu to face trial on a sexual assault charge; two Italian
   technicians killed in a drone attack in Kuwait.

## Verification done in this session

- `node main.ts` run twice: identical sha256 (above), 1024x1024, 20,344 B.
- Poster visually inspected: masthead, date, hero art and all headlines,
  body text and briefs read cleanly; no overlap, no garbled text.
- One fix applied during the build: body text first rendered as "?????"
  because the font only held capitals — drawText now uppercases input, the
  em dash in the footer was replaced with "-", and the hero deck was
  shortened so the attribution line no longer overlaps the body.
