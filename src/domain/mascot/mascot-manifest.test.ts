import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  LEGACY_MASCOT_FILES,
  MASCOT_CANVAS,
  MASCOT_MANIFEST,
  getCharacterAssets,
  resolveMascotAsset,
  type CanonicalMascotMood,
  type MascotCharacter,
} from "./mascot-manifest";

const PUBLIC_MASCOTS_DIR = path.resolve(process.cwd(), "public/mascots");
const PNG_SIGNATURE_HEX = "89504e470d0a1a0a";

describe("mascot-manifest (R-03 canonical REF-05 asset contract)", () => {
  it("provides at least 5 canonical poses for every character with uniform 3:4 framing", () => {
    const characters: MascotCharacter[] = ["pandu", "jojo", "susi"];

    for (const character of characters) {
      const assets = getCharacterAssets(character);
      expect(assets.length).toBeGreaterThanOrEqual(5);

      for (const entry of assets) {
        expect(entry.width).toBe(MASCOT_CANVAS.width);
        expect(entry.height).toBe(MASCOT_CANVAS.height);
        expect(entry.width / entry.height).toBeCloseTo(MASCOT_CANVAS.aspectRatio, 4);
        expect(entry.src).toBe(`/mascots/${entry.file}`);
      }
    }
  });

  it("preserves all 8 backward-compatible legacy PNG filenames on disk under 45 KB 4G budget", () => {
    for (const legacyFile of LEGACY_MASCOT_FILES) {
      const manifestEntry = MASCOT_MANIFEST.find((item) => item.file === legacyFile);
      expect(manifestEntry, `Missing manifest entry for legacy file ${legacyFile}`).toBeDefined();
    }

    for (const entry of MASCOT_MANIFEST) {
      const filePath = path.join(PUBLIC_MASCOTS_DIR, entry.file);
      expect(fs.existsSync(filePath), `Asset file missing on disk: ${filePath}`).toBe(true);

      const bytes = fs.readFileSync(filePath);
      expect(bytes.subarray(0, 8).toString("hex")).toBe(PNG_SIGNATURE_HEX);

      const width = bytes.readUInt32BE(16);
      const height = bytes.readUInt32BE(20);
      expect(width).toBe(MASCOT_CANVAS.width);
      expect(height).toBe(MASCOT_CANVAS.height);
      expect(bytes.length).toBeLessThanOrEqual(MASCOT_CANVAS.maxBytes4G);
    }
  });

  it("verifies alpha transparency, grounded waist-up bottom edge, and zero cream background trapped between legs", async () => {
    for (const entry of MASCOT_MANIFEST) {
      const filePath = path.join(PUBLIC_MASCOTS_DIR, entry.file);
      const img = sharp(filePath);
      const meta = await img.metadata();
      expect(meta.hasAlpha, `${entry.file} must have alpha transparency`).toBe(true);

      const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const { width, height } = info;
      const alphaAt = (x: number, y: number) => data[(y * width + x) * 4 + 3]!;

      // All 4 outer corners must be fully transparent (no opaque backdrop)
      expect(alphaAt(2, 2), `${entry.file} top-left corner must be transparent`).toBe(0);
      expect(alphaAt(width - 3, 2), `${entry.file} top-right corner must be transparent`).toBe(0);
      expect(alphaAt(2, height - 3), `${entry.file} bottom-left corner must be transparent`).toBe(0);
      expect(alphaAt(width - 3, height - 3), `${entry.file} bottom-right corner must be transparent`).toBe(0);

      // Every mascot must be grounded cleanly to the bottom edge (y=558..559, zero floating gap)
      let bottomOpaqueCount = 0;
      for (let x = 0; x < width; x++) {
        if (alphaAt(x, height - 2) > 200) bottomOpaqueCount++;
      }
      expect(
        bottomOpaqueCount,
        `${entry.file} must touch bottom edge cleanly without floating`
      ).toBeGreaterThanOrEqual(60);

      // Lower-leg band (y=470..558) must contain ZERO opaque/semi-opaque (>=50% alpha) trapped cream background pixels
      let trappedCreamPixels = 0;
      for (let y = 470; y < height - 1; y++) {
        for (let x = 80; x < width - 80; x++) {
          const i = (y * width + x) * 4;
          const r = data[i]!;
          const g = data[i + 1]!;
          const b = data[i + 2]!;
          const a = data[i + 3]!;
          const warmSpread = r - b;
          if (a >= 128 && r >= 220 && g >= 210 && b >= 198 && warmSpread >= 8 && warmSpread <= 28) {
            trappedCreamPixels++;
          }
        }
      }
      expect(
        trappedCreamPixels,
        `${entry.file} has ${trappedCreamPixels} opaque cream pixels trapped in lower leg gap`
      ).toBe(0);
    }
  });

  it("locks eye-line height (32%-36%), horizontal head stability (<=6% spread), and anatomical rig invariants", () => {
    const characters: MascotCharacter[] = ["pandu", "jojo", "susi"];

    for (const character of characters) {
      const assets = getCharacterAssets(character);
      const faceXs = assets.map((a) => a.rig.faceCenterX);
      const spread = Math.max(...faceXs) - Math.min(...faceXs);
      expect(spread, `${character} horizontal faceCenterX spread too wide`).toBeLessThanOrEqual(0.05);
    }

    for (const entry of MASCOT_MANIFEST) {
      const { rig } = entry;

      expect(rig.eyeLineY).toBeGreaterThanOrEqual(0.32);
      expect(rig.eyeLineY).toBeLessThanOrEqual(0.36);
      expect(rig.eyeLineY).toBeCloseTo(MASCOT_CANVAS.lockedEyeLineY, 3);
      expect(rig.faceCenterX).toBeGreaterThanOrEqual(0.48);
      expect(rig.faceCenterX).toBeLessThanOrEqual(0.56);

      // Vertical anatomical ordering: head top -> eyes -> mouth -> chin -> shoulders -> vest logo -> torso pivot
      expect(rig.headTopY).toBeGreaterThan(0);
      expect(rig.headTopY).toBeLessThan(rig.eyeLineY);
      expect(rig.eyeLineY).toBeLessThan(rig.mouth.y);
      expect(rig.mouth.y).toBeLessThan(rig.chinY);
      expect(rig.chinY).toBeLessThan(rig.leftShoulder.y);
      expect(rig.leftShoulder.y).toBeCloseTo(rig.rightShoulder.y, 4);
      expect(rig.leftShoulder.y).toBeLessThan(rig.vestLogo.y);
      expect(rig.vestLogo.y).toBeLessThan(rig.torsoPivot.y);

      // Horizontal symmetry around face center
      expect(rig.leftEye.x).toBeLessThan(rig.faceCenterX);
      expect(rig.rightEye.x).toBeGreaterThan(rig.faceCenterX);
      expect(rig.leftEye.y).toBe(rig.eyeLineY);
      expect(rig.rightEye.y).toBe(rig.eyeLineY);
      expect(rig.leftShoulder.x).toBeLessThan(rig.faceCenterX);
      expect(rig.rightShoulder.x).toBeGreaterThan(rig.faceCenterX);
      expect(rig.vestLogo.x).toBeLessThan(rig.faceCenterX);
      expect(rig.vestLogo.y).toBeGreaterThanOrEqual(0.49);
      expect(rig.vestLogo.y).toBeLessThanOrEqual(0.56);
    }
  });

  it("resolves every exact canonical mood and every legacy mood deterministically", () => {
    const expectedCanonical: Record<MascotCharacter, Record<CanonicalMascotMood, string>> = {
      pandu: {
        idle: "pandu-greeting.png",
        explain: "pandu-point.png",
        curious: "pandu-curious.png",
        focus: "pandu-work.png",
        alert: "pandu-alert.png",
        celebrate: "pandu-celebrate.png",
      },
      jojo: {
        idle: "jojo-calm.png",
        explain: "jojo-guidance.png",
        curious: "jojo-point.png",
        focus: "jojo-focus.png",
        alert: "jojo-focus.png",
        celebrate: "jojo-celebrate.png",
      },
      susi: {
        idle: "susi-idle.png",
        explain: "susi-present.png",
        curious: "susi-welcome.png",
        focus: "susi-focus.png",
        alert: "susi-focus.png",
        celebrate: "susi-celebrate.png",
      },
    };

    for (const [character, moodMap] of Object.entries(expectedCanonical) as [
      MascotCharacter,
      Record<CanonicalMascotMood, string>,
    ][]) {
      for (const [mood, expectedFile] of Object.entries(moodMap) as [
        CanonicalMascotMood,
        string,
      ][]) {
        const resolved = resolveMascotAsset(character, mood);
        expect(resolved.character).toBe(character);
        expect(resolved.file).toBe(expectedFile);
      }
    }

    expect(resolveMascotAsset("susi", "celebrate").hasSmilingEyes).toBe(true);

    // Legacy compatibility mapping (8 required filenames from src/components/ui/mascot.tsx)
    expect(resolveMascotAsset("pandu", "greeting").file).toBe("pandu-greeting.png");
    expect(resolveMascotAsset("pandu", "work").file).toBe("pandu-work.png");
    expect(resolveMascotAsset("pandu", "point").file).toBe("pandu-point.png");
    expect(resolveMascotAsset("pandu", "celebrate").file).toBe("pandu-celebrate.png");
    expect(resolveMascotAsset("jojo", "calm").file).toBe("jojo-calm.png");
    expect(resolveMascotAsset("jojo", "guidance").file).toBe("jojo-guidance.png");
    expect(resolveMascotAsset("susi", "present").file).toBe("susi-present.png");
    expect(resolveMascotAsset("susi", "celebrate").file).toBe("susi-celebrate.png");
  });
});
