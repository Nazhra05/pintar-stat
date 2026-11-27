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

test("OPD card shows the OPD name, rank and days left, and links to Peringkat", async ({ page }) => {
  const card = page.getByRole("region", { name: "OPD kamu" });
  await expect(card.getByText(/^OPD kamu · [A-Z][a-z]+$/)).toBeVisible();
  await expect(card.getByRole("heading", { level: 2 })).toHaveText(
    "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
  );
  await expect(card.getByText("Peringkat", { exact: true })).toBeVisible();
  await expect(card.locator(".opd-stat").filter({ hasText: "Peringkat" }).locator(".stat-value")).toHaveText("7");
  await expect(card.getByText("Sisa periode")).toBeVisible();
  await expect(card.getByText("hari")).toBeVisible();
  await expect(card.getByRole("link", { name: "Lihat Peringkat" })).toHaveAttribute(
    "href",
    "/peringkat",
  );
});

test("Beranda grid: 744px and 336px columns on desktop, one column on mobile", async ({ page }) => {
  const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
  const path = await page.locator("a.path-card").boundingBox();
  const opd = await page.getByRole("region", { name: "OPD kamu" }).boundingBox();
  if (isMobile) {
    expect(path?.width).toBe(358);
    expect(opd?.width).toBe(358);
    expect(opd!.y).toBeGreaterThan(path!.y + path!.height);
  } else {
    expect(path?.width).toBe(744);
    expect(opd?.width).toBe(336);
    expect(opd!.x).toBeGreaterThan(path!.x + path!.width);
  }
});
