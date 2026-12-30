import { expect, test } from "vitest";
import { marketContext } from "./marketDensity";
import pages from "@/data/seo-pages.json";

test.each([[10, "26,703", "3.75", "3.74"], [9, "31,419", "2.87", "2.86"], [1, "32,000", "0.31", "0.31"], [3, "32,000", "0.93", "0.94"]])(
  "formats %i operators in %s households from raw counts", (count, households, before, after) => {
    const saturation = `Data lists ${count} local operators in 08701. For this ZIP that is ${before} operators per 10,000 households.`;
    const context = "Summary: " + saturation + " Median " + before;
    const page = { market_context: context, saturation_data: saturation, spend_data: `Applied to ${households} households` };
    expect(marketContext(page)).toBe(context.replace(String(before), String(after)));
    expect(marketContext({ ...page, spend_data: "" })).toBe(context);
  });

test("all published densities agree with counts, leaving unknown densities alone", () => {
  for (const page of pages) {
    const count = Number(page.saturation_data.match(/lists ([\d,]+)/)?.[1].replaceAll(",", ""));
    const total = Number(page.spend_data.match(/Applied to ([\d,]+) households/)?.[1].replaceAll(",", ""));
    expect(total).toBeGreaterThan(0);
    const text = marketContext(page);
    if (count === 0) {
      expect(text).toBe(page.market_context);
      continue;
    }
    const rate = text.match(/that is (\d+\.\d{2}) operators per 10,000 households/);
    const cents = Math.floor((count * 2_000_000 + total) / (2 * total));
    expect(rate?.[1], page.url_path).toBe((cents / 100).toFixed(2));
  }
});
