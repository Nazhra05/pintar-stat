export type PrivacyViolationCode =
  | "RAW_NIK"
  | "PERSONAL_IDENTIFIER"
  | "SMALL_CELL_DISCLOSURE";

export interface PrivacyViolation {
  code: PrivacyViolationCode;
  path: string;
  message: string;
  sample?: string;
}

export interface PrivacyScanResult {
  clean: boolean;
  violations: PrivacyViolation[];
}

const SYNTHETIC_SIM_NIK_TOKEN_RE = /\bSIM-NIK-([A-Za-z0-9.-]+)\b/gi;
const CONTINUOUS_16_DIGIT_RE = /(?<!\d)\d{16}(?!\d)/;
const FORMATTED_16_DIGIT_RE =
  /(?<!\d)(?:\d{4}[-.\s]\d{4}[-.\s]\d{4}[-.\s]\d{4}|\d{6}[-.\s]\d{6}[-.\s]\d{4}|\d{2}[-.\s]\d{2}[-.\s]\d{2}[-.\s]\d{6}[-.\s]\d{4})(?!\d)/;
const INDONESIAN_MOBILE_RE = /(?<!\d)(?:\+62|62|0)8[1-9](?:[-\s]?\d){7,11}(?!\d)/;
const EMAIL_ADDRESS_RE = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;

const PERSONAL_IDENTIFIER_TOKENS = new Set([
  "nik",
  "no_kk",
  "nomor_kk",
  "kk",
  "kartu_keluarga",
  "ktp",
  "no_ktp",
  "nomor_ktp",
  "nama",
  "nama_lengkap",
  "nama_penerima",
  "nama_pasien",
  "nama_penduduk",
  "nama_warga",
  "nama_responden",
  "nama_kepala_keluarga",
  "alamat",
  "alamat_lengkap",
  "alamat_rumah",
  "alamat_domisili",
  "email",
  "surel",
  "kontak",
  "hp",
  "no_hp",
  "nomor_hp",
  "telp",
  "no_telp",
  "telepon",
  "no_telepon",
  "nomor_telepon",
  "whatsapp",
  "wa",
  "no_wa",
  "nomor_wa",
  "koordinat_rumah",
]);

const SAFE_AGGREGATE_NAME_HEADERS = new Set([
  "nama_opd",
  "nama_instansi",
  "nama_dinas",
  "nama_unit",
  "nama_unit_kerja",
  "nama_kegiatan",
  "nama_indikator",
  "nama_variabel",
  "nama_satuan",
  "nama_wilayah",
  "nama_kecamatan",
  "nama_kabupaten",
  "nama_kota",
  "nama_provinsi",
  "nama_desa",
  "nama_kelurahan",
  "nama_nagari",
  "nama_tabel",
  "nama_dataset",
  "nama_program",
  "nama_layanan",
  "nama_sektor",
  "nama_indikator_pembangun",
  "nama_variabel_pembangun",
  "nama_publikasi",
]);

const PERSONAL_IDENTIFIER_PREFIXES = [
  "alamat_",
  "nama_",
  "email_",
  "surel_",
  "no_hp_",
  "nomor_hp_",
  "nik_",
  "ktp_",
  "no_ktp_",
  "nomor_ktp_",
  "telp_",
  "no_telp_",
  "telepon_",
  "no_telepon_",
  "wa_",
  "no_wa_",
  "nomor_wa_",
];

const PERSONAL_IDENTIFIER_SUFFIXES = [
  "_nik",
  "_ktp",
  "_no_hp",
  "_hp",
  "_telp",
  "_telepon",
  "_wa",
  "_email",
  "_surel",
  "_alamat",
];

const GRANULAR_GEO_OR_GROUP_TOKENS = [
  "desa",
  "kelurahan",
  "nagari",
  "jorong",
  "dusun",
  "rt",
  "rw",
  "asal_sma",
  "sekolah",
  "puskesmas",
  "fasyankes",
  "jenis_kerentanan",
  "jenis_disabilitas",
];

const SENSITIVE_COUNT_TOKENS = [
  "jumlah",
  "kasus",
  "penerima",
  "disabilitas",
  "kekerasan",
  "odgj",
  "hiv",
  "bansos",
  "miskin",
  "korban",
  "pasien",
  "pelanggaran",
  "kerentanan",
];

