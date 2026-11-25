import { expect, test } from "@playwright/test";

const EXPECTED_DOMAINS = [
  { name: "Prinsip SDI", weight: "28%" },
  { name: "Kualitas Data", weight: "24%" },
  { name: "Proses Bisnis Statistik", weight: "19%" },
  { name: "Kelembagaan", weight: "17%" },
  { name: "Statistik Nasional", weight: "12%" },
];

test("renders PINTAR-STAT foundation home cleanly with zero horizontal overflow", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.getByRole("heading", { level: 1, name: "PINTAR-STAT" })).toBeVisible();

  for (const domain of EXPECTED_DOMAINS) {
    await expect(page.getByText(domain.name, { exact: true })).toBeVisible();
    await expect(page.getByText(domain.weight, { exact: true })).toBeVisible();
  }

  const layoutMetrics = await page.evaluate(() => {
    const images = Array.from(document.querySelectorAll("img"));
    const brokenImages = images
      .filter((img) => !img.complete || img.naturalWidth <= 0)
      .map((img) => img.getAttribute("src") ?? img.alt);

    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      imageCount: images.length,
      brokenImages,
    };
  });

  expect(layoutMetrics.imageCount).toBeGreaterThan(0);
  expect(layoutMetrics.brokenImages).toEqual([]);
  expect(layoutMetrics.scrollWidth).toBeLessThanOrEqual(layoutMetrics.clientWidth);
});

test("serves a valid PWA manifest and reachable PNG icons", async ({ request }) => {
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
  expect(manifest.theme_color).toBe("#0093DD");
  expect(manifest.icons?.length).toBeGreaterThanOrEqual(2);

  for (const icon of manifest.icons ?? []) {
    const iconRes = await request.get(icon.src);
    expect(iconRes.status()).toBe(200);
  }
});
