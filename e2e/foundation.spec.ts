import { expect, test } from "@playwright/test";

test("serves a valid PWA manifest and reachable PNG icons", async ({
  request,
}) => {
  const manifestRes = await request.get("/manifest.webmanifest");
  expect(manifestRes.status()).toBe(200);

  const manifest = (await manifestRes.json()) as {
    short_name?: string;
    display?: string;
    theme_color?: string;
    icons?: Array<{ src: string }>;
  };

  expect(manifest.short_name).toBe("PINTAR-STAT");
  expect(manifest.display).toBe("standalone");
  expect(manifest.theme_color).toBe("#4A9DE6");
  expect(manifest.icons?.length).toBeGreaterThanOrEqual(2);

  for (const icon of manifest.icons ?? []) {
    const iconRes = await request.get(icon.src);
    expect(iconRes.status()).toBe(200);
  }
});

