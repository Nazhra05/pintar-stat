import "dotenv/config";
import { expect, test, type Page } from "@playwright/test";
import { Pool } from "pg";

const DEMO_PARTICIPANT_EMAIL = "walidata.diskominfo@solsel.local";
const PILOT_LAB_SLUGS = ["metadata-statistik", "dokumentasi-proses-data"] as const;

interface ProgressRowSnapshot {
  concept_id: string;
  status: string;
  best_score: number;
  attempt_count: number;
  completed_at: Date | null;
  updated_at: Date;
}

interface ActivityDayRowSnapshot {
  activity_date: string;
  completed_concepts: number;
  minutes_spent: number;
  created_at: Date;
}

async function withRestoredDemoDbState(run: () => Promise<void>) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for Concept Lab E2E DB restoration.");
  }

  const pool = new Pool({ connectionString: databaseUrl });
  const client = await pool.connect();

  let userId: string | null = null;
  let lastActiveAt: Date | null = null;
  let pilotConceptIds: string[] = [];
  let progressSnapshot: ProgressRowSnapshot[] = [];
  let activitySnapshot: ActivityDayRowSnapshot[] = [];
  let lockAcquired = false;

  try {
    await client.query("SELECT pg_advisory_lock(90210)");
    lockAcquired = true;

    const userRes = await client.query<{ id: string; last_active_at: Date | null }>(
      "SELECT id, last_active_at FROM users WHERE email = $1 LIMIT 1",
      [DEMO_PARTICIPANT_EMAIL],
    );
    userId = userRes.rows[0]?.id ?? null;
    lastActiveAt = userRes.rows[0]?.last_active_at ?? null;

    if (userId) {
      const conceptRes = await client.query<{ id: string }>(
        "SELECT id FROM concepts WHERE slug = ANY($1::text[])",
        [PILOT_LAB_SLUGS],
      );
      pilotConceptIds = conceptRes.rows.map((row) => row.id);

      if (pilotConceptIds.length > 0) {
        const progRes = await client.query<ProgressRowSnapshot>(
          "SELECT concept_id, status, best_score, attempt_count, completed_at, updated_at FROM progress WHERE user_id = $1 AND concept_id = ANY($2::uuid[])",
          [userId, pilotConceptIds],
        );
        progressSnapshot = progRes.rows;
      }

      const actRes = await client.query<ActivityDayRowSnapshot>(
        "SELECT activity_date::text AS activity_date, completed_concepts, minutes_spent, created_at FROM activity_days WHERE user_id = $1",
        [userId],
      );
      activitySnapshot = actRes.rows;
    }

    await run();
  } finally {
    try {
      if (userId) {
        await client.query("BEGIN");
        try {
          if (pilotConceptIds.length > 0) {
            await client.query(
              "DELETE FROM progress WHERE user_id = $1 AND concept_id = ANY($2::uuid[])",
              [userId, pilotConceptIds],
            );
            for (const row of progressSnapshot) {
              await client.query(
                "INSERT INTO progress (user_id, concept_id, status, best_score, attempt_count, completed_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7)",
                [
                  userId,
                  row.concept_id,
                  row.status,
                  row.best_score,
                  row.attempt_count,
                  row.completed_at,
                  row.updated_at,
                ],
              );
            }
          }

          await client.query("DELETE FROM activity_days WHERE user_id = $1", [userId]);
          for (const row of activitySnapshot) {
            await client.query(
              "INSERT INTO activity_days (user_id, activity_date, completed_concepts, minutes_spent, created_at) VALUES ($1, $2::date, $3, $4, $5)",
              [
                userId,
                row.activity_date,
                row.completed_concepts,
                row.minutes_spent,
                row.created_at,
              ],
            );
          }

          await client.query("UPDATE users SET last_active_at = $1 WHERE id = $2", [
            lastActiveAt,
            userId,
          ]);
          await client.query("COMMIT");
        } catch (restoreError) {
          await client.query("ROLLBACK");
          throw restoreError;
        }
      }
    } finally {
      try {
        if (lockAcquired) {
          await client.query("SELECT pg_advisory_unlock(90210)");
        }
      } finally {
        client.release();
        await pool.end();
      }
    }
  }
}

