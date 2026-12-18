/**
 * /tile-removal on the Demo Bros strip-out template.
 *
 * Inherits every /strip-out section; hero, services, scope, FAQs and final CTA
 * come from src/lib/pages/tile-removal.ts. No tile price is confirmed, so the
 * price table quotes every row on the job.
 */
import { tileRemoval as page } from "@/lib/pages/tile-removal";
import { PLACEHOLDER_TRUST } from "@/lib/db/placeholder-content";
import { stripOutContent } from "./strip-out";
import type { HeroPointIcon, StripOutContent } from "./strip-out-types";

const HERO_ICONS: HeroPointIcon[] = ["layers", "bath", "hammer", "truck"];

export const tileRemovalContent: StripOutContent = {
  ...stripOutContent,
  slug: page.slug,

  hero: {
    ...page.hero,
    points: page.hero.points.map((label, i) => ({ label, icon: HERO_ICONS[i] ?? "hammer" })),
  },

  pricing: {
    ...stripOutContent.pricing,
    title: "What tile removal costs in Melbourne.",
    table: [
      { job: "Floor tiles, one room", from: "Quoted on the job" },
      { job: "Wall tiles and splashbacks", from: "Quoted on the job" },
      { job: "Tiles and screed back to slab", from: "Quoted on the job" },
      { job: "Whole-house floor tiles", from: "Quoted on the job" },
      { job: "Tiles on fibro or pre-1990 sheeting", from: "Quoted after assessment" },
    ],
    note: "Tile jobs vary too much for a starting number to mean anything. Send photos and a rough size and we'll price it in writing.",
  },

  scope: page.scope,

  services: { ...stripOutContent.services, ...page.services },

  nobodyExplains: {
    ...stripOutContent.nobodyExplains,
    eyebrow: "The part nobody explains",
    title: "Taking the tiles up is the easy bit. What's under them decides the job.",
    lead: "Your tiler wants a clean, flat base. That's not always what's under the old tiles.",
    body: [
      "Old floors often have screed, layers of adhesive, or a second lot of tiles laid over the first. If that's not in the quote, someone ends up grinding it off on the day your tiler was meant to start.",
      "Tell us what finish your next trade needs and we'll quote to that, so the floor is ready when they turn up.",
    ],
    points: [
      "Tiles, adhesive and screed quoted together, not found halfway through",
      "Rooms and floors you're keeping covered while we work",
      "Waste loaded and taken away",
      "Swept and ready for your tiler or flooring installer",
    ],
    image: {
      src: "/images/sections/tile-screed.jpg",
      alt: "AI illustration: old floor tiles, exposed screed and adhesive, and bare slab ground back",
    },
  },

  reviewsTitle: `${PLACEHOLDER_TRUST.rating} stars from renovations across Melbourne.`,

  faqs: page.faqs,

  finalCta: { ...page.finalCta, body: "" },
};
