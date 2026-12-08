import fs from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const BANNED_LEARNER_COPY_PATTERNS: readonly RegExp[] = [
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

const NON_PRAISE_PATTERNS: readonly RegExp[] = [
  /\bHebat\b/i,
  /\bLuar biasa\b/i,
  /\bJenius\b/i,
  /\bBintang\b/i,
  /\bXP\b/,
  /\bStreak\b/i,
];

async function assertPlainLearnerCopy(page: Page, contextLabel: string): Promise<void> {
  const bodyText = await page.evaluate(() => document.body.innerText);
  for (const pattern of BANNED_LEARNER_COPY_PATTERNS) {
    expect(bodyText, `${contextLabel} leaked ${pattern}`).not.toMatch(pattern);
  }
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

test.describe.serial("PINTAR-STAT Complete 10-Route Stormlikes E2E Flows", () => {
  test("Flow 1: Onboarding (/mulai) enforces unanswered validation, supports skip to /beranda, submits full diagnostic, and supports executive view reset", async ({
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

    // 1A. Skip flow -> routes cleanly to /beranda
    await page.goto("/mulai");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "PERAN APA YANG ANDA JALANKAN DI OPD?",
      }),
    ).toBeVisible();
    await page
      .getByRole("radio", { name: /Pemeriksa Data OPD \(Walidata Pendukung\)/ })
      .click();
    await page.getByRole("button", { name: /Lanjut ke Langkah 2/ }).click();

    await page
      .getByRole("button", { name: "Lewati Cek Awal, Mulai dari Dasar" })
      .click();
    await expect(page).toHaveURL(/\/beranda$/);
    await expect(
      page.locator(".beranda-journey-grid .ps-pill", { hasText: "TOPIK 01" }).first(),
    ).toBeVisible();

    // 1B. Full diagnostic completeness & unanswered validation
    await page.goto("/mulai");
    await page
      .getByRole("radio", { name: /Pemeriksa Data OPD \(Walidata Pendukung\)/ })
      .click();
    await page.getByRole("button", { name: /Lanjut ke Langkah 2/ }).click();

    const checkboxes = page.locator('input.ps-toggle-input[type="checkbox"]');
    expect(await checkboxes.count()).toBe(2);
    for (let i = 0; i < 2; i += 1) {
      if (await checkboxes.nth(i).isChecked()) {
        await checkboxes.nth(i).uncheck();
      }
    }

    await page
      .getByRole("button", { name: /Lanjut Cek Cepat \(3 Menit\)/ })
      .click();

    // Case 1: unanswered blocks Lanjut button and displays remaining count
    await expect(page.getByText("Kasus 1 dari 5", { exact: true })).toBeVisible();
    const nextBtn = page.getByRole("button", { name: "Lanjut →" });
    await expect(nextBtn).toBeDisabled();
    await expect(page.getByRole("status")).toContainText(
      "Terjawab 0 dari 5 kasus (tersisa 5 kasus lagi).",
    );

    // Pick option B on Case 1 (correct) -> feedback appears & button enables
    await page.locator(".ps-option-tile").nth(1).click();
    await expect(
      page.getByRole("region", { name: "Penjelasan hasil jawaban" }),
    ).toBeVisible();
    await expect(nextBtn).toBeEnabled();
    await nextBtn.click();

    // Cases 2..4 -> pick A so overall score routes to standard novice/intermediate
    for (let idx = 2; idx <= 4; idx += 1) {
      await expect(page.getByText(`Kasus ${idx} dari 5`, { exact: true })).toBeVisible();
      await expect(nextBtn).toBeDisabled();
      await page.locator(".ps-option-tile").first().click();
      await expect(nextBtn).toBeEnabled();
      await nextBtn.click();
    }

    // Case 5: final submit blocked while Case 5 unanswered
    await expect(page.getByText("Kasus 5 dari 5", { exact: true })).toBeVisible();
    const finishBtn = page.getByRole("button", {
      name: "Lihat Rencana Belajar →",
    });
    await expect(finishBtn).toBeDisabled();
    await expect(page.getByRole("status")).toContainText(
      "Terjawab 4 dari 5 kasus (tersisa 1 kasus lagi).",
    );

    await page.locator(".ps-option-tile").first().click();
    await expect(page.getByRole("status")).toContainText(
      "Semua 5 kasus sudah terjawab.",
    );
    await expect(finishBtn).toBeEnabled();
    await finishBtn.click();

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Rencana Belajar Anda Sudah Siap!",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Topik Utama Anda" }),
    ).toBeVisible();
    await expect(page.getByText(/Dari 5 kasus cek awal, 1 kasus sudah tepat\./)).toBeVisible();
    await assertPlainLearnerCopy(page, "/mulai summary");

    // 1C. Executive Role zero-friction check, then restore Tier 2 standard learner
    await page.getByRole("button", { name: "Ubah Peran" }).click();
    await page
      .getByRole("radio", { name: /Pimpinan Daerah \(Kepala OPD \/ Sekda\)/ })
      .click();
    await page
      .getByRole("button", { name: /Buka Ringkasan Pimpinan/ })
      .click();
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "KEPUTUSAN STRATEGIS PIMPINAN DAERAH",
      }),
    ).toBeVisible();
    await expect(page.locator('[role="radiogroup"]')).toHaveCount(0);
    const execText = await page.evaluate(() => document.body.innerText);
    for (const pattern of NON_PRAISE_PATTERNS) {
      expect(execText).not.toMatch(pattern);
    }

    // Restore Tier 2 Pemeriksa Data OPD via skip so standard learner routes remain active
    await page.getByRole("button", { name: "Ubah Peran" }).click();
    await page
      .getByRole("radio", { name: /Pemeriksa Data OPD \(Walidata Pendukung\)/ })
      .click();
    await page.getByRole("button", { name: /Lanjut ke Langkah 2/ }).click();
    await page
      .getByRole("button", { name: "Lewati Cek Awal, Mulai dari Dasar" })
      .click();
    await expect(page).toHaveURL(/\/beranda$/);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Flow 2: Option B micro-bites (MOD-01 5 units ±12m, desktop/mobile BeforeAfterCard, MOD-01-U1 quick-check, MOD-01-U2 anti-spoiler sort, ROMANTIK/Gate 1 labs, and MOD-02-U2)", async ({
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

    const isMobile = (page.viewportSize()?.width ?? 0) <= 760;

    // 2A-0. /belajar catalog shows MOD-01 with ±12 menit and 5 crisp micro-bite units
    await page.goto("/belajar");
    await assertZeroHorizontalOverflow(page);
    const mod1Card = page.locator(".ps-cat-card", {
      hasText: "1. Perencanaan & Standar Data",
    });
    await expect(mod1Card).toBeVisible();
    await expect(mod1Card.locator(".ps-cat-duration")).toContainText("±12 menit");
    await expect(mod1Card.locator(".ps-cat-duration")).toContainText("5 unit singkat");

    // 2A. /belajar/MOD-01 (Unit 1: responsive BeforeAfterCard + quick-check practice gating)
    await page.goto("/belajar/MOD-01");
    await assertZeroHorizontalOverflow(page);
    await page.locator("button.ps-unit-drawer-trigger").click();
    const drawer1 = page.locator("#ps-unit-switcher-drawer");
    await expect(drawer1).toBeVisible();
    await expect(drawer1.locator(".ps-drawer-item")).toHaveCount(5);
    for (const unitIdx of [1, 2, 3, 4]) {
      await expect(
        drawer1.locator(".ps-drawer-item").nth(unitIdx).locator(".ps-drawer-badge"),
      ).toHaveText(/^[23] menit$/);
    }
    await drawer1.getByRole("button", { name: /Unit 1\b/ }).click();

    // Beat 1 -> Beat 2
    await page
      .getByRole("button", { name: /Lanjut ke Cara yang Benar/ })
      .click();

    const baCard = page.locator(".ps-ba-card");
    await expect(baCard).toBeVisible();
    const baSwitch = baCard.locator(".ps-ba-switch");
    if (isMobile) {
      await expect(baSwitch).toBeVisible();
      const beforeBtn = baCard.getByRole("button", { name: "Contoh Bermasalah" });
      const afterBtn = baCard.getByRole("button", { name: "Contoh Rapi" });
      await expect(beforeBtn).toHaveAttribute("aria-pressed", "true");
      await afterBtn.click();
      await expect(afterBtn).toHaveAttribute("aria-pressed", "true");
      await expect(beforeBtn).toHaveAttribute("aria-pressed", "false");
      await expect(baCard.locator(".ps-ba-col--after")).toHaveClass(/is-focused/);
    } else {
      await expect(baSwitch).toBeHidden();
      await expect(baCard.locator(".ps-ba-col--before")).toBeVisible();
      await expect(baCard.locator(".ps-ba-col--after")).toBeVisible();
    }

    // Beat 2 -> Beat 3 (MOD-01-U1 quick-check: wrong option locks Beat 4, correct option unlocks)
    await page
      .getByRole("button", { name: /Lanjut ke Praktik Langsung/ })
      .click();

    const nextToBeat4Mod1U1 = page.getByRole("button", {
      name: /Lanjut ke Meja Kerja/,
    });
    await expect(nextToBeat4Mod1U1).toBeDisabled();

    const u1WrongOpt = page.getByRole("radio", {
      name: /Langsung bagikan tautan formulir ke seluruh wali nagari/,
    });
    await u1WrongOpt.click();
    await page.getByRole("button", { name: "Periksa Jawaban" }).click();
    await expect(u1WrongOpt).toHaveClass(/is-wrong/);
    await expect(page.locator(".lui-feedback.is-incorrect")).toBeVisible();
    await expect(nextToBeat4Mod1U1).toBeDisabled();

    const u1RightOpt = page.getByRole("radio", {
      name: /Cek portal INDAH dan Daftar Data Satu Data/,
    });
    await u1RightOpt.click();
    await page.getByRole("button", { name: "Periksa Jawaban" }).click();
    await expect(u1RightOpt).toHaveClass(/is-correct/);
    await expect(page.locator(".lui-feedback.is-correct")).toBeVisible();
    await expect(nextToBeat4Mod1U1).toBeEnabled();

    // 2A-2. Switch to MOD-01-U2 (Kunci 5 Unsur Standar Data: mini-role-sort + anti-spoiler hint + JA-02 link)
    await page.locator("button.ps-unit-drawer-trigger").click();
    await expect(drawer1).toBeVisible();
    await drawer1.getByRole("button", { name: /Unit 2\b/ }).click();

    await page
      .getByRole("button", { name: /Lanjut ke Cara yang Benar/ })
      .click();
    await page
      .getByRole("button", { name: /Lanjut ke Praktik Langsung/ })
      .click();

    const nextToBeat4Mod1 = page.getByRole("button", {
      name: /Lanjut ke Meja Kerja/,
    });
    await expect(nextToBeat4Mod1).toBeDisabled();

    const card1Group = page.getByRole("group", {
      name: "Pilih kelompok untuk kartu 1",
    });
    const card2Group = page.getByRole("group", {
      name: "Pilih kelompok untuk kartu 2",
    });
    const card3Group = page.getByRole("group", {
      name: "Pilih kelompok untuk kartu 3",
    });

    // Assign WRONG buckets first -> Beat 4 stays locked & wrongHint avoids repeating target bucket label!
    await card1Group.getByRole("button", { name: "Klasifikasi" }).click();
    await card2Group.getByRole("button", { name: "Ukuran & Satuan" }).click();
    await card3Group.getByRole("button", { name: "Konsep & Definisi" }).click();
    await page.getByRole("button", { name: "Periksa Susunan" }).click();

    await expect(page.locator(".ps-pandu-inline--warn")).toContainText(
      "0 dari 3 kartu sudah sesuai",
    );
    await expect(nextToBeat4Mod1).toBeDisabled();
    await expect(page.locator("details.ps-coach-disclosure")).toHaveCount(0);

    const targetLabels = ["Konsep & Definisi", "Klasifikasi", "Ukuran & Satuan"];
    for (let idx = 0; idx < targetLabels.length; idx += 1) {
      const hintEl = page
        .locator(".ps-sort-card")
        .nth(idx)
        .locator(".ps-sort-item-fb.is-wrong");
      await expect(hintEl).toBeVisible();
      const hintText = await hintEl.innerText();
      expect(hintText).not.toContain(targetLabels[idx]!);
    }

    // Assign CORRECT buckets -> Beat 4 unlocks!
    await card1Group.getByRole("button", { name: "Konsep & Definisi" }).click();
    await card2Group.getByRole("button", { name: "Klasifikasi" }).click();
    await card3Group.getByRole("button", { name: "Ukuran & Satuan" }).click();
    await page.getByRole("button", { name: "Periksa Susunan" }).click();

    await expect(page.locator(".ps-pandu-inline--success")).toBeVisible();
    await expect(nextToBeat4Mod1).toBeEnabled();
    await nextToBeat4Mod1.click();

    // Beat 4: Referensi Pembina collapsed by default, JA-02 deep-link, & zero raw EPSS codes visible
    const coachDisclosure1 = page.locator("details.ps-coach-disclosure");
    await expect(coachDisclosure1).toBeVisible();
    await expect(coachDisclosure1.locator("summary")).toHaveText(
      "Referensi Pembina (Opsional)",
    );
    await expect(coachDisclosure1).not.toHaveAttribute("open", "");
    const beat4ToolLink = page.getByRole("link", {
      name: /Buka .* di Alat Kerja/,
    });
    await expect(beat4ToolLink).toBeVisible();
    await expect(beat4ToolLink).toHaveAttribute("href", "/alat-bantu?alat=JA-02");
    const beat4Mod1Text = await page.evaluate(() => document.body.innerText);
    expect(beat4Mod1Text).not.toMatch(/\b\d\.\d\.\d\b/);
    expect(beat4Mod1Text).not.toMatch(/\bKUC-USDS\b/i);

    // 2A-3. Spot-check MOD-01-U4 (ROMANTIK) & MOD-01-U5 (Gate 1): anti-spoiler pre-verify checks
    await page.locator("button.ps-unit-drawer-trigger").click();
    await expect(drawer1).toBeVisible();
    await drawer1.getByRole("button", { name: /Unit 4\b/ }).click();
    await page
      .getByRole("button", { name: /Lanjut ke Cara yang Benar/ })
      .click();
    await page
      .getByRole("button", { name: /Lanjut ke Praktik Langsung/ })
      .click();
    await expect(
      page.getByRole("button", { name: "Verifikasi Keputusan ROMANTIK" }),
    ).toBeVisible();
    await expect(page.locator(".lui-feedback")).toHaveCount(0);
    const u4PreText = await page.locator(".ps-lab-frame").innerText();
    expect(u4PreText).not.toMatch(/\bTEPAT\b/i);
    expect(u4PreText).not.toContain("Ringkasan Jawaban");

    await page.locator("button.ps-unit-drawer-trigger").click();
    await expect(drawer1).toBeVisible();
    await drawer1.getByRole("button", { name: /Unit 5\b/ }).click();
    await page
      .getByRole("button", { name: /Lanjut ke Cara yang Benar/ })
      .click();
    await page
      .getByRole("button", { name: /Lanjut ke Praktik Langsung/ })
      .click();
    await expect(
      page.getByRole("button", { name: "Kunci Keputusan Quality Gate" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Uji Lampu Hijau/i }),
    ).toHaveCount(0);
    await expect(page.locator(".lui-feedback")).toHaveCount(0);
    const u5PreText = await page.locator(".ps-lab-frame").innerText();
    expect(u5PreText).not.toMatch(/\bTEPAT\b/i);
    expect(u5PreText).not.toContain("Ringkasan Jawaban");

    // 2B. /belajar/MOD-02 (Unit 2: LiveRuleToggle + quick-check practice gating)
    await page.goto("/belajar/MOD-02");
    await assertZeroHorizontalOverflow(page);
    await page.locator("button.ps-unit-drawer-trigger").click();
    const drawer2 = page.locator("#ps-unit-switcher-drawer");
    await expect(drawer2).toBeVisible();
    await drawer2.getByRole("button", { name: /Unit 2\b/ }).click();

    // Beat 1 -> Beat 2
    await page
      .getByRole("button", { name: /Lanjut ke Cara yang Benar/ })
      .click();

    const liveCard = page.locator(".ps-live-card");
    await expect(liveCard).toBeVisible();
    await expect(liveCard.locator(".ps-live-headline")).toHaveText(
      "Total Kabupaten Terlihat Anjlok Palsu",
    );
    const ruleBtn = liveCard.getByRole("button", {
      name: /Isi status BELUM_LAPOR dan nilai NA/,
    });
    await expect(ruleBtn).toHaveAttribute("aria-pressed", "false");
    await ruleBtn.click();
    await expect(ruleBtn).toHaveAttribute("aria-pressed", "true");
    await expect(liveCard.locator(".ps-live-headline")).toHaveText(
      "Data Hilang Terpisah, Tapi Unit Belum Dikejar",
    );

    // Beat 2 -> Beat 3 (MOD-02-U2 quick-check)
    await page
      .getByRole("button", { name: /Lanjut ke Praktik Langsung/ })
      .click();

    const nextToBeat4Mod2 = page.getByRole("button", {
      name: /Lanjut ke Meja Kerja/,
    });
    await expect(nextToBeat4Mod2).toBeDisabled();

    // Click WRONG option first -> check -> Lanjut ke Meja Kerja stays DISABLED!
    await page
      .getByRole("radio", { name: /Isi sementara dengan nilai 0/ })
      .click();
    await page.getByRole("button", { name: "Periksa Jawaban" }).click();
    await expect(page.locator(".lui-feedback.is-incorrect")).toBeVisible();
    await expect(nextToBeat4Mod2).toBeDisabled();
    await expect(page.locator("details.ps-coach-disclosure")).toHaveCount(0);

    // Click CORRECT option -> check -> Lanjut ke Meja Kerja unlocks!
    await page
      .getByRole("radio", { name: /Tandai Kecamatan IX dengan status BELUM_LAPOR/ })
      .click();
    await page.getByRole("button", { name: "Periksa Jawaban" }).click();
    await expect(page.locator(".lui-feedback.is-correct")).toBeVisible();
    await expect(nextToBeat4Mod2).toBeEnabled();
    await nextToBeat4Mod2.click();

    // Beat 4: Referensi Pembina collapsed by default & zero raw EPSS codes visible
    const coachDisclosure2 = page.locator("details.ps-coach-disclosure");
    await expect(coachDisclosure2).toBeVisible();
    await expect(coachDisclosure2.locator("summary")).toHaveText(
      "Referensi Pembina (Opsional)",
    );
    await expect(coachDisclosure2).not.toHaveAttribute("open", "");
    const beat4Mod2Text = await page.evaluate(() => document.body.innerText);
    expect(beat4Mod2Text).not.toMatch(/\b\d\.\d\.\d\b/);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Flow 3: Drills (/belajar/penyegaran), Capstone (/belajar/kapston), Job Aids NIK guard (/alat-bantu), Readiness (/kesiapan), and Profile 20 JP (/saya)", async ({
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

    // 3A. /belajar/penyegaran (answer a drill & verify pinned feedback)
    await page.goto("/belajar/penyegaran");
    await assertZeroHorizontalOverflow(page);
    await expect(
      page.getByRole("heading", { level: 1, name: "Latihan Singkat Pengingat" }),
    ).toBeVisible();
    const allCardsTab = page.getByRole("tab", { name: /Semua Kartu/ });
    await allCardsTab.click();
    await expect(allCardsTab).toHaveAttribute("aria-selected", "true");
    await page.locator(".ps-quick-options .ps-player-option").first().click();
    await page.getByRole("button", { name: "Periksa Jawaban" }).click();
    const drillFeedback = page.locator(".ps-flashcard-feedback-wrap");
    await expect(drillFeedback).toBeVisible();
    await expect(
      drillFeedback.getByRole("region", { name: "Penjelasan hasil jawaban" }),
    ).toBeVisible();

    // 3B. /belajar/kapston (audit dossier + 1-of-10 navigator)
    await page.goto("/belajar/kapston");
    await assertZeroHorizontalOverflow(page);
    await expect(
      page.getByRole("heading", { level: 1, name: "Ujian Audit Kasus Data" }),
    ).toBeVisible();
    const navStrip = page.getByRole("navigation", {
      name: "Navigasi temuan audit 01 sampai 10",
    });
    await expect(navStrip.locator("button")).toHaveCount(10);
    await navStrip.getByRole("button", { name: /Temuan 3\b/ }).click();
    await expect(
      navStrip.getByRole("button", { name: /Temuan 3\b/ }),
    ).toHaveAttribute("aria-current", "step");
    await expect(
      page.locator(".ps-audit-card .ps-pill", { hasText: "TEMUAN 03 DARI 10" }),
    ).toBeVisible();

    const isMobile = (page.viewportSize()?.width ?? 0) <= 760;
    if (isMobile) {
      await page.getByRole("tab", { name: "Lihat Berkas" }).click();
    }
    await expect(
      page.getByRole("article", { name: "Berkas simulasi pengajuan data OPD" }),
    ).toBeVisible();

    // 3C. /alat-bantu (deep-link ?alat=JA-07 & ?alat=JA-02, 4 Quick Work Cards, 38 EPSS matrix, anti-NIK guard)
    await page.goto("/alat-bantu?alat=JA-07");
    await assertZeroHorizontalOverflow(page);
    await expect(
      page.getByRole("tab", { name: "Referensi 38 Indikator EPSS" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Referensi 38 Indikator EPSS (38 tampil)",
      }),
    ).toBeVisible();

    await page.goto("/alat-bantu?alat=JA-02");
    await assertZeroHorizontalOverflow(page);
    await expect(
      page.getByRole("tab", { name: "Alat Kerja & Formulir" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Formulir 5 Komponen Standar Data",
      }),
    ).toBeVisible();

    await page.goto("/alat-bantu");
    await assertZeroHorizontalOverflow(page);
    await expect(
      page.getByRole("heading", { level: 1, name: "ALAT KERJA HARIAN OPD" }),
    ).toBeVisible();

    const toolsTab = page.getByRole("tab", { name: "Alat Kerja & Formulir" });
    const matrixTab = page.getByRole("tab", {
      name: "Referensi 38 Indikator EPSS",
    });
    await expect(toolsTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(".ja-quick-card")).toHaveCount(4);

    await matrixTab.click();
    await expect(matrixTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Referensi 38 Indikator EPSS (38 tampil)",
      }),
    ).toBeVisible();

    const searchInput = page.getByLabel(/Cari nama indikator/);
    await searchInput.fill("ROMANTIK");
    await expect(page.locator(".ja-section-title")).not.toContainText(
      "(38 tampil)",
    );
    await expect(
      page.locator(".ja-epss-code", { hasText: "5.2.1" }).first(),
    ).toBeVisible();
    await searchInput.fill("");
    await expect(page.locator(".ja-section-title")).toContainText(
      "(38 tampil)",
    );

    // Switch back to Tools tab and trigger Portfolio Packager NIK guard
    await toolsTab.click();
    await page.getByRole("button", { name: /Kumpulkan Karya 20 JP/ }).click();
    const sampleBox = page.getByLabel(/Tempel Cuplikan CSV/);
    await sampleBox.fill("sim_nik,kecamatan,nilai\n1311021504900001,Sangir,12");
    await expect(page.locator(".ja-guard-status.is-blocked")).toContainText(
      "Diblokir Penjaga Privasi",
    );
    await expect(
      page.getByRole("button", { name: "Unduh Paket Dokumen (.json)" }),
    ).toBeDisabled();
    await expect(
      page.getByRole("button", { name: "Simpan Ringkasan Penilaian Anonim" }),
    ).toBeDisabled();

    await page.getByRole("button", { name: "Muat Contoh Aman" }).click();
    await expect(
      page.locator(".ja-guard-status.is-clean").first(),
    ).toContainText("Lolos Pemeriksaan Privasi");
    await expect(
      page.getByRole("button", { name: "Unduh Paket Dokumen (.json)" }),
    ).toBeEnabled();

    // 3D. /kesiapan (anonymous cohort view & plain-language structural notice)
    await page.goto("/kesiapan");
    await assertZeroHorizontalOverflow(page);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "KESIAPAN TIM & KLINIK DATA",
      }),
    ).toBeVisible();
    const noticeRegion = page.getByRole("region", {
      name: "Catatan Peran Pelatihan dan Kebijakan Pimpinan",
    });
    await expect(noticeRegion).toBeVisible();
    await expect(noticeRegion).toContainText(
      "Peningkatan Indeks Pembangunan Statistik (IPS) Daerah",
    );
    await expect(
      page.getByRole("article", { name: "Pemetaan Awal" }),
    ).toBeVisible();
    await expect(
      page.getByRole("article", { name: "Daya Ingat Materi" }),
    ).toBeVisible();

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

    // 3E. /saya (20 JP checklist default Belum Diunggah, identity/OPD/clinic note fields, & offline JSON backup)
    await page.goto("/saya");
    await assertZeroHorizontalOverflow(page);
    const jpSection = page.getByRole("region", {
      name: "Progres Sertifikat 20 JP Saya",
    });
    await expect(jpSection).toBeVisible();
    await expect(jpSection.getByText("Lulus Ujian Studi Kasus")).toBeVisible();
    await expect(jpSection.getByText("Ikut 2x Klinik Data")).toBeVisible();
    await expect(
      jpSection.getByText("Karya Nyata OPD Lolos Cek Privasi"),
    ).toBeVisible();
    await expect(jpSection.getByText("Belum Diunggah")).toBeVisible();
    await expect(jpSection.getByText("Tertahan Privasi")).toHaveCount(0);

    const clinicNoteField = page.getByLabel(/Catatan Pembina \/ Verifikator BPS/);
    await expect(clinicNoteField).toBeVisible();
    await expect(clinicNoteField).toBeEditable();

    const displayNameField = page.getByLabel("Nama Tampilan");
    await expect(displayNameField).toBeVisible();
    await expect(displayNameField).toBeEditable();
    await expect(displayNameField).toHaveValue("Rahmi");

    const opdSelectField = page.getByLabel("OPD / Instansi");
    await expect(opdSelectField).toBeVisible();
    expect(await opdSelectField.locator("option").count()).toBeGreaterThanOrEqual(5);

    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Simpan Cadangan ke Perangkat" })
      .click();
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

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("Flow 4: Service Worker offline reload & plain-copy compliance across all key learner routes", async ({
    page,
    context,
  }) => {
    const plainCopyRoutes = [
      "/",
      "/beranda",
      "/belajar",
      "/belajar/MOD-01",
      "/belajar/MOD-02",
      "/belajar/penyegaran",
      "/belajar/kapston",
      "/alat-bantu",
      "/kesiapan",
      "/saya",
    ] as const;

    for (const route of plainCopyRoutes) {
      const response = await page.goto(route);
      expect(response?.status(), `${route} status`).toBe(200);
      await assertZeroHorizontalOverflow(page);
      await assertPlainLearnerCopy(page, route);
    }

    // Verify SW registration and offline reload of cached routes
    await page.goto("/alat-bantu");
    const swReady = await page.evaluate(async () => {
      if (!("serviceWorker" in navigator)) return false;
      const reg = await navigator.serviceWorker.ready;
      return Boolean(reg.active);
    });
    expect(swReady).toBe(true);

    const hasController = await page.evaluate(() =>
      Boolean(navigator.serviceWorker.controller),
    );
    if (!hasController) {
      await page.reload({ waitUntil: "load" });
      await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    }

    try {
      await context.setOffline(true);
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(
        page.getByRole("heading", { level: 1, name: "ALAT KERJA HARIAN OPD" }),
      ).toBeVisible();
      await expect(page.locator(".ja-quick-card")).toHaveCount(4);
    } finally {
      await context.setOffline(false);
    }
  });
});
