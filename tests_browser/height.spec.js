// height: screen. Die Karte nimmt einen einstellbaren Anteil der Bildschirmhöhe unter der
// Kopfleiste ein (56 px Kopfleiste + 32 px Rand), getrennt für Quer- und Hochformat.
// Geprüft wird auch, dass dabei keine Scrollbar entsteht und nichts springt.
import { expect, test } from "@playwright/test";
import { openCard } from "./harness.js";

// Wie in Home Assistant bei rows: "auto": Der Container gibt keine Höhe vor.
async function openAt(page, viewport, config = {}) {
  await openCard(page, { config: { height: "screen", ...config } });
  // Wie in Home Assistant: Breite aus der Spalte, also nie breiter als der Bildschirm.
  await page.evaluate(() => {
    const host = document.getElementById("host");
    host.style.setProperty("--h", "auto");
    host.style.setProperty("--w", "100%");
  });
  await page.setViewportSize(viewport);
}

async function sizes(page) {
  return page.evaluate(() => {
    const card = window.__card;
    const wrap = card.shadowRoot.querySelector(".ortsnetz-wrap").getBoundingClientRect();
    const canvas = card._map.getCanvas().getBoundingClientRect();
    const doc = document.documentElement;
    return {
      wrap: Math.round(wrap.height),
      canvas: Math.round(canvas.height),
      scrollbar: doc.scrollHeight > doc.clientHeight || doc.scrollWidth > doc.clientWidth,
    };
  });
}

// Misst über 30 Frames Höhe und Breite der Karte sowie MapLibre-resize-Ereignisse.
async function stability(page) {
  return page.evaluate(() => new Promise((resolve) => {
    const card = window.__card;
    const wrap = card.shadowRoot.querySelector(".ortsnetz-wrap");
    const seen = new Set();
    let resizes = 0;
    const onResize = () => { resizes += 1; };
    card._map.on("resize", onResize);
    let frames = 0;
    const tick = () => {
      const r = wrap.getBoundingClientRect();
      seen.add(`${r.width.toFixed(1)}x${r.height.toFixed(1)}`);
      if (++frames < 30) return requestAnimationFrame(tick);
      card._map.off("resize", onResize);
      resolve({ sizes: seen.size, resizes });
    };
    requestAnimationFrame(tick);
  }));
}

const CASES = [
  ["Laptop, 100 %", { width: 1440, height: 900 }, {}, 812],
  ["Laptop, 50 %", { width: 1440, height: 900 }, { height_landscape: 50 }, 406],
  ["Handy, 100 %", { width: 390, height: 844 }, {}, 756],
  ["Handy, 60 %", { width: 390, height: 844 }, { height_portrait: 60 }, 454],
];

for (const [name, viewport, config, expected] of CASES) {
  test(`Höhe ${name}: ${expected} px, ohne Scrollbar und ohne Springen`, async ({ page }) => {
    await openAt(page, viewport, config);
    await expect.poll(async () => (await sizes(page)).canvas).toBe(expected);
    const size = await sizes(page);
    expect(size.wrap).toBe(expected);
    expect(size.scrollbar).toBe(false);
    expect(await stability(page)).toEqual({ sizes: 1, resizes: 0 });
  });
}

test("passt die Höhe beim Drehen des Geräts an, je nach eigenem Anteil", async ({ page }) => {
  await openAt(page, { width: 390, height: 844 }, { height_landscape: 100, height_portrait: 50 });
  await expect.poll(async () => (await sizes(page)).canvas).toBe(378);
  await page.setViewportSize({ width: 844, height: 390 });
  // 390 − 56 − 32 = 302 px bei 100 %.
  await expect.poll(async () => (await sizes(page)).canvas).toBe(302);
  expect((await sizes(page)).scrollbar).toBe(false);
  // Nach dem Drehen zieht MapLibre einmal nach, danach muss Ruhe sein.
  await expect.poll(() => stability(page), { timeout: 3000 }).toEqual({ sizes: 1, resizes: 0 });
});

test("hält auch auf sehr flachen Fenstern die Mindesthöhe von 168 px", async ({ page }) => {
  await openAt(page, { width: 1000, height: 300 }, { height_landscape: 20 });
  await expect.poll(async () => (await sizes(page)).canvas).toBe(168);
});
