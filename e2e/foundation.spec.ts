import { expect, test } from "@playwright/test";

test("renders PINTAR-STAT interactive learning journey cleanly with zero horizontal overflow", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);

  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(
    page.getByRole("heading", { level: 1, name: "Sadar Data di Meja Kerja" }),
  ).toBeVisible();

  const layoutMetrics = await page.evaluate(() => {
    const images = Array.from(document.querySelectorAll("img"));
    const brokenImages = images
      .filter((img) => !img.complete || img.naturalWidth <= 0)
      .map((img) => img.getAttribute("src") ?? img.alt);

    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      imageCount: images.length,
      brokenImages,
    };
  });

  expect(layoutMetrics.imageCount).toBeGreaterThanOrEqual(2);
  expect(layoutMetrics.brokenImages).toEqual([]);
  expect(layoutMetrics.scrollWidth).toBeLessThanOrEqual(
    layoutMetrics.clientWidth,
  );
});

test("supports interactive Cuplikan 1 Menit dialog on learning journey node", async ({
  page,
}) => {
  await page.goto("/");

  const firstNode = page.locator('[data-node-slug="data-meja-kerja"]');
  await expect(firstNode).toBeVisible();
  await firstNode.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/Cuplikan 1 Menit/i)).toBeVisible();

  await dialog
    .getByRole("button", {
      name: /Menuliskan satuan dan tahun data langsung pada judul atau kepala kolom/i,
    })
    .click();

  await expect(
    dialog.getByText(
      /Tepat\. Satuan dan tahun di kepala kolom membuat siapa pun langsung memahami konteks angka/i,
    ),
  ).toBeVisible();

  await dialog.getByRole("button", { name: "Tutup dialog" }).click();
  await expect(dialog).toBeHidden();
});

test("navigates across all 4 dashboard views and verifies live interactions without overflow", async ({
  page,
}) => {
  await page.goto("/");

  // 1. Peringkat OPD + Toggle Semua Waktu
  await page.locator('[data-tab="peringkat"]:visible').click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Peringkat Kolaborasi OPD" }),
  ).toBeVisible();
  await expect(page.getByText("Belum mulai minggu ini")).toBeVisible();

  const allTimeButton = page.getByRole("button", { name: "Semua Waktu" });
  await allTimeButton.click();
  await expect(allTimeButton).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("38%")).toBeVisible();

  const peringkatOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(peringkatOverflow.scrollWidth).toBeLessThanOrEqual(
    peringkatOverflow.clientWidth,
  );

  // 2. Pencapaian + Modal Pratinjau Kredensial
  await page.locator('[data-tab="pencapaian"]:visible').click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Dompet Pencapaian & Kredensial",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Prinsip SDI", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.getByText("28%", { exact: true })).toBeVisible();

  await page
    .getByRole("button", { name: /Praktisi Metadata Statistik Sektoral/i })
    .click();
  const credentialDialog = page.getByRole("dialog");
  await expect(credentialDialog).toBeVisible();
  await expect(
    credentialDialog.getByText("Pratinjau Kredensial Siap Tunjuk Atasan"),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(credentialDialog).toBeHidden();

  const pencapaianOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(pencapaianOverflow.scrollWidth).toBeLessThanOrEqual(
    pencapaianOverflow.clientWidth,
  );

  // 3. Utilitas + Ceklis Review Interaktif + Modal Struktur Excel + Zero Overflow
  await page.locator('[data-tab="utilitas"]:visible').click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Kotak Alat Meja Kerja OPD" }),
  ).toBeVisible();

  const readinessText = page.getByTestId("checklist-readiness-percent");
  await expect(readinessText).toContainText("50% siap (3/6)");

  await page
    .getByLabel(/Periode rujukan dan tanggal potong data dicantumkan/i)
    .click();
  await expect(readinessText).toContainText("67% siap (4/6)");

  await page.getByRole("button", { name: "Lihat Contoh Struktur" }).click();
  const structureDialog = page.getByRole("dialog");
  await expect(structureDialog).toBeVisible();
  await expect(
    structureDialog.getByText("Struktur Rapi Datar (Direkomendasikan)"),
  ).toBeVisible();
  await structureDialog.getByRole("button", { name: "Tutup Panduan" }).click();
  await expect(structureDialog).toBeHidden();

  const utilitasOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(utilitasOverflow.scrollWidth).toBeLessThanOrEqual(
    utilitasOverflow.clientWidth,
  );
});

test("completes Unit 2 active node atomically to earn +25 points and unlock clinic ticket", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.locator("span:visible", { hasText: "170 poin" }),
  ).toBeVisible();

  await page.getByRole("tab", { name: /Unit 2/i }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Metadata & Dokumentasi" }),
  ).toBeVisible();

  const unit2CurrentNode = page.locator('[data-node-slug="dokumentasi-proses-data"]');
  await expect(unit2CurrentNode).toBeVisible();
  await unit2CurrentNode.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  await dialog
    .getByRole("button", {
      name: /Agar staf pengganti tetap bisa mengulang metode yang konsisten saat ada mutasi/i,
    })
    .click();

  const completeButton = dialog.getByRole("button", {
    name: /Tandai Selesai \(\+25 poin\)/i,
  });
  await expect(completeButton).toBeVisible();
  await completeButton.click();
  await expect(dialog).toBeHidden();

  await expect(
    page.locator("span:visible", { hasText: "195 poin" }),
  ).toBeVisible();

  await page.locator('[data-tab="utilitas"]:visible').click();
  await expect(
    page.getByText("Siap Jadwalkan Sesi 15 Menit", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Terbuka · Siap jadwalkan sesi 15 menit bersama Pembina BPS\./i),
  ).toBeVisible();
});

test("serves a valid PWA manifest and reachable PNG icons", async ({
  request,
}) => {
  const manifestRes = await request.get("/manifest.webmanifest");
  expect(manifestRes.status()).toBe(200);

  const manifest = (await manifestRes.json()) as {
    short_name?: string;
    display?: string;
    theme_color?: string;
    icons?: Array<{ src: string }>;
  };

  expect(manifest.short_name).toBe("PINTAR-STAT");
  expect(manifest.display).toBe("standalone");
  expect(manifest.theme_color).toBe("#0093DD");
  expect(manifest.icons?.length).toBeGreaterThanOrEqual(2);

  for (const icon of manifest.icons ?? []) {
    const iconRes = await request.get(icon.src);
    expect(iconRes.status()).toBe(200);
  }
});
