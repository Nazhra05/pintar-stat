import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const DEC_008_EXCERPT =
  "Kesiapan modul dan bukti dukung teknis di platform ini mengukur peningkatan kapabilitas staf serta kerapian dokumen kerja OPD (Kirkpatrick Level 2-3).";

const FS_PRAISE_PATTERNS = [
  /\bHebat\b/i,
  /\bLuar biasa\b/i,
  /\bJenius\b/i,
  /\bBintang\b/i,
  /\bXP\b/,
  /\bStreak\b/i,
];

function getDirectorySizeBytes(dirPath: string): number {
  let total = 0;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      total += getDirectorySizeBytes(full);
    } else if (entry.isFile()) {
      total += fs.statSync(full).size;
    }
  }
  return total;
}

async function assertZeroHorizontalOverflow(page: Page): Promise<void> {
  const result = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    overflowRight: Array.from(document.querySelectorAll("body *"))
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && rect.right > window.innerWidth + 0.5;
      })
      .map((el) => `${el.tagName}.${el.className}`),
  }));
  expect(result.scrollWidth).toBeLessThanOrEqual(result.clientWidth);
  expect(result.overflowRight).toEqual([]);
}

test.describe.serial("PINTAR-STAT End-to-End Flows", () => {
  test("Flow 1: Tier 1 Novice Kompromin-only hides MOD-05, shows Ribbon, keyboard IP-03 FT+FP+FR zero FS, and previews clean CSV", async ({
    page,
  }) => {
    await page.goto("/mulai");
    await page.getByRole("radio", { name: /Tier 1/ }).click();

    const surveyCheckbox = page.getByLabel(/OPD menjalankan Survei sampel/);
    if (await surveyCheckbox.isChecked()) {
      await surveyCheckbox.uncheck();
    }
    const mutasiCheckbox = page.getByLabel(/Saya staf baru atau baru mengalami mutasi/);
    if (await mutasiCheckbox.isChecked()) {
      await mutasiCheckbox.uncheck();
    }

    await page.getByRole("button", { name: /Mulai Diagnostik/ }).click();

    // Answer all 5 core scenarios with "A" (0/5 = 0% < 60% -> State A Novice)
    for (let i = 0; i < 5; i += 1) {
      await expect(page.getByText(`Skenario ${i + 1} dari 5`)).toBeVisible();
      await page.locator(".triage-option").first().click();
      await expect(
        page.getByRole("region", { name: "Umpan balik pemeriksaan tugas" }),
      ).toBeVisible();
      const nextBtn =
        i < 4
          ? page.getByRole("button", { name: "Lanjut ke Skenario Berikutnya" })
          : page.getByRole("button", { name: "Simpan dan Lihat Jalur Saya" });
      await nextBtn.click();
    }

    await expect(page.getByText("Skor 0% (0/5)")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /Jalur Penuh State A/ }),
    ).toBeVisible();

    // Verify MOD-05 is hidden from primary catalog grid for Tier 1 Kompromin-only
    await page.goto("/belajar");
    const grid = page.locator(".lui-catalog-grid");
    await expect(grid).toBeVisible();
    await expect(grid.locator('a[href="/belajar/MOD-05"]')).toHaveCount(0);
    const conditionalDetails = page.locator("details.lui-conditional-details");
    await expect(conditionalDetails).toBeVisible();
    await expect(conditionalDetails).not.toHaveAttribute("open", "");
    await expect(conditionalDetails).toContainText("Disembunyikan pada jalur Kompromin Tier 1");

    // Verify MOD-01 & MOD-02 render persistent SdiWorkflowRibbon
    await page.goto("/belajar/MOD-01");
    const ribbon1 = page.getByRole("region", { name: "Alur Kerja Satu Data Indonesia" });
    await expect(ribbon1).toBeVisible();
    await expect(ribbon1.locator(".lui-stage-item.is-active")).toContainText("Tahap 1");

    await page.goto("/belajar/MOD-02");
    const ribbon2 = page.getByRole("region", { name: "Alur Kerja Satu Data Indonesia" });
    await expect(ribbon2).toBeVisible();
    await expect(ribbon2.locator(".lui-stage-item.is-active")).toContainText("Tahap 2");

    // Open Unit 4 (DefectSpotterLab IP-03)
    await page.locator(".lui-unit-nav").getByRole("button", { name: /Unit 4/ }).click();
    const lab = page.getByRole("region", {
      name: "Lab Deteksi Cacat Spreadsheet dan Metadata",
    });
    await expect(lab).toBeVisible();

    // Keyboard interaction on IP-03 cell + violation tag
    const pkmCell = lab.locator("button.lab-cell-btn", { hasText: "PKM-01" });
    await pkmCell.focus();
    await expect(pkmCell).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(pkmCell).toHaveAttribute("aria-pressed", "true");

    const tagBtn = lab.getByRole("button", { name: "Kode Referensi (1.4.1)" });
    await tagBtn.focus();
    await page.keyboard.press("Enter");

    const feedback = lab.getByRole("region", { name: "Umpan balik pemeriksaan tugas" });
    await expect(feedback).toBeVisible();
    await expect(feedback.locator('[data-slot="ft"]')).toBeVisible();
    await expect(feedback.locator('[data-slot="fp"]')).toBeVisible();
    await expect(feedback.locator('[data-slot="fr"]')).toBeVisible();
    const feedbackText = await feedback.innerText();
    for (const pattern of FS_PRAISE_PATTERNS) {
      expect(feedbackText).not.toMatch(pattern);
    }

    // Preview clean CSV output
    await lab.getByRole("button", { name: "Pratinjau CSV Bersih" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("pre.lab-code-pre")).toContainText(
      "kode_wilayah_kemendagri",
    );
    await dialog.getByRole("button", { name: "Tutup" }).click();
    await expect(dialog).toHaveCount(0);
  });

  test("Flow 2: Tier 3 Expertise Reversal bypass unlocks MOD-06 SIMBATIK and N-2 IP-07 directly", async ({
    page,
  }) => {
    await page.goto("/mulai");
    await page.getByRole("radio", { name: /Tier 3/ }).click();
    const mutasiCheckbox = page.getByLabel(/Saya staf baru atau baru mengalami mutasi/);
    if (await mutasiCheckbox.isChecked()) {
      await mutasiCheckbox.uncheck();
    }

    await page.getByRole("button", { name: /Mulai Diagnostik/ }).click();

    // Correct keys for D-01..D-05: B, C, C, B, B (indices 1, 2, 2, 1, 1) -> 100% >= 80%
    const correctIndices = [1, 2, 2, 1, 1];
    for (let i = 0; i < correctIndices.length; i += 1) {
      await expect(page.getByText(`Skenario ${i + 1} dari 5`)).toBeVisible();
      await page.locator(".triage-option").nth(correctIndices[i]!).click();
      const nextBtn =
        i < 4
          ? page.getByRole("button", { name: "Lanjut ke Skenario Berikutnya" })
          : page.getByRole("button", { name: "Simpan dan Lihat Jalur Saya" });
      await nextBtn.click();
    }

    await expect(page.getByText("Skor 100% (5/5)")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /Jalur Akselerasi Bypass State C/ }),
    ).toBeVisible();

    const directLink = page.getByRole("link", { name: "Langsung ke MOD-06" });
    await expect(directLink).toHaveAttribute("href", "/belajar/MOD-06");
    await directLink.click();

    await expect(page).toHaveURL(/\/belajar\/MOD-06$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Tata Kelola Walidata/ }),
    ).toBeVisible();

    // Open Unit 2 (N-2 Portfolio Curation IP-07) and evaluate interactively
    await page.locator(".lui-unit-nav").getByRole("button", { name: /Unit 2/ }).click();
    const ip07 = page.getByRole("tablist", {
      name: "Simulator Adjudikasi SIMBATIK dan Persiapan TPB (IP-07)",
    });
    await expect(ip07).toBeVisible();
    await page.getByRole("button", { name: "Uji Kelayakan Portofolio N-2" }).click();
    await expect(
      page.getByRole("region", { name: "Umpan balik pemeriksaan tugas" }),
    ).toBeVisible();

    // Switch to Audit Klaim Eviden (Gate A/B/C) tab
    await ip07.getByRole("tab", { name: /Audit Klaim Eviden/ }).click();
    await expect(
      page.getByRole("region", { name: "Audit Klaim Eviden SIMBATIK Gate A B C" }),
    ).toBeVisible();
  });

  test("Flow 3: Tier 5 Executive zero-friction renders JA-08 and DEC-008 on Beranda without quizzes or badges", async ({
    page,
  }) => {
    await page.goto("/mulai");
    await page.getByRole("radio", { name: /Tier 5/ }).click();

    const execRegion = page.getByRole("region", {
      name: "Ringkasan Eksekutif Pimpinan Daerah JA-08",
    });
    await expect(execRegion).toBeVisible();

    // Confirm "/" also renders Executive JA-08 view directly
    await page.goto("/");
    await expect(
      page.getByRole("region", { name: "Ringkasan Eksekutif Pimpinan Daerah JA-08" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: "Keputusan Struktural Pimpinan Daerah" }),
    ).toBeVisible();
    await expect(page.locator(".dec008-banner")).toContainText(DEC_008_EXCERPT);

    await expect(page.locator('[role="radiogroup"]')).toHaveCount(0);
    const bodyText = await page.evaluate(() => document.body.innerText);
    for (const pattern of FS_PRAISE_PATTERNS) {
      expect(bodyText).not.toMatch(pattern);
    }
  });

  test("Flow 4: Offline-first /alat-bantu filters 38 EPSS, blocks NIK in Tier 3B, reloads offline via SW, and keeps client bundle <= 5 MB", async ({
    page,
    context,
  }) => {
    await page.goto("/alat-bantu");
    await expect(
      page.getByRole("heading", { level: 1, name: "Alat Bantu Kerja dan Portofolio Tier 3B" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Matriks Audit Mandiri 38 Indikator EPSS (38 tampil)",
      }),
    ).toBeVisible();

    // Filter 38 EPSS matrix
    const searchInput = page.getByLabel(/Cari Kode, Nama Indikator/);
    await searchInput.fill("ROMANTIK");
    await expect(page.locator(".ja-section-title")).not.toContainText("(38 tampil)");
    await expect(page.locator(".ja-epss-code", { hasText: "5.2.1" }).first()).toBeVisible();
    await searchInput.fill("");
    await expect(page.locator(".ja-section-title")).toContainText("(38 tampil)");

    // Tier 3B Packager Privacy Guard blocking synthetic 16-digit NIK
    await page.getByRole("tab", { name: "Pengemas Portofolio Tier 3B (20 JP)" }).click();
    const sampleBox = page.getByLabel(/Tempel Cuplikan CSV/);
    await sampleBox.fill("sim_nik,kecamatan,nilai\n1311021504900001,Sangir,12");

    await expect(page.locator(".ja-guard-status.is-blocked")).toContainText(
      "DIBLOKIR GUARD PRIVASI JA-06",
    );
    await expect(
      page.getByRole("button", { name: "Cetak / PDF Dossier Verifikasi" }),
    ).toBeDisabled();
    await expect(
      page.getByRole("button", { name: "Unduh Dossier Tier 3B (.json)" }),
    ).toBeDisabled();
    await expect(
      page.getByRole("button", { name: "Simpan Metadata Rubrik Anonim ke Server" }),
    ).toBeDisabled();

    // Restore clean synthetic sample
    await page.getByRole("button", { name: "Muat Contoh Sintetis SIM-NIK Aman" }).click();
    await expect(page.locator(".ja-guard-status.is-clean").first()).toContainText(
      "LOLOS GUARD PRIVASI JA-06",
    );

    // Verify SW registration and offline reload of /alat-bantu
    const swReady = await page.evaluate(async () => {
      if (!("serviceWorker" in navigator)) return false;
      const reg = await navigator.serviceWorker.ready;
      return Boolean(reg.active);
    });
    expect(swReady).toBe(true);

    const hasController = await page.evaluate(() => Boolean(navigator.serviceWorker.controller));
    if (!hasController) {
      await page.reload({ waitUntil: "load" });
      await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    }

    try {
      await context.setOffline(true);
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(
        page.getByRole("heading", { level: 1, name: "Alat Bantu Kerja dan Portofolio Tier 3B" }),
      ).toBeVisible();
      await expect(page.locator(".ja-epss-list .ja-card").first()).toBeVisible();
    } finally {
      await context.setOffline(false);
    }

    // Assert production static client bundle exists, is non-empty, and stays <= 5 MB
    const nextStaticDir = path.join(process.cwd(), ".next", "static");
    expect(fs.existsSync(nextStaticDir)).toBe(true);
    const totalBytes = getDirectorySizeBytes(nextStaticDir);
    expect(totalBytes).toBeGreaterThan(0);
    expect(totalBytes).toBeLessThanOrEqual(5 * 1024 * 1024);
  });

  test("Flow 5: Privacy-safe /kesiapan, /saya packet export + Tier 1 reset, WCAG 2.1 AA, reduced motion, and mobile overflow audit", async ({
    page,
  }) => {
    // 1. /kesiapan DEC-008 + anti-pattern audit
    await page.goto("/kesiapan");
    const dec008Region = page.getByRole("region", {
      name: "Pemberitahuan Akuntabilitas Struktural DEC-008",
    });
    await expect(dec008Region).toBeVisible();
    await expect(dec008Region).toContainText(DEC_008_EXCERPT);
    await assertZeroHorizontalOverflow(page);

    const kesiapanText = await page.evaluate(() => document.body.innerText);
    for (const banned of [
      /\bLeaderboard\b/i,
      /\bPeringkat Individu\b/i,
      /\bStreak\b/i,
      /\bXP\b/,
      /\bWaktu Layar\b/i,
    ]) {
      expect(kesiapanText).not.toMatch(banned);
    }

    // 2. /saya reset Rahmi to Tier 1 (idempotent cleanup) and export .json verification packet
    await page.goto("/saya");
    await assertZeroHorizontalOverflow(page);
    await page.getByRole("button", { name: /Tier 1/ }).click();
    await page.getByRole("button", { name: "Simpan Pengaturan Profil" }).click();
    await expect(page.getByText(/tersimpan ke basis data/)).toBeVisible();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Ekspor Paket Verifikasi (.json)" }).click();
    const download = await downloadPromise;
    const downloadPath = await download.path();
    expect(downloadPath).toBeTruthy();
    const packetRaw = fs.readFileSync(downloadPath!, "utf8");
    expect(packetRaw).not.toMatch(/(?<!\d)\d{16}(?!\d)/);
    const packet = JSON.parse(packetRaw) as {
      schemaVersion?: number;
      checksum?: string;
      exportedAt?: string;
    };
    expect(packet.schemaVersion).toBe(1);
    expect(packet.checksum).toMatch(/^[a-f0-9]{64}$/);
    expect(packet.exportedAt).toBeTruthy();

    // 3. Keyboard Tab/Enter on IP-04 (MOD-01 Unit 2 RomantikSimulator)
    await page.goto("/belajar/MOD-01");
    await assertZeroHorizontalOverflow(page);
    await page.locator(".lui-unit-nav").getByRole("button", { name: /Unit 2/ }).click();
    const simGroup = page.getByRole("group", { name: "Gunakan sampling survei" });
    const yaBtn = simGroup.getByRole("button", { name: "Ya (Survei)" });
    await yaBtn.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Jalur Terdeteksi: Survei")).toBeVisible();
    await page.keyboard.press("Tab");
    const tidakBtn = simGroup.getByRole("button", { name: "Tidak (Kompromin)" });
    await expect(tidakBtn).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Jalur Terdeteksi: Kompromin")).toBeVisible();

    // 4. Keyboard Tab/Enter on IP-03 (MOD-02 Unit 4) + mobile overflow check
    await page.goto("/belajar/MOD-02");
    await assertZeroHorizontalOverflow(page);
    await page.locator(".lui-unit-nav").getByRole("button", { name: /Unit 4/ }).click();
    const firstCell = page.locator(".lab-cell-btn").first();
    await firstCell.focus();
    await page.keyboard.press("Enter");
    await expect(firstCell).toHaveAttribute("aria-pressed", "true");

    // 5. prefers-reduced-motion: reduce + WCAG 2.1 AA >= 4.5:1 text/button contrast on "/"
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await assertZeroHorizontalOverflow(page);

    const a11yAudit = await page.evaluate(() => {
      function parseRgb(str: string): [number, number, number, number] {
        const match = str.match(/rgba?\(([^)]+)\)/);
        if (!match) return [255, 255, 255, 1];
        const parts = match[1]!.split(/[\s,/]+/).filter(Boolean).map(Number);
        return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, parts[3] ?? 1];
      }

      function effectiveBg(el: Element | null): [number, number, number] {
        let cur: Element | null = el;
        while (cur) {
          const [r, g, b, a] = parseRgb(getComputedStyle(cur).backgroundColor);
          if (a > 0.1) return [r, g, b];
          cur = cur.parentElement;
        }
        return [255, 255, 255];
      }

      function luminance([r, g, b]: [number, number, number]): number {
        const toLinear = (c: number) => {
          const s = c / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
      }

      function contrastRatio(el: Element): number {
        const [fgR, fgG, fgB] = parseRgb(getComputedStyle(el).color);
        const bg = effectiveBg(el);
        const l1 = luminance([fgR, fgG, fgB]);
        const l2 = luminance(bg);
        const lighter = Math.max(l1, l2);
        const darker = Math.min(l1, l2);
        return (lighter + 0.05) / (darker + 0.05);
      }

      const stepCard = document.querySelector(".step-card");
      const heroBtn = document.querySelector(".hero-btn--primary");
      const heroTitle = document.querySelector("h1.hero-title");
      const heroDesc = document.querySelector(".hero-desc");

      return {
        hasStepCard: Boolean(stepCard),
        transitionDurationSec: stepCard
          ? parseFloat(getComputedStyle(stepCard).transitionDuration)
          : null,
        titleContrast: heroTitle ? contrastRatio(heroTitle) : 0,
        descContrast: heroDesc ? contrastRatio(heroDesc) : 0,
        primaryBtnContrast: heroBtn ? contrastRatio(heroBtn) : 0,
      };
    });

    expect(a11yAudit.hasStepCard).toBe(true);
    expect(a11yAudit.transitionDurationSec).not.toBeNull();
    expect(a11yAudit.transitionDurationSec!).toBeLessThanOrEqual(0.01);
    expect(a11yAudit.titleContrast).toBeGreaterThanOrEqual(4.5);
    expect(a11yAudit.descContrast).toBeGreaterThanOrEqual(4.5);
    expect(a11yAudit.primaryBtnContrast).toBeGreaterThanOrEqual(4.5);
  });
});
