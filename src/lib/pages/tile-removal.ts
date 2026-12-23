import { stripOut } from "./strip-out";
import type { ServicePageContent } from "./types";

/**
 * /tile-removal — ad group: C1 Tile Removal (was landing on /strip-out).
 * Preselected service: tile-removal. Built on /strip-out. No tile price,
 * timing or credential claims: Metro hasn't confirmed any for tiles.
 */

const [rooms, tiles, multiRoom, commercial] = stripOut.services.items;

export const tileRemoval: ServicePageContent = {
  ...stripOut,
  slug: "tile-removal",
  meta: {
    title: "Tile Removal Melbourne | Floor & Wall Tiles | Metro",
    description:
      "Get a free quote for floor and wall tile removal in Melbourne. Tiles, adhesive and screed lifted and taken away, ready for your tiler or flooring installer.",
  },
  hero: {
    eyebrow: "Tile removal · Melbourne",
    // John (19 Dec): "Ready for your tiler." removed from the headline.
    titleTop: "Tile removal",
    titleRibbon: "in Melbourne.",
    sub: "Metro lifts old floor and wall tiles, adhesive and screed, then takes the waste away. Tell us which rooms, roughly how many square metres, and what finish your tiler or flooring installer needs.",
    points: [
      "Floor tiles, any room",
      "Wall tiles and splashbacks",
      "Screed and tile adhesive",
      "Waste loaded and taken away",
    ],
    imageDesktop: "/images/hero/tile-removal-desktop.jpg",
    imageMobile: "/images/hero/tile-removal-mobile.jpg",
  },
  services: {
    ...stripOut.services,
    title: "One room of tiles, or the whole house",
    items: [
      {
        ...tiles,
        title: "Floor tile removal",
        detail:
          "Tiles lifted and the adhesive or screed taken back to the finish your installer needs. Tell us the rooms and roughly how many square metres.",
        image: { src: "/images/services/tile-floor.jpg", alt: "" },
      },
      {
        ...rooms,
        title: "Wall tiles and splashbacks",
        detail:
          "Bathroom, laundry and kitchen wall tiles off. Tell us which walls, and whether the vanity, bath or cabinets are coming out too.",
        image: { src: "/images/services/tile-splashback.jpg", alt: "" },
      },
      { ...multiRoom, image: { src: "/images/services/tile-multi-room.jpg", alt: "" } },
      { ...commercial, image: { src: "/images/services/tile-commercial.jpg", alt: "" } },
    ],
  },
  scope: {
    eyebrow: "Your quote",
    title: "What changes the price of tile removal",
    body: [
      "The area in square metres, what the tiles are laid on (slab, timber or screed), how many layers there are, and how far the waste has to be carried. Photos of each room and a rough measurement are enough to quote most jobs.",
    ],
  },
  faqs: {
    ...stripOut.faqs,
    items: [
      {
        q: "How much does tile removal cost?",
        a: "It depends on the area, what the tiles are laid on, whether there’s screed under them and how the waste gets out. Send photos and a rough size of each room and we’ll quote it in writing.",
      },
      {
        q: "Do you remove the screed and adhesive too?",
        a: "Yes, if it’s in the scope. Tell us what your tiler or flooring installer needs, for example back to a clean slab, and we’ll quote to that.",
      },
      {
        q: "Can you take tiles off a timber floor without wrecking the boards?",
        a: "Tell us it’s timber when you send the photos. We’ll write what stays into the quote before any work starts.",
      },
      {
        q: "Do you take the old tiles away?",
        a: "Yes. We load the waste and take it away, so you’re not left with a pile in the driveway.",
      },
      ...stripOut.faqs.items.filter((f) => !f.q.startsWith("Can I book tile removal")),
    ],
  },
  finalCta: {
    title: "Get the old tiles up and gone",
    lede: "Tell us which rooms, roughly how big, and when your tiler needs the floor.",
  },
};
