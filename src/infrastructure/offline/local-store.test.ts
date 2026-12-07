import { describe, expect, it } from "vitest";
import {
  createLocalLearningStore,
  exportVerificationPacket,
  parseVerificationPacket,
  type OfflineLearningState,
} from "@/infrastructure/offline/local-store";

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

function createSampleState(): OfflineLearningState {
  return {
    profile: {
      userId: "user-rahmi-offline",
      roleTier: 2,
      runsSurvey: false,
      isPostMutasi: true,
      diagnosticScore: 72,
      pathwayMode: "Kompromin-Default",
      flaggedMisconceptions: ["M-02", "M-08"],
    },
    moduleProgress: [
      {
        moduleId: "MOD-00",
        unitId: "unit-diag",
        status: "completed",
        attempts: 1,
        completedAt: "2026-12-07T01:00:00.000Z",
      },
      {
        moduleId: "MOD-02",
        unitId: "unit-gate-1",
        status: "in_progress",
        attempts: 1,
        completedAt: null,
      },
    ],
    spacedRetrievalQueue: [
      {
        itemId: "H0-01",
        wave: "H0",
        dueAt: "2026-12-07T00:00:00.000Z",
        lastResult: "missed",
        remediatedAt: null,
        requeueCount: 1,
      },
    ],
    jobAidDrafts: {
      "JA-01": {
        handoverChecklistDone: true,
        opdUnit: "Bidang Statistik Sektoral",
      },
      "JA-05": {
        falseZeroChecked: true,
      },
    },
  };
}

describe("offline local learning store and verification packet (B-06)", () => {
  it("saves and loads profile, module progress, spaced retrieval queue, and job-aid drafts via injected Storage", () => {
    const storage = createMemoryStorage();
    const store = createLocalLearningStore(storage);

    const empty = store.load();
    expect(empty.profile).toBeNull();
    expect(empty.moduleProgress).toEqual([]);
    expect(empty.spacedRetrievalQueue).toEqual([]);
    expect(empty.jobAidDrafts).toEqual({});

    const sample = createSampleState();
    store.save(sample);
    expect(storage.length).toBeGreaterThan(0);

    const reloadedStore = createLocalLearningStore(storage);
    expect(reloadedStore.load()).toEqual(sample);
  });

  it("exports a versioned .json verification packet with integrity checksum and round-trips via parseVerificationPacket", () => {
    const sample = createSampleState();
    const json = exportVerificationPacket(sample);

    const raw = JSON.parse(json) as Record<string, unknown>;
    expect(raw.schemaVersion).toBeTruthy();
    expect(typeof raw.exportedAt).toBe("string");
    expect(typeof raw.checksum).toBe("string");
    expect(String(raw.checksum).length).toBeGreaterThan(0);
    expect(raw.payload).toEqual(sample);

    const parsed = parseVerificationPacket(json);
    expect(parsed.schemaVersion).toBe(raw.schemaVersion);
    expect(parsed.exportedAt).toBe(raw.exportedAt);
    expect(parsed.checksum).toBe(raw.checksum);
    expect(parsed.payload).toEqual(sample);
  });

  it("rejects malformed JSON and unsupported schema versions", () => {
    expect(() => parseVerificationPacket("{not-valid-json")).toThrow();

    const validJson = exportVerificationPacket(createSampleState());
    const packet = JSON.parse(validJson) as Record<string, unknown>;
    packet.schemaVersion = 999;

    expect(() => parseVerificationPacket(JSON.stringify(packet))).toThrow();
  });

  it("rejects tampered verification packets with checksum mismatch", () => {
    const validJson = exportVerificationPacket(createSampleState());
    const tampered = JSON.parse(validJson) as {
      schemaVersion: number;
      exportedAt: string;
      checksum: string;
      payload: OfflineLearningState;
    };
    tampered.payload.jobAidDrafts["JA-01"].opdUnit = "Bidang Lain Yang Dimodifikasi";

    expect(() => parseVerificationPacket(JSON.stringify(tampered))).toThrow(/checksum/i);
  });

  it("rejects verification packets and offline states containing raw 16-digit NIK strings", () => {
    const stateWithNik = createSampleState();
    stateWithNik.jobAidDrafts["JA-06"] = {
      sampleNote: "Data warga NIK 1311021504900001 belum disensor",
    };

    expect(() => exportVerificationPacket(stateWithNik)).toThrow(/NIK/i);

    const validPacket = JSON.parse(exportVerificationPacket(createSampleState())) as {
      schemaVersion: unknown;
      exportedAt: string;
      checksum: string;
      payload: OfflineLearningState;
    };
    validPacket.payload.jobAidDrafts["JA-06"] = {
      leakedNik: "1311021504900001",
    };

    expect(() => parseVerificationPacket(JSON.stringify(validPacket))).toThrow(/NIK/i);
  });

  it("rejects numeric 16-digit NIKs across save, exportVerificationPacket, and parseVerificationPacket", () => {
    const store = createLocalLearningStore(createMemoryStorage());
    const stateWithNumericNik = createSampleState();
    stateWithNumericNik.jobAidDrafts["JA-06"] = {
      leakedNumericNik: 1311021504900001,
    };

    expect(() => store.save(stateWithNumericNik)).toThrow(/NIK/i);
    expect(() => exportVerificationPacket(stateWithNumericNik)).toThrow(/NIK/i);

    const validPacket = JSON.parse(exportVerificationPacket(createSampleState())) as {
      schemaVersion: unknown;
      exportedAt: string;
      checksum: string;
      payload: OfflineLearningState;
    };
    validPacket.payload.jobAidDrafts["JA-06"] = {
      leakedNumericNik: 1311021504900001,
    };

    expect(() => parseVerificationPacket(JSON.stringify(validPacket))).toThrow(/NIK/i);
  });

  it("round-trips verification packets cleanly when jobAidDrafts contains undefined properties or array items", () => {
    const stateWithUndefined = createSampleState();
    stateWithUndefined.jobAidDrafts["JA-02"] = {
      optionalNote: undefined,
      checkedItems: ["item-1", undefined, "item-2"],
      completed: true,
    };

    const json = exportVerificationPacket(stateWithUndefined);
    const parsed = parseVerificationPacket(json);

    expect(parsed.payload.jobAidDrafts["JA-02"]).toEqual({
      checkedItems: ["item-1", null, "item-2"],
      completed: true,
    });
  });
});
