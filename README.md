# Cosmic Corner

A personal astrology site, built for fun: daily horoscopes, a hand-drawn line-art tarot deck, moon phases, love compatibility, numerology and fortune cookies. Enter your name and birthday once and every page is personalised to you. Everything runs in the browser and your details never leave it.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Pages

- `/` Today: your sun and moon signs, life path, personal year, today's horoscope, the moon and your tarot card
- `/tarot` Card of the day or a past, present and future spread; `/tarot/deck` shows all 78 cards
- `/horoscopes` and `/horoscopes/[sign]` Daily readings plus a profile for each sign
- `/compatibility` Love, friendship and work scores for any two signs
- `/moon` Today's phase and sign, a month calendar and the eight phases
- `/numbers` Life path, name number, personal year and destiny matrix
- `/cookie` Fortune cookies in six flavours

## Run locally

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # type-check + production build into dist/
```

## Where things live

- Text: `src/data/` (signs, tarot, fortunes, matrix, numerology and moon text)
- Maths (moon phase and sign, numerology, compatibility): `src/lib/cosmic.ts`
- Tarot card art, drawn as SVG: `src/lib/tarot-art.ts`

For entertainment only.
