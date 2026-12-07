export interface OfflineProfileState {
  userId: string;
  roleTier: number;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  diagnosticScore: number;
  pathwayMode: string;
  flaggedMisconceptions: string[];
}

export interface OfflineModuleProgressEntry {
  moduleId: string;
  unitId: string;
  status: string;
  attempts: number;
  completedAt: string | null;
}

export interface OfflineSpacedRetrievalEntry {
  itemId: string;
  wave: string;
  dueAt: string;
  lastResult: string | null;
  remediatedAt: string | null;
  requeueCount: number;
}

export interface OfflineLearningState {
  profile: OfflineProfileState | null;
  moduleProgress: OfflineModuleProgressEntry[];
  spacedRetrievalQueue: OfflineSpacedRetrievalEntry[];
  jobAidDrafts: Record<string, Record<string, unknown>>;
}

export interface VerificationPacket {
  schemaVersion: number;
  exportedAt: string;
  checksum: string;
  payload: OfflineLearningState;
}

export interface LocalLearningStore {
  load(): OfflineLearningState;
  save(state: OfflineLearningState): void;
  clear(): void;
}

export const VERIFICATION_PACKET_SCHEMA_VERSION = 1;
const DEFAULT_STORAGE_KEY = "pintar-stat:offline-learning:v1";
const RAW_NIK_PATTERN = /(?<!\d)\d{16}(?!\d)/;

function createEmptyState(): OfflineLearningState {
  return {
    profile: null,
    moduleProgress: [],
    spacedRetrievalQueue: [],
    jobAidDrafts: {},
  };
}

/**
 * Rejects any string, integer number, bigint, or object key containing a raw 16-digit Indonesian NIK
 * to enforce citizen microdata isolation in offline storage and verification packets.
 */
function assertNoRawNik(value: unknown, path = "state"): void {
  if (typeof value === "string") {
    if (RAW_NIK_PATTERN.test(value)) {
      throw new Error(`Raw 16-digit NIK detected at ${path}; citizen microdata is strictly prohibited.`);
    }
    return;
  }
  if (typeof value === "number") {
    if (Number.isFinite(value) && Math.trunc(value) === value && RAW_NIK_PATTERN.test(String(value))) {
      throw new Error(`Raw 16-digit NIK detected at ${path}; citizen microdata is strictly prohibited.`);
    }
    return;
  }
  if (typeof value === "bigint") {
    if (RAW_NIK_PATTERN.test(value.toString())) {
      throw new Error(`Raw 16-digit NIK detected at ${path}; citizen microdata is strictly prohibited.`);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      assertNoRawNik(value[i], `${path}[${i}]`);
    }
    return;
  }
  if (value !== null && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (RAW_NIK_PATTERN.test(key)) {
        throw new Error(`Raw 16-digit NIK detected in key at ${path}.${key}.`);
      }
      assertNoRawNik(entry, `${path}.${key}`);
    }
  }
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateOfflineLearningState(value: unknown): OfflineLearningState {
  if (!isPlainRecord(value)) {
    throw new Error("Invalid offline learning state: expected an object.");
  }

  const { profile, moduleProgress, spacedRetrievalQueue, jobAidDrafts } = value;
  if (profile !== null && !isPlainRecord(profile)) {
    throw new Error("Invalid offline learning state: profile must be an object or null.");
  }
  if (!Array.isArray(moduleProgress)) {
    throw new Error("Invalid offline learning state: moduleProgress must be an array.");
  }
  if (!Array.isArray(spacedRetrievalQueue)) {
    throw new Error("Invalid offline learning state: spacedRetrievalQueue must be an array.");
  }
  if (!isPlainRecord(jobAidDrafts)) {
    throw new Error("Invalid offline learning state: jobAidDrafts must be an object.");
  }

  assertNoRawNik(value, "payload");

  return {
    profile: profile as OfflineProfileState | null,
    moduleProgress: moduleProgress as OfflineModuleProgressEntry[],
    spacedRetrievalQueue: spacedRetrievalQueue as OfflineSpacedRetrievalEntry[],
    jobAidDrafts: jobAidDrafts as Record<string, Record<string, unknown>>,
  };
}

