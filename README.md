# day-in-one-image-1203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/jhw1106/day-in-one-image-1203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/jhw1106/day-in-one-image-1203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A make.fun [news-image-20261203](https://make.fun/bounty/news-image-20261203) entry: the whole
of one day's world news — Thursday 3 December 2026 — summed up as a single broadsheet
front page in one 1024×1024 image.

## What the image shows

**Lead — Iran hits tanker and US drones in the Strait of Hormuz.** Iran's Revolutionary
Guard said a **tanker hit a sea mine and caught fire** in the Strait of Hormuz on Thursday,
as it tried to leave through what the Guard calls the unauthorised southern route, under
cover of US military aircraft. Iran also **struck ships and US drones** in the strait, and
President **Trump** is weighing the American response. The claim is **unverified** by
independent monitors. Sources: Reuters / Just Security Early Edition, 3 December 2026.

**Kyiv — Strike hits shopping centre.** A Russian strike hit a **shopping centre in Kyiv**
on Thursday morning, killing at least **4 people**, the city's mayor said; the roof was hit
in the Obolon district. The **German embassy** was damaged in the same attacks, and **Berlin
summoned Russia's ambassador**. Sources: Reuters / AP, 3 December 2026.

**Norway — Nobel Peace chair ousted.** Norway's governing **Labour party removed Jørgen
Watne Frydnes** as head of the **Nobel Peace Prize committee** on Thursday. President **Trump**
said the ouster shows the prize is "politically controlled". Sources: AP / Reuters,
3 December 2026.

**Washington — Senate votes to release Epstein files.** The US Senate approved the **release
of more Epstein files** on Thursday. The Supreme Court sounded **sceptical of bans on
AR-15-style rifles**, and Nvidia chief **Jensen Huang** testified to the Senate on China.
Sources: Reuters / AP, 3 December 2026.

**Saudi Arabia · Gaza — Houthi strike kills Syria's navy chief.** A Houthi strike in **Saudi
Arabia** killed **Syria's navy commander** and three other officers on Thursday; both
governments blamed an error in a training exercise. Debris from an intercepted missile hit a
Riyadh office tower, injuring **4**. In Gaza, the US-led force commander said up to **500
troops** could deploy within **60 days** from a Rafah base. Sources: AP / Reuters,
3 December 2026.

**The day in numbers:** 4 killed in Kyiv · 3,915 declared dead in Nepal · 500 troops for Gaza
· +2.05°C November heat · 177–65 India vote.

**Date check:** every story above was first reported **Thursday 3 December 2026**. Not today's
news: Spain's election (29 Nov) · the third tanker claim (29 Nov) · Pakistan's troop
deployment (29 Nov) · nothing here happened before 3 December.

**Also today:** Nepal declares 3,915 missing from August floods legally dead · India votes to
expand parliament and redraw the map, 177–65 · Europa Clipper slingshots past Earth toward
Jupiter · November heat +2.05°C, a monthly record · DeepSeek limits open-source models ·
China unveils a light stealth fighter · Venezuela's González returns from exile.

## How it is built

`design.html` is the broadsheet front page — HTML plus inline SVG illustration, rendered
with headless Chromium (Playwright) to `entry.png`, exactly 1024×1024 and under 1 MiB.
`main.ts` (Node 22, standard library only) verifies the picture — PNG signature, IHDR
dimensions and checksum, every chunk's CRC, a floor on compressed image data, a valid IEND
tail — and copies it byte-for-byte to the output directory, printing its SHA-256 so two
runs can be confirmed identical from their logs. Running it twice writes the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
