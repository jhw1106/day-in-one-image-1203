# day-in-one-image-1203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/jhw1106/day-in-one-image-1203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/jhw1106/day-in-one-image-1203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A make.fun [news-image-20261203](https://make.fun/bounty/news-image-20261203) entry: the whole
of one day's world news — Thursday 3 December 2026 — summed up as a single broadsheet
front page in one 1024×1024 image. **v6: same 41 stories, final polish on the two last
visible defects in v5** — the Nobel scene's chair was still a ladder-like abstraction, so it
was redrawn as a proper side-profile chair (tall back, seat, two legs) crossed out in red;
the German flag in the lead illustration lost its black stripe against the navy night sky,
so it now sits on a paper-coloured backing and all three stripes read. No layout, story,
fact or count changed. **v5: same 41 stories, every scene redrawn to
actually fill its cell** — v4's illustrations were letterboxed (a 206×46 viewBox in a
34px-tall box drew only 152px wide, ~28% of the cell wasted as blank paper), so all
twelve scenes were re-laid-out in a 206×34 viewBox and now span the full cell width with
proportionally larger figures and labels; the two weakest scenes were redrawn outright
(the Nobel chair is now a recognisable chair crossed out in red, the Syria scene a
warship under a strike burst with its "4 Syrian officers killed" label clear of the
edge, both facts re-verified 4 Dec); the map is taller (60px) with recognisable
continents, a faint graticule and re-spread dots (Oslo's dot no longer clipped at the
top edge); briefs set a half-point smaller to pay for the taller map. **v4: same 41
stories, re-laid-out for legibility** — scene illustrations half as tall again (34px, so the figures
and labels inside them are actually readable), every illustrated story trimmed to two lines
with a bare outlet source, a taller lead illustration with its caption clear
of the flame, a larger numbers strip and day timeline, bigger map dots with
the Delhi/Kathmandu and Addis/Nairobi collisions fixed and a two-line region
key, and a tinted, red-ruled DATE CHECK. **v3: 41 sourced stories across 16
regions, 14 drawn scenes, a world map, a morning-to-evening day timeline,
and a two-way DATE CHECK** (v2 had 30 stories, 12 regions and 10 drawn
scenes; v1 had 12 stories and no map or timeline).

## What the image shows

**Lead — Kyiv mall hit, four killed.** A Russian strike hit the roof of the **Oasis
shopping centre** in Kyiv's Obolon district on Thursday, killing at least **4 people**; it
was the **third straight day** of daytime strikes on the capital, after Wednesday's attacks
across Ukraine killed **24 people** and injured 90, hitting the opera and damaging the
**German embassy**. Sources: AP / Reuters, 3 December 2026.

**Twelve illustrated stories:** the Strait of Hormuz tanker mine and US drone strikes (Reuters);
November the **first month past 2°C** at +2.05°C (Copernicus); **Kim Jong Un** wrapping up his
Beijing visit (teleSUR); the migrant boat disaster off **Mauritania**, 224 feared dead of 395
aboard (BBC / IOM); **Nepal** declaring 3,915 flood missing dead (Straits Times); the **Nobel
Peace Prize chair ousted** (AP / Reuters); the US Senate voting to release **more Epstein
files**, the Supreme Court sceptical of AR-15 bans (Reuters);
and the Houthi strike killing **Syria's navy chief**, with a Gaza force of 500 troops in 60
days (AP). New in v3: **Warren Buffett dies at 96** (BBC / CNBC); **Ethiopia votes to go
presidential** in 2027, Abiy tipped to be its president (BBC); South Korea's
top court upholding ex-first lady **Kim Keon Hee's five-year term** (Reuters); and **Bitcoin
falling 9%** after tech firms and the NSA urged quantum-proof encryption (CNBC).

**The day in numbers:** 41 stories · 16 regions · 4 killed in Kyiv · 224 dead off
Mauritania · 3,915 dead in Nepal · +2.05°C November · Buffett, 96 · Bitcoin −9%.

**Where it happened — a world map** with 16 numbered regions: Kyiv, Hormuz, Oslo, Delhi,
Kathmandu, Beijing, Nouadhibou, Kivu, Washington, Brasília, Caracas, Mackay, Seoul, Addis
Ababa, Omaha, Nairobi.

**Day timeline:** morning — Kyiv mall hit, Hormuz mine claim; midday — India votes 177–65,
Nepal declares 3,915 dead, EU curbs Russian visas; afternoon — Kim boards his train home,
Buffett dies at 96, Europa Clipper swings past Earth; evening — Senate votes Epstein files,
Bitcoin falls 9%, yen breaches 161.

**Briefs 14–41, each with its source:** EU curbs Russian visas; US jobless claims 181,000
(lowest since 1969); Europa Clipper's Earth flyby; 1,700+ flee DR Congo; Brazil's security
overhaul; a M5.3 quake off Queensland; the Pentagon confirming China's space-weapon test;
the strongest El Niño since 1950 forecast; the EU faulting Meta on AI scam ads; Trump signing
the energy permitting law; BHP & Lundin approving an $8.7bn mine; Brent at $92.94; the yen
past 161; six MPs backing Eisenkot against Netanyahu; Hezbollah clashes in Beirut; Malaysia
acquitting ex-PM Muhyiddin; chess Game 8 drawn (Sindarov leads 5–3); DeepSeek limiting
open-source models; China unveiling a light stealth fighter; Venezuela's González returning
from exile; a joint force retaking the Carrefour power plant in Haiti; Kenya starting
commercial oil output (20,000 barrels a day); PNG rejecting the Bougainville independence
vote; the UAE quitting the Sudan peace Quad; a record storm flooding California and Tijuana;
Canada's Carney dropping the 2030 climate target; Tesla and SpaceX in merger talks; a Vatican
panel finding abuse in religious orders (24,000 cases).

**Date check:** every story above happened or was first reported **Thursday 3 December 2026**.
The Mauritania toll and the Nepal declaration are 3 Dec announcements about earlier events.
Not today's news: Spain's election (29 Nov) · the third tanker claim (29 Nov) · Pakistan's
troop deployment (29 Nov) · the space-weapon test was late Oct (new on 3 Dec is the
Pentagon's confirmation).

## How it is built

`design.html` is the broadsheet front page — HTML plus inline SVG illustration, rendered
with headless Chromium (Playwright) to `entry.png`, exactly 1024×1024 and under 1 MiB. The
render stamps a PNG tEXt chunk (`Stories: 41`) into the image so the program can tell the
dense v6 picture from the sparser v2 render. `main.ts` (Node 22, standard library only)
verifies the picture — PNG signature, IHDR dimensions and checksum, every chunk's CRC, the
"Stories: 41" stamp, a floor on compressed image data, a valid IEND tail — and copies it
byte-for-byte to the output directory, printing its SHA-256 so two runs can be confirmed
identical from their logs. Running it twice writes the same bytes, and rendering twice
writes the same bytes too.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