/**
 * Pure synchronous SHA-256 hex digest so offline verification packets work identically
 * in browser environments without Node's `node:crypto` module.
 */
function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const k = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + k[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  return Array.from(h, (n) => n.toString(16).padStart(8, "0")).join("");
}

function canonicalStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value
      .map((item) =>
        item === undefined || typeof item === "function" || typeof item === "symbol"
          ? "null"
          : canonicalStringify(item),
      )
      .join(",")}]`;
  }
  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record)
      .filter((k) => {
        const entry = record[k];
        return entry !== undefined && typeof entry !== "function" && typeof entry !== "symbol";
      })
      .sort();
    return `{${keys
      .map((k) => `${JSON.stringify(k)}:${canonicalStringify(record[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

function computePacketChecksum(
  schemaVersion: number,
  exportedAt: string,
  payload: OfflineLearningState,
): string {
  return sha256Hex(canonicalStringify({ schemaVersion, exportedAt, payload }));
}

/** Creates an offline-first local storage wrapper over an injected Web Storage instance. */
export function createLocalLearningStore(
  storage: Storage,
  storageKey: string = DEFAULT_STORAGE_KEY,
): LocalLearningStore {
  return {
    load(): OfflineLearningState {
      const raw = storage.getItem(storageKey);
      if (!raw) {
        return createEmptyState();
      }
      const parsed: unknown = JSON.parse(raw);
      return validateOfflineLearningState(parsed);
    },
    save(state: OfflineLearningState): void {
      const validated = validateOfflineLearningState(state);
      storage.setItem(storageKey, JSON.stringify(validated));
    },
    clear(): void {
      storage.removeItem(storageKey);
    },
  };
}

/** Exports a versioned, checksummed offline `.json` verification packet without raw NIKs. */
export function exportVerificationPacket(state: OfflineLearningState): string {
  const payload = validateOfflineLearningState(state);
  const schemaVersion = VERIFICATION_PACKET_SCHEMA_VERSION;
  const exportedAt = new Date().toISOString();
  const checksum = computePacketChecksum(schemaVersion, exportedAt, payload);
  const packet: VerificationPacket = {
    schemaVersion,
    exportedAt,
    checksum,
    payload,
  };
  return JSON.stringify(packet);
}

/** Parses and verifies schema version, integrity checksum, and raw-NIK exclusion of a packet. */
export function parseVerificationPacket(rawJson: string): VerificationPacket {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    throw new Error(
      `Malformed verification packet JSON: ${err instanceof Error ? err.message : "parse error"}`,
    );
  }

  if (!isPlainRecord(parsed)) {
    throw new Error("Invalid verification packet: expected JSON object.");
  }

  const { schemaVersion, exportedAt, checksum, payload } = parsed;
  if (schemaVersion !== VERIFICATION_PACKET_SCHEMA_VERSION) {
    throw new Error(`Unsupported verification packet schemaVersion: ${String(schemaVersion)}`);
  }
  if (typeof exportedAt !== "string" || exportedAt.length === 0) {
    throw new Error("Invalid verification packet: exportedAt must be a non-empty string.");
  }
  if (typeof checksum !== "string" || checksum.length === 0) {
    throw new Error("Invalid verification packet: checksum must be a non-empty string.");
  }

  const validatedPayload = validateOfflineLearningState(payload);
  const expectedChecksum = computePacketChecksum(schemaVersion, exportedAt, validatedPayload);
  if (checksum !== expectedChecksum) {
    throw new Error("Verification packet checksum mismatch; packet may be tampered or corrupted.");
  }

  return {
    schemaVersion,
    exportedAt,
    checksum,
    payload: validatedPayload,
  };
}
