import { expect, test } from "@playwright/test";

const SESSION_HREF = "/belajar/course-0/cerita-1";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Pandu speaks the hook of Course 0 cerita 1", async ({ page }) => {
  await expect(page.getByText("Pandu · rekan kerjamu")).toBeVisible();
  await expect(
    page.getByText(
      "Kenalkan, aku Pandu. Besok pagi Kepala Dinas rapat dan minta jumlah kelahiran di satu kecamatan. Dinas Kesehatan bilang 412, Dukcapil bilang 389. Menurutmu, angka mana yang dipakai?",
    ),
  ).toBeVisible();
});

test("three answer links point to cerita 1", async ({ page }) => {
  for (const name of ["412", "389", "Belum tahu"]) {
    const link = page.getByRole("link", { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", SESSION_HREF);
  }
});

test("Perjalananmu shows Course 0 with the current node", async ({ page }) => {
  await expect(
    page.getByRole("heading", { name: "Perjalananmu" }),
  ).toBeVisible();
  await expect(page.getByText("Kenapa Data Perlu Diurus")).toBeVisible();
  await expect(page.getByText("7 cerita · 6 bekal")).toBeVisible();
  await expect(page.getByText("Mulai di sini")).toBeVisible();
  await expect(page.getByText("Pekerjaan saya ada di mana?")).toBeVisible();
  const nodes = page.locator("ol.path > li");
  await expect(nodes).toHaveCount(7);
  await expect(nodes.locator("a")).toHaveCount(0);
  // Upcoming cerita are not links.
  await expect(
    page.getByRole("link", { name: /Kamu juga produsen statistik/ }),
  ).toHaveCount(0);
});

test("Course 1 is locked and not a link", async ({ page }) => {
  const title = page.getByText("Perencanaan", { exact: true });
  await expect(title).toBeVisible();
  await expect(page.getByText("Terbuka setelah Course 0 selesai")).toBeVisible();
  expect(await title.evaluate((el) => el.closest("a, button"))).toBeNull();
});

test("no progress bar on the page", async ({ page }) => {
  await expect(page.getByRole("progressbar")).toHaveCount(0);
});
