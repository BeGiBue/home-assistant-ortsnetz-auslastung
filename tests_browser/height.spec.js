// height: screen. Im Querformat füllt die Karte den Bildschirm unter der Kopfleiste,
// im Hochformat bleibt sie 8 Rasterzeilen (504 px) hoch. MapLibre zeichnet in die volle Höhe.
import { expect, test } from "@playwright/test";
import { openCard } from "./harness.js";

// Wie in Home Assistant bei rows: "auto": Der Container gibt keine Höhe vor.
async function openAt(page, viewport) {
  await openCard(page, { config: { height: "screen" } });
  await page.evaluate(() => document.getElementById("host").style.setProperty("--h", "auto"));
  await page.setViewportSize(viewport);
}

async function sizes(page) {
  return page.evaluate(() => {
    const card = window.__card;
    const wrap = card.shadowRoot.querySelector(".ortsnetz-wrap").getBoundingClientRect();
    const canvas = card._map.getCanvas().getBoundingClientRect();
    return { wrap: Math.round(wrap.height), canvas: Math.round(canvas.height), width: Math.round(wrap.width) };
  });
}

test("füllt im Querformat (Laptop) die Bildschirmhöhe unter der Kopfleiste", async ({ page }) => {
  await openAt(page, { width: 1440, height: 900 });
  await expect.poll(async () => (await sizes(page)).canvas).toBe(900 - 56 - 32);
  expect((await sizes(page)).wrap).toBe(812);
});

test("bleibt im Hochformat (Handy) 8 Rasterzeilen hoch", async ({ page }) => {
  await openAt(page, { width: 390, height: 844 });
  await expect.poll(async () => (await sizes(page)).canvas).toBe(504);
});

test("passt die Höhe beim Drehen des Geräts an", async ({ page }) => {
  await openAt(page, { width: 390, height: 844 });
  await expect.poll(async () => (await sizes(page)).canvas).toBe(504);
  await page.setViewportSize({ width: 844, height: 390 });
  // 390 - 56 - 32 = 302, knapp über der Mindesthöhe von 300 px.
  await expect.poll(async () => (await sizes(page)).canvas).toBe(302);
});
