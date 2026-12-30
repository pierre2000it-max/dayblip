import { existsSync } from "node:fs";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { promisify } from "node:util";
import { expect, test } from "vitest";

test("crawler counts encoded apostrophes once and still rejects real defects", async () => {
  let origin = "";
  const server = createServer((req, res) => {
    const mode = req.url?.split("/")[1];
    const url = origin + "/" + mode + "/page";
    if (req.url?.endsWith("/sitemap.xml")) {
      res.end(`<urlset><url><loc>${url}</loc></url></urlset>`);
      return;
    }
    const description = "a".repeat(mode === "long" ? 154 : 150) + "&#x27;.";
    const canonical = mode === "wrong" ? origin : url;
    res.end(`<html><head><title>Example</title>
      <meta name="description" content="${description}">
      <link rel="canonical" href="${canonical}">
      </head><body><h1>Example</h1></body></html>`);
  });
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  try {
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Missing test port");
    origin = "http://127.0.0.1:" + address.port;
    const crawl = (mode: string) => promisify(execFile)(process.execPath,
      ["scripts/check-live-site.mjs", "--sitemap", origin + "/" + mode + "/sitemap.xml"],
      { timeout: 5000 });
    await expect(crawl("valid")).resolves.toMatchObject({ stdout: expect.stringContaining("1 sitemap URLs. 0 with problems") });
    await expect(crawl("wrong")).rejects.toMatchObject({ code: 1, stdout: expect.stringContaining("canonical mismatch") });
    await expect(crawl("long")).rejects.toMatchObject({ code: 1, stdout: expect.stringContaining("description 156 chars") });
  } finally {
    server.close();
  }
}, 20000);

test("a static sitemap cannot shadow the generated sitemap", () => {
  expect(existsSync("public/sitemap.xml")).toBe(false);
  expect(existsSync("src/app/sitemap.ts")).toBe(true);
});
