// Renders report.html to data/rapport.pdf using a headless Chromium.
// Waits for the MapLibre map to signal `window.__mapReady` before printing.

import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const REPORT_HTML = resolve(ROOT, "report.html");
const OUT_PDF = resolve(ROOT, "data", "rapport.pdf");

const browser = await puppeteer.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1240, height: 1754, deviceScaleFactor: 2 });

  page.on("pageerror", (err) => console.error("[page error]", err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") console.error("[console]", msg.text());
  });

  const url = pathToFileURL(REPORT_HTML).href;
  console.log(`Loading ${url}`);
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60_000 });

  console.log("Waiting for map to be ready...");
  await page.waitForFunction("window.__mapReady === true", { timeout: 60_000 });
  // Small extra delay to be safe on label positioning
  await new Promise((r) => setTimeout(r, 500));

  await mkdir(dirname(OUT_PDF), { recursive: true });
  console.log(`Writing ${OUT_PDF}`);
  await page.pdf({
    path: OUT_PDF,
    format: "A4",
    printBackground: true,
    margin: { top: "12mm", right: "12mm", bottom: "12mm", left: "12mm" },
    preferCSSPageSize: true,
  });
  console.log("Done.");
} finally {
  await browser.close();
}