async function withSharedDemoDbReadLock(run: () => Promise<void>) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    await run();
    return;
  }

  const pool = new Pool({ connectionString: databaseUrl });
  const client = await pool.connect();
  let lockAcquired = false;

  try {
    await client.query("SELECT pg_advisory_lock_shared(90210)");
    lockAcquired = true;
    await run();
  } finally {
    try {
      if (lockAcquired) {
        await client.query("SELECT pg_advisory_unlock_shared(90210)");
      }
    } finally {
      client.release();
      await pool.end();
    }
  }
}

async function assertCleanLayoutAndImages(page: Page) {
  const metrics = await page.evaluate(() => {
    const images = Array.from(document.querySelectorAll("img"));
    const brokenImages = images
      .filter((img) => !img.complete || img.naturalWidth <= 0)
      .map((img) => img.getAttribute("src") ?? img.alt);

    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      brokenImages,
    };
  });

  expect(metrics.brokenImages).toEqual([]);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
}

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
  await withSharedDemoDbReadLock(async () => {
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

test("plays full 5-stage Metadata Concept Lab and persists completion to PostgreSQL", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await withRestoredDemoDbState(async () => {
    await page.goto("/");
    await page.getByRole("tab", { name: /Unit 2/i }).click();
    await page.locator('[data-node-slug="metadata-statistik"]').click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const enterLabLink = dialog.getByRole("link", {
      name: /Masuk Concept Lab/i,
    });
    await expect(enterLabLink).toBeVisible();
    await enterLabLink.click();

    await expect(page).toHaveURL(/\/lab\/metadata-statistik$/, {
      timeout: 30_000,
    });
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Angka di Meja Rapat yang Membingungkan",
      }),
    ).toBeVisible({ timeout: 30_000 });
    await assertCleanLayoutAndImages(page);

    // Ketukan 1: Trigger (reveal)
    await page
      .getByRole("button", { name: /Buka Lapisan 1: Satuan & Unit Observasi/i })
      .click();
    await page
      .getByRole("button", { name: /Buka Lapisan 2: Periode Rujukan/i })
      .click();
    await expect(
      page.getByText(/Angka yang sama menjadi langsung dapat dibaca/i),
    ).toBeVisible();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 2: Explore (manipulate)
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Satu Objek, Makna Berubah Saat Batasannya Bergeser",
      }),
    ).toBeVisible();
    const defSwitch = page.getByRole("switch", {
      name: /Samakan Definisi Operasional/i,
    });
    await defSwitch.click();
    await expect(defSwitch).toHaveAttribute("aria-checked", "true");
    await expect(
      page.getByText("Selisih 165 angka langsung terjawab").first(),
    ).toBeVisible();
    await page
      .getByRole("button", {
        name: /Karena definisi kriteria yang dihitung dan periode potong datanya berbeda tanpa keterangan tertulis/i,
      })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 3: Observe (compare)
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Enam Bulan Kemudian di Rapat Pimpinan OPD",
      }),
    ).toBeVisible();
    await page
      .getByRole("button", {
        name: /Pengetahuan cara menghitung dan menafsirkan angka tetap terjaga meski pengelola data berganti/i,
      })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 4: Understand (formal_concept)
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Metadata Statistik Sektoral (MS-Keg, MS-Var, MS-Ind)",
      }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Paham, Lanjut ke Uji Konteks Baru" })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 5: Transfer (diagnose)
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Uji Kasus Baru: Periksa Grafik Kondisi Jalan OPD",
      }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: /Rumus Pembilang & Penyebut \(MS-Ind\)/i })
      .click();
    await page
      .getByRole("button", { name: /Periode Rujukan & Tanggal Kondisi/i })
      .click();
    await expect(page.getByText("2 dari 2 temuan")).toBeVisible();

    const saveResponsePromise = page.waitForResponse(
      (res) =>
        res.url().includes("/api/concept-labs/progress") &&
        res.request().method() === "POST",
    );
    await page.getByRole("button", { name: "Selesaikan Lab" }).click();

    const saveResponse = await saveResponsePromise;
    expect(saveResponse.status()).toBe(200);

    await expect(page.getByText("Concept Lab Selesai")).toBeVisible();
    await expect(page.getByText("100%")).toBeVisible();
    await expect(page.getByText("Tersimpan otomatis ke database")).toBeVisible();
    await assertCleanLayoutAndImages(page);
  });
});