const NON_CELL_METADATA_TOKENS = [
  "tahun",
  "year",
  "bulan",
  "month",
  "kode",
  "id",
  "no",
  "nomor",
  "role_tier",
  "roletier",
  "skor",
  "score",
  "jp",
  "attempts",
  "domain",
  "level",
];

function normalizeToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_")
    .replace(/[^a-z0-9_]/g, "");
}

function isSyntheticSimNikHeaderOrKey(raw: string): boolean {
  const normalized = normalizeToken(raw);
  return normalized === "sim_nik" || normalized.startsWith("sim_nik_");
}

const SENSITIVE_COUNT_TOKEN_SET = new Set(SENSITIVE_COUNT_TOKENS);

function stripSafeSyntheticSimNikTokens(raw: string): string {
  return raw.replace(SYNTHETIC_SIM_NIK_TOKEN_RE, (full, suffix: string) => {
    const digitCount = suffix.replace(/\D/g, "").length;
    if (suffix.length <= 8 && !suffix.includes(".") && digitCount < 16) {
      return " ";
    }
    return full;
  });
}

function redactPathSegment(segment: string): string {
  if (
    CONTINUOUS_16_DIGIT_RE.test(segment) ||
    FORMATTED_16_DIGIT_RE.test(segment) ||
    /\d{8,}/.test(segment)
  ) {
    return "[REDACTED_KEY]";
  }
  return segment;
}

function isPersonalIdentifierKeyOrHeader(raw: string): boolean {
  if (isSyntheticSimNikHeaderOrKey(raw)) return false;
  const normalized = normalizeToken(raw);
  if (!normalized) return false;
  if (SAFE_AGGREGATE_NAME_HEADERS.has(normalized)) return false;
  if (PERSONAL_IDENTIFIER_TOKENS.has(normalized)) return true;
  if (normalized.includes("sim_nik")) return false;
  if (PERSONAL_IDENTIFIER_PREFIXES.some((prefix) => normalized.startsWith(prefix))) {
    return true;
  }
  if (PERSONAL_IDENTIFIER_SUFFIXES.some((suffix) => normalized.endsWith(suffix))) {
    return true;
  }
  return false;
}

function hasGranularGeoOrCrossTabKey(keys: readonly string[]): boolean {
  return keys.some((key) => {
    if (isPersonalIdentifierKeyOrHeader(key)) return true;
    const normalized = normalizeToken(key);
    return GRANULAR_GEO_OR_GROUP_TOKENS.some(
      (token) =>
        normalized === token ||
        normalized.startsWith(`${token}_`) ||
        normalized.endsWith(`_${token}`),
    );
  });
}

function isSensitiveCountKey(key: string): boolean {
  const normalized = normalizeToken(key);
  if (!normalized) return false;
  if (
    NON_CELL_METADATA_TOKENS.some(
      (meta) =>
        normalized === meta ||
        normalized.startsWith(`${meta}_`) ||
        normalized.endsWith(`_${meta}`),
    )
  ) {
    return false;
  }
  const parts = normalized.split("_");
  return parts.some((part) => SENSITIVE_COUNT_TOKEN_SET.has(part));
}

function parseSmallCellNumber(value: unknown): number | null {
  if (typeof value === "number") {
    if (Number.isInteger(value) && (value === 1 || value === 2)) {
      return value;
    }
    return null;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    const match = /^0*([12])(?:\s+[a-zA-Z]+)?$/.exec(trimmed);
    if (match) {
      return Number(match[1]);
    }
    return null;
  }
  return null;
}

type CsvDelimiter = "," | ";" | "\t";

function countUnquotedDelimiter(line: string, target: CsvDelimiter): number {
  let count = 0;
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === target && !inQuotes) {
      count += 1;
    }
  }
  return count;
}

