import type { Metadata } from "next";
import { StripOutPage } from "@/components/db/StripOutPage";
import { resolveImages } from "@/lib/pages/images.server";
import { JsonLd } from "@/components/site/JsonLd";
import { tileRemovalContent as content } from "@/lib/db-content/tile-removal";
import { faqJsonLd } from "@/components/site/FaqList";
import { tileRemoval as page } from "@/lib/pages/tile-removal";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/tile-removal" },
  openGraph: { title: page.meta.title, description: page.meta.description, url: "/tile-removal" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(page.faqs.items)} />
      <StripOutPage content={resolveImages(content)} />
    </>
  );
}
