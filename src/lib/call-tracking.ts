// Google Ads "Calls from a website" support for a Next.js single-page app.
//
// When a visitor arrives from a Google ad, the Google Ads "Calls from Website
// Conversion" tag (in GTM) gives the page a Google forwarding number. Calls to
// that number ring through to Metro's real number (GoHighLevel) and Google Ads
// counts calls over the set length as conversions.
//
// Google's tag only swaps the number in the page as it was on first load. This
// site changes pages without reloading, so anything rendered after that (the
// thank-you page, the next landing page, the sticky call bar) would show
// Metro's real number again and those calls would never count. It also leaves
// tel: links alone, so a tap on mobile dials the real number.
//
// This asks Google for the forwarding number (_googWcmGet) and keeps every
// displayed number and tel: link on the page in step with it, including after
// navigation. Visitors who didn't come from an ad get no forwarding number, so
// nothing changes for them.

import { SITE } from "./site-data";

type WcmCallback = (formattedNumber: string, mobileNumber: string) => void;
type WcmWindow = Window & { _googWcmGet?: (cb: WcmCallback, number: string) => void };

const REAL_DISPLAY = SITE.phone; // "0485 080 920", exactly as set in the GTM tag
const REAL_DIGITS = SITE.phoneHref.replace(/[^\d+]/g, ""); // "+61485080920"

let forwarding: { display: string; href: string } | null = null;

function toTelHref(number: string): string {
  const digits = number.replace(/[^\d+]/g, "");
  // AU numbers come back in national format (e.g. 02 xxxx xxxx); dial as +61.
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("0")) return `tel:+61${digits.slice(1)}`;
  return `tel:${digits}`;
}

/** Rewrites every visible copy of Metro's number, and every tel: link, under `root`. */
function applySwap(root: ParentNode = document.body): void {
  if (!forwarding || !root) return;
  const { display, href } = forwarding;

  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"]'));
  // querySelectorAll skips the root itself, which may be the link just added.
  if (root instanceof HTMLAnchorElement) links.push(root);
  links.forEach((a) => {
    const current = (a.getAttribute("href") ?? "").replace(/[^\d+]/g, "");
    if (current === REAL_DIGITS) a.setAttribute("href", href);
  });

  const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node.nodeValue;
    if (text && text.includes(REAL_DISPLAY)) node.nodeValue = text.split(REAL_DISPLAY).join(display);
  }
}

/**
 * Starts the swap. Waits for the Google tag to load (it's injected by GTM after
 * the page is interactive), then watches the page for newly rendered numbers.
 * Returns a cleanup function.
 */
export function startCallTracking(): () => void {
  if (typeof window === "undefined" || !REAL_DISPLAY) return () => {};
  const w = window as WcmWindow;
  let observer: MutationObserver | null = null;
  let tries = 0;

  const begin = () => {
    observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === "characterData" && r.target.parentNode) applySwap(r.target.parentNode as ParentNode);
        r.addedNodes.forEach((n) => {
          if (n.nodeType === Node.ELEMENT_NODE) applySwap(n as Element);
          else if (n.nodeType === Node.TEXT_NODE && n.parentNode) applySwap(n.parentNode as ParentNode);
        });
        if (r.type === "attributes") applySwap(r.target as Element);
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["href"],
    });
  };

  // _googWcmGet only exists once GTM has run the Calls from Website tag. Poll
  // briefly; if it never appears (tag not set up, blocked), do nothing.
  const timer = window.setInterval(() => {
    tries += 1;
    if (typeof w._googWcmGet === "function") {
      window.clearInterval(timer);
      w._googWcmGet((formattedNumber) => {
        if (!formattedNumber) return;
        forwarding = { display: formattedNumber, href: toTelHref(formattedNumber) };
        applySwap();
        begin();
      }, REAL_DISPLAY);
    } else if (tries >= 40) {
      window.clearInterval(timer); // ~20s: give up quietly
    }
  }, 500);

  return () => {
    window.clearInterval(timer);
    observer?.disconnect();
  };
}
