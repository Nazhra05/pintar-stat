import { expect, test } from "@playwright/test";

test("shell renders 4-route SDI navigation, typography, and zero horizontal overflow", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  const header = page.getByRole("banner", { name: "Navigasi utama" });
  await expect(header).toBeVisible();
  await expect(
    header.getByRole("link", { name: "PINTAR-STAT BPS Kabupaten Solok Selatan" }),
  ).toHaveAttribute("href", "/");
  await expect(header.getByText("PINTAR-STAT")).toBeVisible();

  const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
  const topNav = page.getByRole("navigation", { name: "Menu utama" });
  const bottomBar = page.getByRole("navigation", { name: "Menu bawah" });

  if (isMobile) {
    await expect(topNav).toBeHidden();
    await expect(bottomBar).toBeVisible();
    const mobileLinks = bottomBar.getByRole("link");
    await expect(mobileLinks).toHaveCount(5);
    await expect(mobileLinks).toHaveText([
      "Beranda",
      "Modul",
      "Alat Bantu",
      "Kesiapan",
      /Saya$/,
    ]);
    await expect(bottomBar.getByRole("link", { name: "Beranda" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(bottomBar.getByRole("link", { name: "Saya" })).toHaveAttribute(
      "href",
      "/saya",
    );
    expect((await bottomBar.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(64);
  } else {
    await expect(bottomBar).toBeHidden();
    await expect(topNav).toBeVisible();
    const topLinks = topNav.getByRole("link");
    await expect(topLinks).toHaveCount(4);
    await expect(topLinks).toHaveText(["Beranda", "Modul", "Alat Bantu", "Kesiapan"]);
    await expect(topLinks.nth(0)).toHaveAttribute("href", "/");
    await expect(topLinks.nth(1)).toHaveAttribute("href", "/belajar");
    await expect(topLinks.nth(2)).toHaveAttribute("href", "/alat-bantu");
    await expect(topLinks.nth(3)).toHaveAttribute("href", "/kesiapan");
    await expect(topNav.getByRole("link", { name: "Beranda" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    const sayaLink = header.getByRole("link", { name: /Saya: Rahmi/ });
    await expect(sayaLink).toBeVisible();
    await expect(sayaLink).toHaveAttribute("href", "/saya");

    const topbarInner = header.locator(".topbar-inner");
    expect((await topbarInner.boundingBox())?.height).toBe(62);
    const radius = await topbarInner.evaluate(
      (el) => parseFloat(getComputedStyle(el).borderTopLeftRadius),
    );
    expect(radius).toBeGreaterThan(0);
    await expect(topbarInner).not.toHaveCSS("box-shadow", "none");
  }

  await expect(page.locator('a[href="/peringkat"]')).toHaveCount(0);
  await expect(page.locator('a[href="/pustaka"]')).toHaveCount(0);

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    clipped: Array.from(document.querySelectorAll("body *"))
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && rect.right > window.innerWidth + 0.5;
      })
      .map((el) => `${el.tagName}.${el.className}`),
  }));
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  expect(overflow.clipped).toEqual([]);

  const fonts = await page.evaluate(() => ({
    body: getComputedStyle(document.body).fontFamily,
    h1: getComputedStyle(document.querySelector("h1")!).fontFamily,
  }));
  expect(fonts.body).toContain("Poppins");
  expect(fonts.h1).toContain("Anton");
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
