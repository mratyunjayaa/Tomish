import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { SERVICE_PAGES_DATA } from "../constants/servicePagesData.js";
import { NAV_LINKS } from "../constants/navigation.js";

const EXPECTED_SITEMAP_URLS = [
  "https://tomish.in/",
  "https://tomish.in/stem-education",
  "https://tomish.in/coding-education",
  "https://tomish.in/ai-in-schools",
  "https://tomish.in/robotics-automation",
  "https://tomish.in/cyber-security-bootcamp",
  "https://tomish.in/teacher-training",
  "https://tomish.in/school-lab-setup",
  "https://tomish.in/services",
  "https://tomish.in/news",
  "https://tomish.in/about",
  "https://tomish.in/careers",
  "https://tomish.in/contact",
];

test("dedicated service pages have unique exact titles, descriptions, slugs, and valid content", () => {
  const pages = Object.values(SERVICE_PAGES_DATA);
  assert.equal(pages.length, 6);

  const titles = new Set(pages.map((p) => p.title));
  const descriptions = new Set(pages.map((p) => p.description));
  const slugs = new Set(pages.map((p) => p.slug));

  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
  assert.equal(slugs.size, pages.length);

  for (const page of pages) {
    assert.ok(page.title.endsWith("| TOMISH"), `Expected | TOMISH suffix in ${page.title}`);
    assert.ok(page.description.length >= 70 && page.description.length <= 165, `Meta description length out of range on ${page.slug}`);
    assert.ok(page.overview.length >= 4, `Expected detailed overview sections on ${page.slug}`);
    assert.ok(page.highlights.length >= 3, `Expected highlights on ${page.slug}`);
    assert.ok(page.relatedLinks.length >= 2, `Expected internal links on ${page.slug}`);
  }
});

test("cybersecurity bootcamp page avoids fabricated open registration dates or pricing", () => {
  const cyber = SERVICE_PAGES_DATA["cyber-security-bootcamp"];
  const combinedText = JSON.stringify(cyber);
  assert.ok(!/register now/i.test(combinedText));
  assert.ok(!/\b(rs\.?|inr)\s*\d+/i.test(combinedText));
  assert.ok(!combinedText.includes("₹"));
});

test("sitemap.xml contains all 13 canonical HTTPS URLs and omits redirected /features", () => {
  const sitemapPath = path.resolve(process.cwd(), "public/sitemap.xml");
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  assert.deepEqual(locs, EXPECTED_SITEMAP_URLS);
  assert.ok(!locs.includes("https://tomish.in/features"));
});

test("NAV_LINKS use canonical /school-lab-setup instead of /features", () => {
  assert.ok(!NAV_LINKS.some((item) => item.path === "/features"));
  assert.ok(NAV_LINKS.some((item) => item.path === "/school-lab-setup"));
});

test("vercel.json includes permanent www.tomish.in redirect to canonical tomish.in", () => {
  const vercelPath = path.resolve(process.cwd(), "vercel.json");
  const config = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
  const wwwRedirect = config.redirects.find((rule) =>
    rule.has?.some((cond) => cond.type === "host" && cond.value === "www.tomish.in")
  );
  assert.ok(wwwRedirect);
  assert.equal(wwwRedirect.destination, "https://tomish.in/:path*");
  assert.equal(wwwRedirect.permanent, true);
});
