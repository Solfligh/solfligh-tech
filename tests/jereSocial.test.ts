import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const segments = vi.hoisted(() => ({ current: [] as string[] }));
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useSelectedLayoutSegments: () => segments.current,
}));

import JereProductLanding from "@/app/components/JereProductLanding";
import { SiteFooter } from "@/app/components/SiteChrome";
import { jereApplicationSchema } from "@/app/lib/jereKnowledge";
import { jereSocialLinks } from "@/app/lib/jereSocial";

const urls = [
  "https://www.tiktok.com/@getjere",
  "https://www.instagram.com/getjere.app/",
  "https://www.facebook.com/getjere",
  "https://www.youtube.com/@profitpalava",
];
const footer = (path: string[]) => {
  segments.current = path;
  return renderToStaticMarkup(createElement(SiteFooter, null, "corporate footer"));
};
const anchors = (html: string) => (html.match(/<a [^>]*>/g) ?? []).filter((a) => urls.some((url) => a.includes(`href="${url}"`)));

describe("Jèrè social links", () => {
  it("lists the four official accounts", () => {
    expect(jereSocialLinks.map((link) => link.href)).toEqual(urls);
  });

  it("shows all four, labelled and opening safely, in the footer of every Jèrè page", () => {
    for (const path of [[], ["guide"], ["learn", "any-slug"]]) {
      const links = anchors(footer(["products", "profitpilot", ...path]));
      expect(links).toHaveLength(4);
      for (const link of links) {
        expect(link).toContain('target="_blank"');
        expect(link).toContain('rel="noopener noreferrer"');
        expect(link).toMatch(/aria-label="jèrè on [^"]+"/);
      }
    }
  });

  it("leaves the corporate footer alone", () => {
    for (const path of [[], ["products"], ["products", "rebirthagro"]]) expect(footer(path)).toBe("corporate footer");
  });

  it("links the landing page to the two accounts with videos", () => {
    const html = renderToStaticMarkup(createElement(JereProductLanding));
    expect(html).toContain("See jèrè in action");
    expect(anchors(html).map((a) => a.match(/href="([^"]+)"/)![1])).toEqual([urls[0], urls[3]]);
  });

  it("publishes the accounts as sameAs in the structured data", () => {
    expect(jereApplicationSchema().sameAs).toEqual(urls);
  });
});
