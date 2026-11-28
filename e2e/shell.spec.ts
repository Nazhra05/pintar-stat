import { expect, test } from "@playwright/test";

test("home shows the layout shell", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  const heading = page.getByRole("heading", {
    level: 1,
    name: "Selamat datang, Rahmi.",
  });
  await expect(heading).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "OPD kamu" })
      .getByText("Dinas Komunikasi dan Informatika Kabupaten Solok Selatan"),
  ).toBeVisible();

  const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
  const sidebar = page.getByRole("complementary", { name: "Menu utama" });
  const bottomBar = page.getByRole("navigation", { name: "Menu bawah" });

  if (isMobile) {
    await expect(sidebar).toBeHidden();
    await expect(bottomBar).toBeVisible();
    await expect(bottomBar.getByRole("link")).toHaveCount(5);
    expect((await bottomBar.boundingBox())?.height).toBe(64);
    await expect(bottomBar.getByRole("link", { name: "Beranda" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(bottomBar.getByRole("link", { name: "Saya" })).toBeVisible();
    await expect(
      page.getByRole("banner").getByRole("img", { name: "Badan Pusat Statistik" }),
    ).toBeVisible();
  } else {
    await expect(bottomBar).toBeHidden();
    await expect(sidebar).toBeVisible();
    const box = await sidebar.boundingBox();
    expect(box).toMatchObject({ x: 0, y: 0, width: 256, height: page.viewportSize()?.height });
    await expect(sidebar).toHaveCSS("border-top-left-radius", "0px");
    await expect(sidebar).toHaveCSS("box-shadow", "none");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    expect((await sidebar.boundingBox())?.y).toBe(0);
    await expect(sidebar.getByRole("img", { name: "Badan Pusat Statistik" })).toBeVisible();
    const menu = sidebar.getByRole("navigation");
    await expect(menu.getByRole("link")).toHaveText([
      "Beranda",
      "Belajar",
      "Pustaka",
      "Peringkat",
    ]);
    await expect(menu.getByRole("link", { name: "Beranda" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect((await menu.getByRole("link").first().boundingBox())?.height).toBe(48);
    await expect(sidebar.getByRole("link", { name: /Rahmi/ })).toHaveAttribute("href", "/saya");
  }

  // .screen clips with overflow: clip, so check element edges, not scrollWidth.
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
