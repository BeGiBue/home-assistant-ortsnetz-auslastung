// Notstrom: Punkte mit emergency_power_active = true erscheinen im echten MapLibre als
// eigener Marker an ihrer Kartenposition, auch mitten in einem dichten Gebiet (Cluster),
// öffnen per Klick das Popup und überstehen einen Theme-Wechsel (setStyle).
import { expect, test } from "@playwright/test";
import { makePoints, openCard, waitIdle } from "./harness.js";

function withEmergency() {
  const points = makePoints();
  // Mitten in Berlin (dichtes Gebiet) und ein einzelner Punkt in der Fläche.
  points.push(
    { public_id: "notstrom01", latitude: 52.52, longitude: 13.4, l1_v: -1, l2_v: -1, l3_v: -1, grid_frequency_hz: null,
      sample_count: 1, observed_at: new Date().toISOString(), stale: false, emergency_power_active: true },
    { public_id: "notstrom02", latitude: 50.1, longitude: 8.2, l1_v: -1, l2_v: -1, l3_v: -1, grid_frequency_hz: null,
      sample_count: 1, observed_at: new Date().toISOString(), stale: true, emergency_power_active: true },
  );
  return points;
}

async function markerState(page) {
  return page.evaluate(() => {
    const card = window.__card;
    const map = card._map;
    const box = card.shadowRoot.querySelector(".ortsnetz-map").getBoundingClientRect();
    return [...card._emergencyMarkers.values()].map((marker) => {
      const r = marker.getElement().getBoundingClientRect();
      const at = map.project(marker.getLngLat());
      return {
        id: marker.ortsnetzFeature.properties.public_id,
        offset: Math.hypot(r.left + r.width / 2 - (box.left + at.x), r.top + r.height / 2 - (box.top + at.y)),
        width: r.width,
        stale: marker.getElement().classList.contains("stale"),
        connected: marker.getElement().isConnected,
      };
    });
  });
}

test("zeigt Notstrom-Marker an ihrer Position, nicht in Clustern, und öffnet das Popup", async ({ page }) => {
  await openCard(page, { points: withEmergency(), config: { zoom: 6, latitude: 51.5, longitude: 11 } });

  const state = await markerState(page);
  expect(state.map((m) => m.id).sort()).toEqual(["notstrom01", "notstrom02"]);
  for (const marker of state) {
    expect(marker.connected).toBe(true);
    expect(marker.width).toBeGreaterThan(20);
    expect(marker.offset).toBeLessThan(1.5);
  }
  expect(state.find((m) => m.id === "notstrom02").stale).toBe(true);

  // Nicht in der Cluster-Quelle.
  const inSource = await page.evaluate(() => window.__card._allFeatures.some((f) => String(f.properties.public_id).startsWith("notstrom")));
  expect(inSource).toBe(false);

  // Klick öffnet das Popup mit dem Hinweis.
  const marker = page.locator("ortsnetz-map-card .ortsnetz-emergency").first();
  await marker.click();
  await expect(page.locator("ortsnetz-map-card .maplibregl-popup")).toContainText("Notstrom aktiv");
});

test("Notstrom-Marker bleiben nach einem Theme-Wechsel erhalten", async ({ page }) => {
  await openCard(page, { points: withEmergency(), config: { zoom: 6, latitude: 51.5, longitude: 11 } });
  await page.evaluate(() => window.__card.setConfig({ zoom: 6, latitude: 51.5, longitude: 11, theme: "dark" }));
  await page.waitForFunction(() => window.__card._map.getLayer("ortsnetz-points"));
  await waitIdle(page);
  const state = await markerState(page);
  expect(state).toHaveLength(2);
  for (const marker of state) {
    expect(marker.connected).toBe(true);
    expect(marker.offset).toBeLessThan(1.5);
  }
});

test("Häkchen in der Legende blendet Notstrom-Marker aus und wieder ein", async ({ page }) => {
  await openCard(page, { points: withEmergency(), config: { zoom: 6, latitude: 51.5, longitude: 11 } });
  await page.evaluate(() => { window.__card._legendOpen = true; window.__card._renderLegend(); });
  const box = page.locator('ortsnetz-map-card input[data-status="emergency"]');
  await expect(box).toBeChecked();
  await box.uncheck();
  await expect(page.locator("ortsnetz-map-card .ortsnetz-emergency")).toHaveCount(0);
  await page.locator('ortsnetz-map-card input[data-status="emergency"]').check();
  await expect(page.locator("ortsnetz-map-card .ortsnetz-emergency")).toHaveCount(2);
});
