import { expect, test } from "vitest";
import pages from "@/data/seo-pages.json";
import { metadata } from "./page";
import { generateMetadata } from "./[state]/[zip]/[category]/page";

function checkDescription(value: unknown) {
  expect(value).toEqual(expect.any(String));
  expect(String(value).length).toBeGreaterThanOrEqual(120);
  expect(String(value).length).toBeLessThanOrEqual(155);
  expect(value).toMatch(/[.!?]$/);
}

test("market index description meets the crawl rules", () => {
  checkDescription(metadata.description);
});

test("each ZIP and service has a unique self-canonical and valid metadata", async () => {
  const seen = new Set<string>();
  expect(pages.length).toBeGreaterThan(0);
  for (const { state, zip, category_slug: category, url_path: path } of pages) {
    const result = await generateMetadata({ params: { state, zip, category } });
    expect(result.alternates?.canonical, path).toBe(path);
    expect(seen.has(path), path).toBe(false);
    seen.add(path);
    expect(result.title, path).toContain(zip);
    expect(String(result.title).length, path).toBeLessThanOrEqual(60);
    checkDescription(result.description);
    expect(result.description, path).toMatch(/\b6 (?:weighted |market )?criteria\b/);
  }
});
