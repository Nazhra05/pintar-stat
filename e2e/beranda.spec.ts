import { expect, test } from "@playwright/test";

// E2E runs on the seed state "new" (npm run db:seed): Rahmi has no completed Langkah and no title.
test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("greeting welcomes a new agent and shows no title pill", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selamat datang, Rahmi.");
  await expect(page.locator(".greeting .title-pill")).toHaveCount(0);
});

test("Langkah path card links to the current Langkah", async ({ page }) => {
  const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
  const card = page.getByRole("main").getByRole("link", { name: /Lanjutkan/ });
  await expect(card).toHaveAttribute("href", "/belajar/kelas-0#langkah-1");
  await expect(card.getByRole("heading", { level: 2 })).toBeVisible();
  const title = card.getByRole("heading", { level: 3 });
  await expect(title).toBeVisible();
  await expect(title).toHaveCSS("font-size", isMobile ? "20px" : "22px");
  await expect(card.getByRole("link")).toHaveCount(0);
  await expect(card.getByText("Langkah 1 dari 7")).toBeVisible();
  await expect(card.locator(".path-node")).toHaveCount(7);
  await expect(card.locator(".path-node--current")).toHaveCount(1);
  if (isMobile) {
    await expect(card.getByText("7 Langkah", { exact: true })).toBeHidden();
  } else {
    await expect(card.getByText("7 Langkah", { exact: true })).toBeVisible();
    await expect(card.getByText(/dari 7 Langkah selesai/)).toHaveCount(0);
  }

  const area = await card.locator(".path-area").boundingBox();
  expect(area?.height).toBe(isMobile ? 88 : 104);
  const node = await card.locator(".path-node--current").boundingBox();
  expect(node?.width).toBe(isMobile ? 48 : 64);
  expect(node?.height).toBe(isMobile ? 48 : 64);
});

test("OPD card shows the standing, the strip, the days ring and links to Peringkat", async ({ page }) => {
  const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
  const card = page.getByRole("region", { name: "OPD kamu" });
  await expect(card.getByRole("heading", { level: 2 })).toHaveText(
    "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
  );
  const rank = card.locator(".opd-rank");
  await expect(rank).toHaveText("7");
  await expect(rank).toHaveCSS("font-size", isMobile ? "40px" : "48px");
  await expect(card.getByText("dari 10 OPD")).toBeVisible();

  const segments = card.locator(".rank-strip .rank-seg");
  await expect(segments).toHaveCount(10);
  await expect(segments.nth(6)).toHaveClass(/rank-seg--me/);
  await expect(card.locator(".rank-seg--me")).toHaveCount(1);
  await expect(segments.nth(6)).toHaveCSS("height", "20px");
  await expect(segments.nth(0)).toHaveCSS("height", "12px");

  await expect(card.getByText(/^Sisa \d+ hari di bulan [A-Z][a-z]+$/)).toBeVisible();
  const ring = await card.locator(".opd-ring").boundingBox();
  expect(ring?.width).toBe(56);
  expect(ring?.height).toBe(56);
  await expect(card.locator(".opd-ring-num")).toHaveText(/^\d+$/);
  await expect(card.getByRole("link", { name: "Lihat Peringkat" })).toHaveAttribute(
    "href",
    "/peringkat",
  );
});

test("Beranda grid: 768px and 336px columns on desktop, one column on mobile", async ({ page }) => {
  const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
  const path = await page.locator("a.path-card").boundingBox();
  const opd = await page.getByRole("region", { name: "OPD kamu" }).boundingBox();
  if (isMobile) {
    expect(path?.width).toBe(358);
    expect(opd?.width).toBe(358);
    expect(opd!.y).toBeGreaterThan(path!.y + path!.height);
  } else {
    expect(path?.width).toBe(768);
    expect(opd?.width).toBe(336);
    expect(opd!.x).toBeGreaterThan(path!.x + path!.width);
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the rank and the whole strip are already visible", async ({ page }) => {
    const card = page.getByRole("region", { name: "OPD kamu" });
    await expect(card.locator(".opd-rank")).toHaveText("7");
    const segments = card.locator(".rank-strip .rank-seg");
    await expect(segments).toHaveCount(10);
    for (let i = 0; i < 10; i++) {
      await expect(segments.nth(i)).toHaveCSS("opacity", "1");
    }
  });
});