function detectCsvDelimiter(line: string): CsvDelimiter | null {
  const tabCount = countUnquotedDelimiter(line, "\t");
  const semiCount = countUnquotedDelimiter(line, ";");
  const commaCount = countUnquotedDelimiter(line, ",");
  if (tabCount === 0 && semiCount === 0 && commaCount === 0) return null;
  if (tabCount >= semiCount && tabCount >= commaCount && tabCount > 0) {
    return "\t";
  }
  if (semiCount > commaCount) return ";";
  return ",";
}

function splitCsvLine(line: string, delimiter: CsvDelimiter): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}

function checkRawNikInString(
  raw: string,
  path: string,
  violations: PrivacyViolation[],
): void {
  const sanitized = stripSafeSyntheticSimNikTokens(raw);
  if (
    CONTINUOUS_16_DIGIT_RE.test(sanitized) ||
    FORMATTED_16_DIGIT_RE.test(sanitized)
  ) {
    violations.push({
      code: "RAW_NIK",
      path,
      message:
        "Terdeteksi pola 16 digit NIK warga. Hapus atau ganti dengan placeholder sintetis SIM-NIK.",
    });
  }
}

function checkPhoneInString(
  raw: string,
  path: string,
  violations: PrivacyViolation[],
): void {
  const sanitized = stripSafeSyntheticSimNikTokens(raw);
  if (INDONESIAN_MOBILE_RE.test(sanitized)) {
    violations.push({
      code: "PERSONAL_IDENTIFIER",
      path,
      message:
        "Terdeteksi nomor ponsel pribadi (08x/+628x). Identitas kontak langsung dilarang masuk berkas pelatihan.",
    });
  }
}

function checkEmailInString(
  raw: string,
  path: string,
  violations: PrivacyViolation[],
): void {
  if (EMAIL_ADDRESS_RE.test(raw)) {
    violations.push({
      code: "PERSONAL_IDENTIFIER",
      path,
      message:
        "Terdeteksi alamat email/surel pribadi. Identitas kontak langsung dilarang masuk berkas pelatihan.",
    });
  }
}

function scanStructuredRow(
  row: Record<string, unknown>,
  path: string,
  violations: PrivacyViolation[],
): void {
  const keys = Object.keys(row);
  const granularRow = hasGranularGeoOrCrossTabKey(keys);

  for (const [key, value] of Object.entries(row)) {
    const entryPath = `${path}.${redactPathSegment(key)}`;
    if (CONTINUOUS_16_DIGIT_RE.test(key) || FORMATTED_16_DIGIT_RE.test(key)) {
      violations.push({
        code: "RAW_NIK",
        path: entryPath,
        message: "Terdeteksi 16 digit NIK pada nama kolom/kunci data.",
      });
    }
    if (isPersonalIdentifierKeyOrHeader(key)) {
      violations.push({
        code: "PERSONAL_IDENTIFIER",
        path: entryPath,
        message:
          "Kolom data memuat pengenal pribadi warga yang melanggar proteksi mikrodata (UU 16/1997 Ps. 21 & UU 27/2022).",
      });
    }

    if (granularRow && isSensitiveCountKey(key)) {
      const smallCell = parseSmallCellNumber(value);
      if (smallCell !== null) {
        violations.push({
          code: "SMALL_CELL_DISCLOSURE",
          path: entryPath,
          message: `Terdeteksi sel kecil sensitif bernilai n=${smallCell} pada baris wilayah/rincian granul. Gunakan agregasi kecamatan atau supresi '<3' / '*'.`,
        });
      }
    }

    scanValue(value, entryPath, violations);
  }
}

