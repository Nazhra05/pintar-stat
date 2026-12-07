import { expect, test, type Page } from "@playwright/test";

async function ensureStandardBeranda(page: Page): Promise<void> {
  await page.goto("/");
  const execHeading = page.getByRole("heading", {
    level: 1,
    name: "Keputusan Struktural Pimpinan Daerah",
  });
  if ((await execHeading.count()) > 0 && (await execHeading.isVisible())) {
    await page.goto("/saya");
    await page.getByRole("button", { name: /Tier 1/ }).click();
    await page.getByRole("button", { name: "Simpan Pengaturan Profil" }).click();
    await expect(page.getByText(/tersimpan ke basis data/)).toBeVisible();
    await page.goto("/");
  }
}

test.describe("Beranda research-v2", () => {
  test("renders live stage panel, 4-route SDI shell, SdiWorkflowRibbon, and zero banned routes or copy", async ({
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

    await ensureStandardBeranda(page);

    const stagePanel = page.locator("section.stage-panel");
    await expect(stagePanel).toBeVisible();
    await expect(stagePanel.getByText("BPS Kabupaten Solok Selatan")).toBeVisible();
    await expect(stagePanel.locator(".hero-kelas-badge")).toBeVisible();

    const h1 = stagePanel.locator("h1.hero-title");
    await expect(h1).toBeVisible();
    expect((await h1.innerText()).trim().length).toBeGreaterThan(5);

    const ribbon = stagePanel.getByRole("region", {
      name: "Alur Kerja Satu Data Indonesia",
    });
    await expect(ribbon).toBeVisible();
    await expect(ribbon.locator(".lui-stage-item")).toHaveCount(4);
    await expect(ribbon.locator(".lui-rail-bar")).toHaveCount(2);

    const stepCards = stagePanel.locator(".step-card");
    const cardCount = await stepCards.count();
    expect(cardCount).toBeGreaterThanOrEqual(5);
    await expect(stepCards.first()).toBeVisible();

    const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
    if (isMobile) {
      const bottomBar = page.getByRole("navigation", { name: "Menu bawah" });
      await expect(bottomBar.getByRole("link")).toHaveCount(5);
      await expect(bottomBar.getByRole("link", { name: "Modul" })).toHaveAttribute(
        "href",
        "/belajar",
      );
      await expect(bottomBar.getByRole("link", { name: "Alat Bantu" })).toHaveAttribute(
        "href",
        "/alat-bantu",
      );
      await expect(bottomBar.getByRole("link", { name: "Kesiapan" })).toHaveAttribute(
        "href",
        "/kesiapan",
      );
      await expect(bottomBar.getByRole("link", { name: "Saya" })).toHaveAttribute(
        "href",
        "/saya",
      );
    } else {
      const topNav = page.getByRole("navigation", { name: "Menu utama" });
      await expect(topNav.getByRole("link")).toHaveCount(4);
      await expect(topNav.getByRole("link", { name: "Modul" })).toHaveAttribute(
        "href",
        "/belajar",
      );
      await expect(topNav.getByRole("link", { name: "Alat Bantu" })).toHaveAttribute(
        "href",
        "/alat-bantu",
      );
      await expect(topNav.getByRole("link", { name: "Kesiapan" })).toHaveAttribute(
        "href",
        "/kesiapan",
      );
      await expect(page.getByRole("link", { name: /Saya: Rahmi/ })).toHaveAttribute(
        "href",
        "/saya",
      );
    }

    await expect(page.locator('a[href="/peringkat"]')).toHaveCount(0);
    await expect(page.locator('a[href="/pustaka"]')).toHaveCount(0);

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

    expect(audit.bodyText).not.toContain("·");
    expect(audit.bodyText).not.toContain("OPD-mu");
    expect(audit.scrollWidth).toBeLessThanOrEqual(audit.clientWidth);
    expect(audit.overflowingRight).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Beranda grid adapts cleanly between desktop two-column and mobile stacked layout", async ({
    page,
  }) => {
    await ensureStandardBeranda(page);

    const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
    const heroBox = await page.locator(".hero-col").boundingBox();
    const cardsBox = await page.locator(".cards-col").boundingBox();
    const stageBox = await page.locator("section.stage-panel").boundingBox();

    expect(heroBox).not.toBeNull();
    expect(cardsBox).not.toBeNull();
    expect(stageBox).not.toBeNull();

    if (isMobile) {
      expect(stageBox!.width).toBeLessThanOrEqual(390);
      expect(cardsBox!.y).toBeGreaterThanOrEqual(heroBox!.y + heroBox!.height - 2);
    } else {
      expect(stageBox!.width).toBeGreaterThan(900);
      expect(cardsBox!.x).toBeGreaterThan(heroBox!.x + heroBox!.width - 2);
    }

    const segs = page.locator(".hero-seg");
    expect(await segs.count()).toBeGreaterThanOrEqual(2);
    await expect(segs.first()).toHaveCSS("opacity", "1");
  });

  test("Progressive G2 squircle enhancement preserves circular border-radius fallback", async ({
    page,
  }) => {
    await ensureStandardBeranda(page);

    const cssAudit = await page.evaluate(() => {
      let hasCircularFallbackOutsideSupports = false;
      let hasSquircleSupportsRule = false;
      let hasSquircleDeclaration = false;

      for (const sheet of Array.from(document.styleSheets)) {
        let rules: CSSRuleList;
        try {
          rules = sheet.cssRules;
        } catch {
          continue;
        }

        for (const rule of Array.from(rules)) {
          if (rule instanceof CSSStyleRule) {
            const selector = rule.selectorText ?? "";
            if (
              (selector.includes(".stage-panel") ||
                selector.includes(".topbar-inner") ||
                selector.includes(".step-card")) &&
              rule.style.borderRadius
            ) {
              hasCircularFallbackOutsideSupports = true;
            }
          } else if (rule instanceof CSSSupportsRule) {
            const cond = rule.conditionText ?? "";
            if (cond.includes("corner-shape") && cond.includes("squircle")) {
              hasSquircleSupportsRule = true;
              for (const inner of Array.from(rule.cssRules)) {
                if (inner.cssText.includes("corner-shape") && inner.cssText.includes("squircle")) {
                  hasSquircleDeclaration = true;
                }
              }
            }
          }
        }
      }

      const stageRadius = parseFloat(
        getComputedStyle(document.querySelector(".stage-panel")!).borderTopLeftRadius,
      );
      const topbarRadius = parseFloat(
        getComputedStyle(document.querySelector(".topbar-inner")!).borderTopLeftRadius,
      );
      const cardRadius = parseFloat(
        getComputedStyle(document.querySelector(".step-card")!).borderTopLeftRadius,
      );

      return {
        hasCircularFallbackOutsideSupports,
        hasSquircleSupportsRule,
        hasSquircleDeclaration,
        stageRadius,
        topbarRadius,
        cardRadius,
      };
    });

    expect(cssAudit.hasCircularFallbackOutsideSupports).toBe(true);
    expect(cssAudit.hasSquircleSupportsRule).toBe(true);
    expect(cssAudit.hasSquircleDeclaration).toBe(true);
    expect(cssAudit.stageRadius).toBeGreaterThan(0);
    expect(cssAudit.topbarRadius).toBeGreaterThan(0);
    expect(cssAudit.cardRadius).toBeGreaterThan(0);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("SSR Beranda renders stage panel, ribbon, and module cards without JS", async ({
    page,
  }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    const execHeading = page.getByRole("heading", {
      level: 1,
      name: "Keputusan Struktural Pimpinan Daerah",
    });
    if ((await execHeading.count()) > 0) {
      await expect(execHeading).toBeVisible();
      await expect(page.locator(".dec008-banner")).toBeVisible();
      return;
    }

    await expect(page.locator("section.stage-panel")).toBeVisible();
    await expect(page.locator("h1.hero-title")).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Alur Kerja Satu Data Indonesia" }),
    ).toBeVisible();
    const cards = page.locator(".step-card");
    expect(await cards.count()).toBeGreaterThanOrEqual(5);
    const segs = page.locator(".hero-seg");
    const segCount = await segs.count();
    expect(segCount).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < segCount; i += 1) {
      await expect(segs.nth(i)).toHaveCSS("opacity", "1");
    }
  });
});
