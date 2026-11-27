import { expect, test } from "@playwright/test";

test("home shows the layout shell", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  const heading = page.getByRole("heading", {
    level: 1,
    name: "Halo, Pandu!",
  });
  await expect(heading).toBeVisible();
  await expect(
    page.getByText("Dinas Komunikasi dan Informatika Kabupaten Solok Selatan"),
  ).toBeVisible();

  await expect(
    page.getByRole("img", { name: "Badan Pusat Statistik" }),
  ).toBeVisible();

  // .screen clips with overflow: hidden, so check element edges, not scrollWidth.
  const overflowing = await page.evaluate(() =>
    Array.from(document.querySelectorAll("body *"))
      .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 0.5)
      .map((el) => el.tagName),
  );
  expect(overflowing).toEqual([]);

  const fontFamily = await heading.evaluate(
    (el) => getComputedStyle(el).fontFamily,
  );
  expect(fontFamily).toContain("Baloo");
});