function scanCsvLikeString(
  text: string,
  path: string,
  violations: PrivacyViolation[],
): void {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[ ]+|[ ]+$/g, ""))
    .filter((line) => line.trim().length > 0);
  if (lines.length === 0) return;

  let headerIdx = -1;
  let delimiter: CsvDelimiter | null = null;
  let headers: string[] = [];

  for (let i = 0; i < lines.length; i += 1) {
    const candidateDelimiter = detectCsvDelimiter(lines[i]!);
    if (!candidateDelimiter) continue;
    const candidateHeaders = splitCsvLine(lines[i]!, candidateDelimiter);
    if (candidateHeaders.length >= 2) {
      headerIdx = i;
      delimiter = candidateDelimiter;
      headers = candidateHeaders;
      break;
    }
  }

  if (headerIdx < 0 || !delimiter || headers.length < 2) return;

  for (let colIdx = 0; colIdx < headers.length; colIdx += 1) {
    const header = headers[colIdx]!;
    if (isPersonalIdentifierKeyOrHeader(header)) {
      violations.push({
        code: "PERSONAL_IDENTIFIER",
        path: `${path}.header[${colIdx}]`,
        message: "Header CSV memuat pengenal pribadi warga yang dilarang.",
      });
    }
  }

  const granularCsv = hasGranularGeoOrCrossTabKey(headers);
  if (!granularCsv || headerIdx + 1 >= lines.length) return;

  for (let rowIdx = headerIdx + 1; rowIdx < lines.length; rowIdx += 1) {
    const cells = splitCsvLine(lines[rowIdx]!, delimiter);
    for (let colIdx = 0; colIdx < headers.length; colIdx += 1) {
      const header = headers[colIdx] ?? "";
      const cell = cells[colIdx] ?? "";
      if (isSensitiveCountKey(header)) {
        const smallCell = parseSmallCellNumber(cell);
        if (smallCell !== null) {
          violations.push({
            code: "SMALL_CELL_DISCLOSURE",
            path: `${path}.row[${rowIdx}].col[${colIdx}]`,
            message: `Baris CSV memuat sel kecil sensitif n=${smallCell} pada kolom rincian sensitif.`,
          });
        }
      }
    }
  }
}

function scanValue(
  value: unknown,
  path: string,
  violations: PrivacyViolation[],
): void {
  if (value === null || value === undefined) return;

  if (typeof value === "string") {
    checkRawNikInString(value, path, violations);
    checkPhoneInString(value, path, violations);
    checkEmailInString(value, path, violations);
    scanCsvLikeString(value, path, violations);
    return;
  }

  if (typeof value === "number") {
    if (
      Number.isFinite(value) &&
      Math.trunc(value) === value &&
      CONTINUOUS_16_DIGIT_RE.test(String(value))
    ) {
      violations.push({
        code: "RAW_NIK",
        path,
        message:
          "Terdeteksi angka numerik 16 digit menyerupai NIK warga pada payload.",
      });
    }
    return;
  }

  if (typeof value === "bigint") {
    if (CONTINUOUS_16_DIGIT_RE.test(value.toString())) {
      violations.push({
        code: "RAW_NIK",
        path,
        message: "Terdeteksi nilai bigint 16 digit menyerupai NIK warga.",
      });
    }
    return;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      scanValue(value[i], `${path}[${i}]`, violations);
    }
    return;
  }

  if (typeof value === "object") {
    scanStructuredRow(value as Record<string, unknown>, path, violations);
  }
}

/**
 * Deterministic client/server scanner enforcing JA-06 Citizen Microdata Privacy Isolation
 * (UU 16/1997 Ps. 21 & UU 27/2022 PDP) before saving or exporting any Tier 3B dossier.
 */
export function scanCitizenMicrodata(input: unknown): PrivacyScanResult {
  const violations: PrivacyViolation[] = [];
  scanValue(input, "payload", violations);

  // Deduplicate identical (code, path) entries while preserving order.
  const seen = new Set<string>();
  const deduped: PrivacyViolation[] = [];
  for (const v of violations) {
    const key = `${v.code}::${v.path}`;
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(v);
    }
  }

  return {
    clean: deduped.length === 0,
    violations: deduped,
  };
}

/**
 * Throws a descriptive privacy violation error if any NIK, personal identifier,
 * or small-cell disclosure (n <= 2) is detected.
 */
export function assertPrivacyGuardClean(input: unknown): void {
  const result = scanCitizenMicrodata(input);
  if (!result.clean) {
    const codes = Array.from(new Set(result.violations.map((v) => v.code))).join(
      ", ",
    );
    const details = result.violations
      .slice(0, 3)
      .map((v) => `[${v.code}] ${v.message}`)
      .join(" | ");
    throw new Error(
      `Pelanggaran privasi JA-06 (${codes}): data mengandung NIK, identitas pribadi, atau sel kecil (n <= 2). ${details}`,
    );
  }
}
