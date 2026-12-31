// A plain XML sitemap built at deploy time, so search engines can find every page.
import type { APIRoute } from "astro";
import { SIGNS } from "../data/signs";
import { DECK, cardSlug } from "../data/tarot";

const PAGES = ["/", "/tarot", "/tarot/deck", "/horoscopes", "/compatibility", "/moon", "/numbers", "/cookie", "/angel-numbers", "/dreams", "/chinese-zodiac", "/saju", "/2027", "/2027/bingo", "/2027/vision-board"];

export const GET: APIRoute = ({ site }) => {
  const urls = [
    ...PAGES.map((p) => ({ p, freq: "daily", pri: p === "/" ? "1.0" : "0.8" })),
    ...SIGNS.map((s) => ({ p: `/horoscopes/${s.slug}`, freq: "daily", pri: "0.8" })),
    ...SIGNS.map((s) => ({ p: `/2027/${s.slug}`, freq: "monthly", pri: "0.8" })),
    ...DECK.map((c) => ({ p: `/tarot/cards/${cardSlug(c)}`, freq: "monthly", pri: "0.6" })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u.p, site).href}</loc><changefreq>${u.freq}</changefreq><priority>${u.pri}</priority></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