test("plays full 5-stage Dokumentasi Concept Lab, persists to PostgreSQL, and syncs dashboard after reload", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await withRestoredDemoDbState(async () => {
    await page.goto("/lab/dokumentasi-proses-data");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Saat Petugas Data Harus Mutasi Mendadak",
      }),
    ).toBeVisible();
    await assertCleanLayoutAndImages(page);

    // Ketukan 1: Trigger (compare)
    await page
      .getByRole("button", {
        name: /OPD B menyimpan catatan alur proses dari pengumpulan hingga penyajian/i,
      })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 2: Explore (reveal 3 layers)
    await page
      .getByRole("button", { name: /Buka Lapisan 1: Identifikasi Kebutuhan/i })
      .click();
    await page
      .getByRole("button", { name: /Buka Lapisan 2: Pengumpulan Data/i })
      .click();
    await page
      .getByRole("button", { name: /Buka Lapisan 3: Pemeriksaan & Validasi/i })
      .click();
    await expect(
      page.getByText(/Dokumentasi proses bukan mengarang laporan tebal/i),
    ).toBeVisible();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 3: Observe (manipulate)
    const logSwitch = page.getByRole("switch", {
      name: /Sertakan Log Pemeriksaan & Koreksi/i,
    });
    await logSwitch.click();
    await expect(logSwitch).toHaveAttribute("aria-checked", "true");
    await page
      .getByRole("button", {
        name: /Karena catatan yang ditulis saat kejadian berlangsung jauh lebih akurat/i,
      })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 4: Understand (formal_concept)
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Dokumentasi Proses Bisnis Statistik (GSBPM)",
      }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Paham, Lanjut ke Uji Konteks Baru" })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // Ketukan 5: Transfer (diagnose)
    await page
      .getByRole("button", {
        name: /Tahap Pemeriksaan: Aturan Cek Anomali & Pembersihan/i,
      })
      .click();
    await page
      .getByRole("button", {
        name: /Tahap Penyebarluasan: Identifikasi File Final & Tanggal Rilis/i,
      })
      .click();
    await expect(page.getByText("2 dari 2 temuan")).toBeVisible();

    const saveResponsePromise = page.waitForResponse(
      (res) =>
        res.url().includes("/api/concept-labs/progress") &&
        res.request().method() === "POST",
    );
    await page.getByRole("button", { name: "Selesaikan Lab" }).click();

    const saveResponse = await saveResponsePromise;
    expect(saveResponse.status()).toBe(200);
    await expect(page.getByText("Tersimpan otomatis ke database")).toBeVisible();
    await assertCleanLayoutAndImages(page);

    // Kembali ke jalur belajar & reload dari PostgreSQL
    await page
      .getByRole("link", { name: "Kembali ke Jalur Belajar" })
      .click();
    await expect(page).toHaveURL(/\/$/);
    await page.reload();

    const unit2Tab = page.getByRole("tab", { name: /Unit 2.*2\/3 selesai/i });
    await expect(unit2Tab).toBeVisible();
    await unit2Tab.click();
    await expect(unit2Tab).toHaveAttribute("aria-selected", "true");
    const dokNode = page.locator('[data-node-slug="dokumentasi-proses-data"]');
    await expect(dokNode).toBeVisible();
    await dokNode.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Selesai · Skor terbaik 100%")).toBeVisible();
    await assertCleanLayoutAndImages(page);
  });
});
