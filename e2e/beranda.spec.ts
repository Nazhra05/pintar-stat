import { expect, test, type Page } from "@playwright/test";

const BANNED_BERANDA_PATTERNS: readonly RegExp[] = [
  /\bMOD-0?\d\b/i,
  /\bJA-0?\d\b/i,
  /\bIP-0?\d\b/i,
  /\bDEC-008\b/i,
  /\bKUC-USDS\b/i,
  /\bState\s+[A-C]\b/i,
  /7%\s*IPS/i,
  /\bTier\s+[1-5]\b/i,
  /\u00B7/,
  /opd-mu/i,
];

async function ensureStandardLearnerBeranda(page: Page): Promise<void> {
  await page.goto("/beranda");
  const topic4Count = await page
    .locator(".beranda-journey-card .ps-pill", { hasText: "TOPIK 04" })
    .count();
  if (topic4Count === 0) {
    await page.goto("/mulai");
    await page
      .getByRole("radio", { name: /Pemeriksa Data OPD \(Walidata Pendukung\)/ })
      .click();
    await page.getByRole("button", { name: /Lanjut ke Langkah 2/ }).click();
    await page
      .getByRole("button", { name: "Lewati Cek Awal, Mulai dari Dasar" })
      .click();
    await expect(page).toHaveURL(/\/beranda$/);
  }
}

test.describe("Beranda focus dashboard", () => {
  test("renders focus next-action card, clean TOPIK 01..04 cards, zero leaked internal codes, and navigates to /belajar & /mulai", async ({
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

    await ensureStandardLearnerBeranda(page);

    const heroStage = page.getByRole("region", {
      name: "Fokus belajar saat ini",
    });
    await expect(heroStage).toBeVisible();
    await expect(heroStage.locator("h1.beranda-h1")).toBeVisible();
    await expect(heroStage.locator(".beranda-focus-box")).toBeVisible();
    await expect(heroStage.locator(".beranda-focus-title")).toBeVisible();
    await expect(heroStage.locator(".beranda-hero-actions .ps-btn").first()).toBeVisible();

    const journeySection = page.locator(".beranda-journey-grid");
    await expect(journeySection).toBeVisible();
    const journeyCards = journeySection.locator(".beranda-journey-card");
    expect(await journeyCards.count()).toBeGreaterThanOrEqual(4);

    for (const label of ["TOPIK 01", "TOPIK 02", "TOPIK 03", "TOPIK 04"]) {
      await expect(
        journeySection.locator(".ps-pill", { hasText: label }).first(),
      ).toBeVisible();
    }

    await expect(
      page.locator(".beranda-shortcut-grid .beranda-shortcut-card"),
    ).toHaveCount(3);

    const audit = await page.evaluate(() => ({
      bodyText: document.body.innerText,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflowingRight: Array.from(document.querySelectorAll("body *"))
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.right > window.innerWidth + 0.5;
        })
        .map((el) => el.tagName),
    }));

    for (const pattern of BANNED_BERANDA_PATTERNS) {
      expect(audit.bodyText).not.toMatch(pattern);
    }
    expect(audit.scrollWidth).toBeLessThanOrEqual(audit.clientWidth);
    expect(audit.overflowingRight).toEqual([]);

    // Navigate into /belajar and back, then into /mulai
    await heroStage.getByRole("link", { name: "Lihat Semua Topik" }).click();
    await expect(page).toHaveURL(/\/belajar$/);
    await expect(page.locator("h1")).toBeVisible();

    await page.goto("/beranda");
    await page.getByRole("link", { name: "Ubah Peran" }).click();
    await expect(page).toHaveURL(/\/mulai$/);
    await expect(page.locator("h1")).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Beranda layout adapts cleanly between desktop and mobile viewports", async ({
    page,
  }) => {
    await ensureStandardLearnerBeranda(page);

    const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
    const heroBox = await page.locator("section.beranda-hero").boundingBox();
    const firstCardBox = await page
      .locator(".beranda-journey-card")
      .first()
      .boundingBox();
    const secondCardBox = await page
      .locator(".beranda-journey-card")
      .nth(1)
      .boundingBox();

    expect(heroBox).not.toBeNull();
    expect(firstCardBox).not.toBeNull();
    expect(secondCardBox).not.toBeNull();

    if (isMobile) {
      expect(heroBox!.width).toBeLessThanOrEqual(390);
      expect(secondCardBox!.y).toBeGreaterThanOrEqual(
        firstCardBox!.y + firstCardBox!.height - 2,
      );
    } else {
      expect(heroBox!.width).toBeGreaterThan(900);
      expect(secondCardBox!.x).toBeGreaterThan(
        firstCardBox!.x + firstCardBox!.width - 2,
      );
    }
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("SSR /beranda renders focus hero, TOPIK 01..04 cards, and shortcuts without JS", async ({
    page,
  }) => {
    const response = await page.goto("/beranda");
    expect(response?.status()).toBe(200);

    await expect(page.locator("section.beranda-hero")).toBeVisible();
    await expect(page.locator("h1.beranda-h1")).toBeVisible();
    const cards = page.locator(".beranda-journey-card");
    expect(await cards.count()).toBeGreaterThanOrEqual(4);
    for (const label of ["TOPIK 01", "TOPIK 02", "TOPIK 03", "TOPIK 04"]) {
      await expect(
        page.locator(".beranda-journey-grid .ps-pill", { hasText: label }).first(),
      ).toBeVisible();
    }
  });
});
