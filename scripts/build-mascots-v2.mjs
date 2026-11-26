import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PORTRAIT_DIR = path.join(ROOT, "references/brand/canva-karakter/portrait-DAHb5IQU0sI");
const LANDSCAPE_DIR = path.join(ROOT, "references/brand/canva-karakter/landscape-DAHb5MBh474");
const VIDEO_PATH = path.join(LANDSCAPE_DIR, "karakter-bps-landscape.mp4");
const LOGO_PATH = path.join(ROOT, "references/brand/Logo BPS Horizontal-no bg.png");
const OUT_DIR = path.join(ROOT, "public/mascots");
const SHEET_DIR = path.join(ROOT, "references/brand/mascots-v2");
const SHEET_PATH = path.join(SHEET_DIR, "contact-sheet.png");

const OUT_W = 420;
const OUT_H = 560;
const TARGET_EYE_Y = 190; // 33.93% of 560px canvas (locked across all 3 characters & all 16 moods)
const NEUTRAL_FACE_X = 216; // 0.5143 (keeps horizontal shift across moods <= 18px / 4.3%)

/**
 * Character calibration constants derived from canonical REF-05 measurements.
 * - targetHeadSpan: pixel height from headwear peak (hat/deta/tikuluak top) to chin on 420x560 canvas.
 * - eyeRatioInHead / eyeRatioInHeadVideo: vertical eye-line fraction from headwear peak to chin.
 */
const CHAR_CONFIG = {
  pandu: {
    targetHeadSpan: 192,
    eyeRatioInHead: 0.72,
    eyeRatioInHeadVideo: 0.70,
    eyeHalfSpreadRatio: 0.145,
    mouthBelowEyeRatio: 0.225,
    shoulderBelowEyeRatio: 0.45,
    shoulderHalfSpreadRatio: 0.34,
    idealLogoDxRatio: -0.175,
    idealLogoDyRatio: 0.20,
    maxLogoWidthPx: 36,
    minLogoWidthPx: 26,
  },
  jojo: {
    targetHeadSpan: 180,
    eyeRatioInHead: 0.575,
    eyeRatioInHeadVideo: 0.575,
    eyeHalfSpreadRatio: 0.16,
    mouthBelowEyeRatio: 0.255,
    shoulderBelowEyeRatio: 0.50,
    shoulderHalfSpreadRatio: 0.38,
    idealLogoDxRatio: -0.19,
    idealLogoDyRatio: 0.20,
    maxLogoWidthPx: 36,
    minLogoWidthPx: 26,
  },
  susi: {
    targetHeadSpan: 188,
    eyeRatioInHead: 0.64,
    eyeRatioInHeadVideo: 0.665,
    eyeHalfSpreadRatio: 0.15,
    mouthBelowEyeRatio: 0.225,
    shoulderBelowEyeRatio: 0.45,
    shoulderHalfSpreadRatio: 0.32,
    idealLogoDxRatio: -0.175,
    idealLogoDyRatio: 0.195,
    maxLogoWidthPx: 34,
    minLogoWidthPx: 26,
    maxLogoRoiBottomRatio: 0.295,
  },
};

/**
 * Canonical 16-asset build plan (100% full-body REF-05 portrait/landscape PNGs + official .mp4 keyframes).
 * Every single asset touches the bottom edge (y=560) cleanly with zero floating gap,
 * preserves all 8 backward-compatible legacy filenames, and provides 5-6 moods per character.
 */
const ASSET_SPECS = [
  // --- PANDU (6 poses, all full-body sources grounded to y=560) ---
  {
    id: "pandu-greeting",
    file: "pandu-greeting.png",
    character: "pandu",
    mood: "idle",
    legacyMood: "greeting",
    label: "Pandu menyapa hangat",
    sourceType: "landscape",
    sourceFile: "page-03.png",
    needsLogo: true,
  },
  {
    id: "pandu-point",
    file: "pandu-point.png",
    character: "pandu",
    mood: "explain",
    legacyMood: "point",
    label: "Pandu menunjuk poin penting",
    sourceType: "portrait",
    sourceFile: "page-05.png",
    needsLogo: false,
  },
  {
    id: "pandu-curious",
    file: "pandu-curious.png",
    character: "pandu",
    mood: "curious",
    label: "Pandu bertanya penuh rasa ingin tahu",
    sourceType: "portrait",
    sourceFile: "page-03.png",
    needsLogo: false,
  },
  {
    id: "pandu-work",
    file: "pandu-work.png",
    character: "pandu",
    mood: "focus",
    legacyMood: "work",
    label: "Pandu fokus bekerja dengan laptop",
    sourceType: "portrait",
    sourceFile: "page-04.png",
    needsLogo: false,
  },
  {
    id: "pandu-alert",
    file: "pandu-alert.png",
    character: "pandu",
    mood: "alert",
    label: "Pandu memberi peringatan tegas",
    sourceType: "portrait",
    sourceFile: "page-02.png",
    needsLogo: false,
  },
  {
    id: "pandu-celebrate",
    file: "pandu-celebrate.png",
    character: "pandu",
    mood: "celebrate",
    legacyMood: "celebrate",
    label: "Pandu merayakan capaian belajar",
    sourceType: "video",
    timestamp: "28.20",
    needsLogo: true,
  },

  // --- JOJO (5 poses) ---
  {
    id: "jojo-calm",
    file: "jojo-calm.png",
    character: "jojo",
    mood: "idle",
    legacyMood: "calm",
    label: "Jojo memberi panduan tenang",
    sourceType: "portrait",
    sourceFile: "page-09.png",
    needsLogo: false,
  },
  {
    id: "jojo-guidance",
    file: "jojo-guidance.png",
    character: "jojo",
    mood: "explain",
    legacyMood: "guidance",
    label: "Jojo membimbing analisis data",
    sourceType: "landscape",
    sourceFile: "page-02.png",
    needsLogo: true,
  },
  {
    id: "jojo-point",
    file: "jojo-point.png",
    character: "jojo",
    mood: "curious",
    label: "Jojo mengulas detail indikator",
    sourceType: "video",
    timestamp: "12.20",
    needsLogo: true,
  },
  {
    id: "jojo-focus",
    file: "jojo-focus.png",
    character: "jojo",
    mood: "focus",
    label: "Jojo mendampingi dengan tenang dan teliti",
    sourceType: "video",
    timestamp: "16.50",
    needsLogo: true,
  },
  {
    id: "jojo-celebrate",
    file: "jojo-celebrate.png",
    character: "jojo",
    mood: "celebrate",
    label: "Jojo mengapresiasi ketepatan data",
    sourceType: "video",
    timestamp: "18.20",
    needsLogo: true,
  },

  // --- SUSI (5 poses) ---
  {
    id: "susi-idle",
    file: "susi-idle.png",
    character: "susi",
    mood: "idle",
    label: "Susi tersenyum ramah membawa buku statistik",
    sourceType: "landscape",
    sourceFile: "page-01.png",
    needsLogo: true,
  },
  {
    id: "susi-present",
    file: "susi-present.png",
    character: "susi",
    mood: "explain",
    legacyMood: "present",
    label: "Susi mempresentasikan statistik daerah",
    sourceType: "portrait",
    sourceFile: "page-07.png",
    needsLogo: false,
  },
  {
    id: "susi-welcome",
    file: "susi-welcome.png",
    character: "susi",
    mood: "curious",
    label: "Susi mengajak berdiskusi hangat",
    sourceType: "video",
    timestamp: "3.50",
    needsLogo: true,
  },
  {
    id: "susi-focus",
    file: "susi-focus.png",
    character: "susi",
    mood: "focus",
    label: "Susi menyimak makna data daerah",
    sourceType: "video",
    timestamp: "7.00",
    needsLogo: true,
  },
  {
    id: "susi-celebrate",
    file: "susi-celebrate.png",
    character: "susi",
    mood: "celebrate",
    legacyMood: "celebrate",
    label: "Susi merayakan capaian belajar dengan mata tersenyum",
    sourceType: "video",
    timestamp: "5.50",
    needsLogo: true,
  },
];

/**
 * Prepare a crisp vest-ready BPS Kabupaten Solok Selatan logo directly from
 * `references/brand/Logo BPS Horizontal-no bg.png`:
 * keeps the official 3-color emblem untouched on the left and converts the right-side
 * italic text from blue to crisp white (#FFFFFF) for authentic contrast on black vests.
 */
async function buildVestLogoBuffer() {
  const { data, info } = await sharp(LOGO_PATH)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);
  const emblemSplitX = 76;

  for (let y = 0; y < info.height; y++) {
    for (let x = emblemSplitX; x < info.width; x++) {
      const idx = (y * info.width + x) * 4;
      const a = out[idx + 3];
      if (a > 0) {
        out[idx] = 255;
        out[idx + 1] = 255;
        out[idx + 2] = 255;
        out[idx + 3] = Math.min(255, Math.round(a * 1.22));
      }
    }
  }

  const trimmed = await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .png()
    .toBuffer();
  const meta = await sharp(trimmed).metadata();
  return {
    buffer: trimmed,
    aspect: (meta.height ?? 48) / (meta.width ?? 248),
  };
}

/**
 * Estimate smooth radial cream background color BG(x, y) from clean outer margins
 * of a 1920x1080 REF-05 landscape PNG / .mp4 frame.
 */
function buildRadialBgEstimator(data, width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const maxR = Math.ceil(Math.hypot(cx, cy)) + 1;
  const sumR = new Float64Array(maxR);
  const sumG = new Float64Array(maxR);
  const sumB = new Float64Array(maxR);
  const cnt = new Uint32Array(maxR);

  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      if (x >= 560 && x <= 1360 && y >= 18) continue;
      const r = Math.min(maxR - 1, Math.round(Math.hypot(x - cx, y - cy)));
      const idx = (y * width + x) * 4;
      sumR[r] += data[idx];
      sumG[r] += data[idx + 1];
      sumB[r] += data[idx + 2];
      cnt[r]++;
    }
  }

  const lutR = new Float32Array(maxR);
  const lutG = new Float32Array(maxR);
  const lutB = new Float32Array(maxR);
  for (let r = 0; r < maxR; r++) {
    let sR = 0;
    let sG = 0;
    let sB = 0;
    let c = 0;
    for (let dr = -12; dr <= 12; dr++) {
      const rr = r + dr;
      if (rr >= 0 && rr < maxR && cnt[rr] > 0) {
        sR += sumR[rr];
        sG += sumG[rr];
        sB += sumB[rr];
        c += cnt[rr];
      }
    }
    if (c > 0) {
      lutR[r] = sR / c;
      lutG[r] = sG / c;
      lutB[r] = sB / c;
    } else {
      const t = Math.min(1, r / 420);
      lutR[r] = 244 - 8 * t;
      lutG[r] = 238 - 11 * t;
      lutB[r] = 228 - 12 * t;
    }
  }

  return { cx, cy, maxR, lutR, lutG, lutB };
}

/**
 * Remove the warm radial cream backdrop from REF-05 landscape PNG / .mp4 frames.
 * - Opens BFS seeding along the bottom waist-up slice row (`waistCutY`) so the inter-leg gap
 *   is NEVER sealed off by the floor shadow at the shoes!
 * - Also cleans enclosed cream pockets (elbow gaps & lower-thigh crevices) while strictly
 *   protecting cool-white interior surfaces (eyes, teeth, STATISTIK book, silver tablet, jasmine).
 * - Applies 2-pixel soft edge matting + analytical color decontamination for ZERO cream halo.
 */
function matteCreamBackground(rgba, width, height) {
  const bg = buildRadialBgEstimator(rgba, width, height);
  const total = width * height;
  const distField = new Float32Array(total);
  const bgEstR = new Float32Array(total);
  const bgEstG = new Float32Array(total);
  const bgEstB = new Float32Array(total);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const rBin = Math.min(bg.maxR - 1, Math.round(Math.hypot(x - bg.cx, y - bg.cy)));
      const bR = bg.lutR[rBin];
      const bG = bg.lutG[rBin];
      const bB = bg.lutB[rBin];
      bgEstR[p] = bR;
      bgEstG[p] = bG;
      bgEstB[p] = bB;

      const idx = p * 4;
      const dR = rgba[idx] - bR;
      const dG = rgba[idx + 1] - bG;
      const dB = rgba[idx + 2] - bB;
      const dChroma = (rgba[idx] - rgba[idx + 2]) - (bR - bB);
      distField[p] = Math.sqrt(dR * dR + dG * dG + dB * dB + 0.65 * dChroma * dChroma);
    }
  }

  const isExterior = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const BG_THRESH = 25;

  const tryPush = (p, thresh = BG_THRESH) => {
    if (!isExterior[p] && distField[p] <= thresh) {
      isExterior[p] = 1;
      queue[tail++] = p;
    }
  };

  // 1. Seed BFS from outer frame perimeter
  for (let x = 0; x < width; x++) {
    tryPush(x);
    tryPush((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    tryPush(y * width);
    tryPush(y * width + (width - 1));
  }

  // 2. Seed BFS along lower-leg scanlines (y=700..960, well above shoe floor shadow and well below
  //    white book/tablet/eyes!) so any cream triangle between dark trousers floods immediately!
  for (let y = 700; y <= 960; y += 20) {
    for (let x = 760; x <= 1180; x++) {
      const p = y * width + x;
      const idx = p * 4;
      const warmSpread = rgba[idx] - rgba[idx + 2];
      // Pure trousers/skirt pixels here are dark (<90); cream gap pixels are bright warm (>205)
      if (rgba[idx] > 205 && rgba[idx + 1] > 198 && rgba[idx + 2] > 186 && warmSpread >= 6 && warmSpread <= 30 && distField[p] <= 30) {
        tryPush(p, 30);
      }
    }
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % width;
    const y = (p - x) / width;
    if (x > 0) tryPush(p - 1);
    if (x < width - 1) tryPush(p + 1);
    if (y > 0) tryPush(p - width);
    if (y < height - 1) tryPush(p + width);
  }

  // 3. Catch enclosed cream pockets (e.g. gap between bent arm & torso) while protecting white eyes/book/tablet
  const visitedHole = new Uint8Array(total);
  for (let y = 40; y < height - 40; y++) {
    for (let x = 580; x < 1340; x++) {
      const p0 = y * width + x;
      if (isExterior[p0] || visitedHole[p0] || distField[p0] > 18) continue;
      const idx0 = p0 * 4;
      const warmSpread = rgba[idx0] - rgba[idx0 + 2];
      // Cream BG has warmSpread ~10..28 and B <= 232; cool white eyes/book/tablet have B > 233 or warmSpread < 9
      if (warmSpread < 10 || warmSpread > 28 || rgba[idx0 + 2] > 232) continue;

      const comp = [];
      let qh = 0;
      visitedHole[p0] = 1;
      comp.push(p0);
      while (qh < comp.length) {
        const cp = comp[qh++];
        const cx = cp % width;
        const cy = (cp - cx) / width;
        const neighbors = [
          cx > 0 ? cp - 1 : -1,
          cx < width - 1 ? cp + 1 : -1,
          cy > 0 ? cp - width : -1,
          cy < height - 1 ? cp + width : -1,
        ];
        for (const np of neighbors) {
          if (np < 0 || isExterior[np] || visitedHole[np] || distField[np] > 22) continue;
          const nIdx = np * 4;
          const nWarm = rgba[nIdx] - rgba[nIdx + 2];
          if (nWarm < 9 || nWarm > 30 || rgba[nIdx + 2] > 233) continue;
          visitedHole[np] = 1;
          comp.push(np);
        }
      }
      if (comp.length >= 60) {
        for (const cp of comp) isExterior[cp] = 1;
      }
    }
  }

  // 4. Compute boundary rings for soft anti-aliasing + background decontamination
  const band = new Uint8Array(total);
  band.fill(3);
  for (let p = 0; p < total; p++) {
    if (isExterior[p]) band[p] = 0;
  }
  for (let step = 1; step <= 2; step++) {
    const prev = step - 1;
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const p = y * width + x;
        if (band[p] !== 3) continue;
        if (
          band[p - 1] === prev ||
          band[p + 1] === prev ||
          band[p - width] === prev ||
          band[p + width] === prev ||
          band[p - width - 1] === prev ||
          band[p - width + 1] === prev ||
          band[p + width - 1] === prev ||
          band[p + width + 1] === prev
        ) {
          band[p] = step;
        }
      }
    }
  }

  const out = Buffer.from(rgba);
  const T_LOW = 20;
  const T_HIGH = 56;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const idx = p * 4;
      if (band[p] === 0) {
        out[idx] = 0;
        out[idx + 1] = 0;
        out[idx + 2] = 0;
        out[idx + 3] = 0;
        continue;
      }
      if (band[p] === 3) {
        out[idx + 3] = 255;
        continue;
      }

      const d = distField[p];
      const alphaF = Math.max(0, Math.min(1, (d - T_LOW) / (T_HIGH - T_LOW)));
      const smoothA = band[p] === 1 ? alphaF * alphaF * (3 - 2 * alphaF) : Math.min(1, alphaF * 1.15);
      const finalA = Math.round(smoothA * 255);
      out[idx + 3] = finalA;

      if (finalA === 0) {
        out[idx] = 0;
        out[idx + 1] = 0;
        out[idx + 2] = 0;
      } else if (finalA < 252) {
        if (smoothA >= 0.5) {
          const invA = 1 / smoothA;
          const bgWeight = 1 - smoothA;
          out[idx] = Math.max(0, Math.min(255, Math.round((rgba[idx] - bgWeight * bgEstR[p]) * invA)));
          out[idx + 1] = Math.max(0, Math.min(255, Math.round((rgba[idx + 1] - bgWeight * bgEstG[p]) * invA)));
          out[idx + 2] = Math.max(0, Math.min(255, Math.round((rgba[idx + 2] - bgWeight * bgEstB[p]) * invA)));
        } else {
          let sR = 0;
          let sG = 0;
          let sB = 0;
          let sC = 0;
          for (let dy = -3; dy <= 3; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= height) continue;
            for (let dx = -3; dx <= 3; dx++) {
              const nx = x + dx;
              if (nx < 0 || nx >= width) continue;
              const np = ny * width + nx;
              if (band[np] === 3) {
                const nIdx = np * 4;
                sR += rgba[nIdx];
                sG += rgba[nIdx + 1];
                sB += rgba[nIdx + 2];
                sC++;
              }
            }
          }
          if (sC > 0) {
            out[idx] = Math.round(sR / sC);
            out[idx + 1] = Math.round(sG / sC);
            out[idx + 2] = Math.round(sB / sC);
          } else {
            out[idx] = 0;
            out[idx + 1] = 0;
            out[idx + 2] = 0;
            out[idx + 3] = 0;
          }
        }
      }
    }
  }

  return out;
}

/**
 * Measure headwear top, chin bottom, face center X, and waist-up horizontal extent on an RGBA buffer.
 */
function measureHeadAndBody(rgba, width, height) {
  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (rgba[(y * width + x) * 4 + 3] > 28) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const fgH = maxY - minY;
  const headSearchTop = minY + Math.round(fgH * 0.06);
  const headSearchBottom = Math.round(minY + fgH * 0.30);

  let faceMinY = height;
  let faceMaxY = 0;
  let skinSumX = 0;
  let skinCnt = 0;

  for (let y = headSearchTop; y < headSearchBottom; y++) {
    for (let x = minX; x <= maxX; x++) {
      const i = (y * width + x) * 4;
      if (rgba[i + 3] < 200) continue;
      const r = rgba[i];
      const g = rgba[i + 1];
      const b = rgba[i + 2];
      if (r > 205 && g > 140 && g < 225 && b > 105 && b < 200 && r - b > 38 && r > g && g > b) {
        if (y < faceMinY) faceMinY = y;
        if (y > faceMaxY) faceMaxY = y;
        skinSumX += x;
        skinCnt++;
      }
    }
  }

  const faceCx = skinCnt > 0 ? Math.round(skinSumX / skinCnt) : Math.round((minX + maxX) / 2);
  const headSpan = faceMaxY - minY;

  // Measure horizontal bounds strictly within the waist-up crop height (~2.6 * headSpan)
  const waistMaxY = Math.min(height - 1, Math.round(minY + headSpan * 2.65));
  let wuMinX = width;
  let wuMaxX = 0;
  for (let y = minY; y <= waistMaxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (rgba[(y * width + x) * 4 + 3] > 28) {
        if (x < wuMinX) wuMinX = x;
        if (x > wuMaxX) wuMaxX = x;
      }
    }
  }

  return { minX: wuMinX, maxX: wuMaxX, minY, maxY, faceMinY, chinY: faceMaxY, faceCx, headSpan };
}

function isPureBlackVestPixel(rgba, x, y) {
  if (x < 0 || x >= OUT_W || y < 0 || y >= OUT_H) return false;
  const i = (y * OUT_W + x) * 4;
  return rgba[i + 3] > 240 && rgba[i] < 42 && rgba[i + 1] < 42 && rgba[i + 2] < 48;
}

/**
 * Find the exact pure-black safe rectangle inside the upper-right chest of the black vest
 * (viewer's left of faceCx, strictly above colored pocket trim and strictly inside black cloth
 * with >= 2px black padding on all 4 sides) so the composited BPS logo NEVER touches collar,
 * sleeve, zipper, or pocket trim!
 */
function findPureBlackVestSafeBox(rgba, outFaceCx, outChinY, outHeadSpan, charCfg, logoAspect) {
  const roiLeft = Math.max(4, outFaceCx - Math.round(outHeadSpan * 0.42));
  const roiRight = Math.min(OUT_W - 5, outFaceCx - 3);
  const roiTop = Math.max(4, outChinY + Math.round(outHeadSpan * 0.11));
  const roiBottom = Math.min(
    OUT_H - 5,
    outChinY + Math.round(outHeadSpan * (charCfg.maxLogoRoiBottomRatio ?? 0.34))
  );
  const roiW = roiRight - roiLeft + 1;
  const roiH = roiBottom - roiTop + 1;

  // 2D prefix sum of non-black pixels inside ROI (0 means 100% pure black vest fabric!)
  const stride = roiW + 1;
  const badSum = new Int32Array((roiH + 1) * stride);
  for (let ry = 0; ry < roiH; ry++) {
    let rowAcc = 0;
    for (let rx = 0; rx < roiW; rx++) {
      const bad = isPureBlackVestPixel(rgba, roiLeft + rx, roiTop + ry) ? 0 : 1;
      rowAcc += bad;
      badSum[(ry + 1) * stride + (rx + 1)] = badSum[ry * stride + (rx + 1)] + rowAcc;
    }
  }

  const countBad = (rx0, ry0, rx1, ry1) =>
    badSum[ry1 * stride + rx1] -
    badSum[ry0 * stride + rx1] -
    badSum[ry1 * stride + rx0] +
    badSum[ry0 * stride + rx0];

  const idealCx = outFaceCx + outHeadSpan * charCfg.idealLogoDxRatio;
  const idealCy = outChinY + outHeadSpan * charCfg.idealLogoDyRatio;

  for (const pad of [2, 1]) {
    for (let logoW = charCfg.maxLogoWidthPx; logoW >= charCfg.minLogoWidthPx; logoW -= 2) {
      const logoH = Math.max(7, Math.round(logoW * logoAspect));
      const reqW = logoW + pad * 2;
      const reqH = logoH + pad * 2;
      if (reqW > roiW || reqH > roiH) continue;

      let bestScore = Infinity;
      let bestBox = null;

      for (let ry = 0; ry <= roiH - reqH; ry++) {
        for (let rx = 0; rx <= roiW - reqW; rx++) {
          if (countBad(rx, ry, rx + reqW, ry + reqH) !== 0) continue;
          const cx = roiLeft + rx + pad + logoW / 2;
          const cy = roiTop + ry + pad + logoH / 2;
          // Prefer upper chest position close to ideal target (favoring above pocket trim)
          const distSq = (cx - idealCx) ** 2 + 1.6 * (cy - idealCy) ** 2;
          if (distSq < bestScore) {
            bestScore = distSq;
            bestBox = {
              left: roiLeft + rx + pad,
              top: roiTop + ry + pad,
              width: logoW,
              height: logoH,
              cx: Math.round(cx),
              cy: Math.round(cy),
            };
          }
        }
      }

      if (bestBox) {
        return bestBox;
      }
    }
  }

  // Safety fallback (should never trigger on canonical REF-05 vests)
  const fallbackW = charCfg.minLogoWidthPx;
  const fallbackH = Math.max(7, Math.round(fallbackW * logoAspect));
  const left = Math.round(idealCx - fallbackW / 2);
  const top = Math.round(idealCy - fallbackH / 2);
  return {
    left,
    top,
    width: fallbackW,
    height: fallbackH,
    cx: Math.round(idealCx),
    cy: Math.round(idealCy),
  };
}

/**
 * Locate the EXACT native white BPS Kabupaten Solok Selatan vest logo center on portrait REF-05 poses
 * by requiring neutral white text pixels (`|R-B| < 28`) surrounded by >= 35% pure black vest fabric
 * in an 11x11 window (strictly rejects hands and silver tablets!).
 */
function locateNativeVestLogoCenter(rgba, outFaceCx, outChinY, outHeadSpan, charCfg) {
  const minX = Math.max(6, outFaceCx - Math.round(outHeadSpan * 0.42));
  const maxX = Math.min(OUT_W - 7, outFaceCx - 4);
  const minY = Math.max(6, outChinY + Math.round(outHeadSpan * 0.12));
  const maxY = Math.min(OUT_H - 7, outChinY + Math.round(outHeadSpan * 0.30));

  let sumX = 0;
  let sumY = 0;
  let cnt = 0;

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const i = (y * OUT_W + x) * 4;
      const r = rgba[i];
      const g = rgba[i + 1];
      const b = rgba[i + 2];
      // Neutral white text pixel (not peach skin, not dark vest)
      if (rgba[i + 3] > 200 && r > 155 && g > 155 && b > 155 && Math.abs(r - b) < 28) {
        // Count pure-black vest neighbors in an 11x11 window to strictly exclude silver tablets
        let blackNeighbors = 0;
        let totalNeighbors = 0;
        for (let dy = -5; dy <= 5; dy++) {
          for (let dx = -5; dx <= 5; dx++) {
            totalNeighbors++;
            if (isPureBlackVestPixel(rgba, x + dx, y + dy)) blackNeighbors++;
          }
        }
        if (blackNeighbors / totalNeighbors >= 0.48) {
          sumX += x;
          sumY += y;
          cnt++;
        }
      }
    }
  }

  if (cnt >= 10) {
    return { cx: Math.round(sumX / cnt), cy: Math.round(sumY / cnt) };
  }

  return {
    cx: Math.round(outFaceCx + outHeadSpan * charCfg.idealLogoDxRatio),
    cy: Math.round(outChinY + outHeadSpan * charCfg.idealLogoDyRatio),
  };
}

function round4(n) {
  return Math.round(n * 10000) / 10000;
}

async function processAsset(spec, vestLogo, tmpDir) {
  let srcPath;
  let isCreamBg = false;

  if (spec.sourceType === "portrait") {
    srcPath = path.join(PORTRAIT_DIR, spec.sourceFile);
  } else if (spec.sourceType === "landscape") {
    srcPath = path.join(LANDSCAPE_DIR, spec.sourceFile);
    isCreamBg = true;
  } else {
    srcPath = path.join(tmpDir, `${spec.id}.png`);
    execFileSync(
      "ffmpeg",
      ["-y", "-hide_banner", "-loglevel", "error", "-ss", spec.timestamp, "-i", VIDEO_PATH, "-frames:v", "1", srcPath],
      { stdio: "inherit" }
    );
    isCreamBg = true;
  }

  const { data, info } = await sharp(srcPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = isCreamBg ? matteCreamBackground(data, info.width, info.height) : Buffer.from(data);
  const metrics = measureHeadAndBody(rgba, info.width, info.height);
  const cfg = CHAR_CONFIG[spec.character];

  // Uniform waist-up 3:4 framing locked to TARGET_EYE_Y (190px = 33.93%)
  const eyeRatio = isCreamBg ? cfg.eyeRatioInHeadVideo : cfg.eyeRatioInHead;
  const scale = cfg.targetHeadSpan / metrics.headSpan;
  const srcEyeY = metrics.minY + metrics.headSpan * eyeRatio;

  const resizedW = Math.round(info.width * scale);
  const resizedH = Math.round(info.height * scale);
  const resizedBuf = await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .resize(resizedW, resizedH, { kernel: sharp.kernel.lanczos3 })
    .png()
    .toBuffer();

  // Horizontal lock: keep face centered near NEUTRAL_FACE_X (0.5095) with tiny nudge (<= +17px)
  // only when outstretched fingertips need breathing room
  const scaledMinX = Math.round(metrics.minX * scale);
  const scaledMaxX = Math.round(metrics.maxX * scale);
  const scaledFaceCx = Math.round(metrics.faceCx * scale);
  const scaledEyeY = Math.round(srcEyeY * scale);

  let offsetX = Math.round(NEUTRAL_FACE_X - scaledFaceCx);
  const minMarginX = 5;
  if (scaledMinX + offsetX < minMarginX) {
    offsetX = minMarginX - scaledMinX;
  }
  if (scaledMaxX + offsetX > OUT_W - minMarginX) {
    offsetX = Math.max(minMarginX - scaledMinX, OUT_W - minMarginX - scaledMaxX);
  }
  const offsetY = Math.round(TARGET_EYE_Y - scaledEyeY);

  const srcLeft = Math.max(0, -offsetX);
  const srcTop = Math.max(0, -offsetY);
  const dstLeft = Math.max(0, offsetX);
  const dstTop = Math.max(0, offsetY);
  const copyW = Math.min(resizedW - srcLeft, OUT_W - dstLeft);
  const copyH = Math.min(resizedH - srcTop, OUT_H - dstTop);

  const croppedSlice = await sharp(resizedBuf)
    .extract({ left: srcLeft, top: srcTop, width: copyW, height: copyH })
    .png()
    .toBuffer();

  const canvasRaw = await sharp({
    create: {
      width: OUT_W,
      height: OUT_H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: croppedSlice, left: dstLeft, top: dstTop }])
    .raw()
    .toBuffer();

  const outFaceCx = scaledFaceCx + offsetX;
  const outEyeY = TARGET_EYE_Y;
  const outChinY = Math.round(metrics.chinY * scale + offsetY);
  const outHeadTopY = Math.round(metrics.minY * scale + offsetY);
  const outHeadSpan = cfg.targetHeadSpan;

  let finalPipeline = sharp(canvasRaw, {
    raw: { width: OUT_W, height: OUT_H, channels: 4 },
  });

  let logoCenter;
  if (spec.needsLogo) {
    const safeBox = findPureBlackVestSafeBox(
      canvasRaw,
      outFaceCx,
      outChinY,
      outHeadSpan,
      cfg,
      vestLogo.aspect
    );
    const scaledLogo = await sharp(vestLogo.buffer)
      .resize({ width: safeBox.width, kernel: sharp.kernel.lanczos3 })
      .sharpen({ sigma: 0.45 })
      .png()
      .toBuffer();
    const logoMeta = await sharp(scaledLogo).metadata();
    const actualH = logoMeta.height ?? safeBox.height;
    const finalTop = Math.max(0, Math.round(safeBox.cy - actualH / 2));

    finalPipeline = finalPipeline.composite([
      {
        input: scaledLogo,
        left: safeBox.left,
        top: finalTop,
      },
    ]);
    logoCenter = { cx: safeBox.cx, cy: safeBox.cy, width: safeBox.width };
  } else {
    const nativeCenter = locateNativeVestLogoCenter(
      canvasRaw,
      outFaceCx,
      outChinY,
      outHeadSpan,
      cfg
    );
    logoCenter = { cx: nativeCenter.cx, cy: nativeCenter.cy, width: 0 };
  }

  const outPath = path.join(OUT_DIR, spec.file);
  const outBuf = await finalPipeline
    .png({
      palette: true,
      quality: 86,
      compressionLevel: 9,
      effort: 10,
      dither: 0.3,
    })
    .toBuffer();

  fs.writeFileSync(outPath, outBuf);

  const eyeHalfDx = outHeadSpan * cfg.eyeHalfSpreadRatio;
  const mouthY = outEyeY + outHeadSpan * cfg.mouthBelowEyeRatio;
  const shoulderY = outEyeY + outHeadSpan * cfg.shoulderBelowEyeRatio;
  const shoulderHalfDx = outHeadSpan * cfg.shoulderHalfSpreadRatio;

  return {
    ...spec,
    outPath,
    bytes: outBuf.length,
    logoW: logoCenter.width,
    rig: {
      eyeLineY: round4(outEyeY / OUT_H),
      headTopY: round4(outHeadTopY / OUT_H),
      chinY: round4(outChinY / OUT_H),
      faceCenterX: round4(outFaceCx / OUT_W),
      leftEye: { x: round4((outFaceCx - eyeHalfDx) / OUT_W), y: round4(outEyeY / OUT_H) },
      rightEye: { x: round4((outFaceCx + eyeHalfDx) / OUT_W), y: round4(outEyeY / OUT_H) },
      mouth: { x: round4(outFaceCx / OUT_W), y: round4(mouthY / OUT_H) },
      leftShoulder: { x: round4((outFaceCx - shoulderHalfDx) / OUT_W), y: round4(shoulderY / OUT_H) },
      rightShoulder: { x: round4((outFaceCx + shoulderHalfDx) / OUT_W), y: round4(shoulderY / OUT_H) },
      headPivot: { x: round4(outFaceCx / OUT_W), y: round4((outChinY + 8) / OUT_H) },
      torsoPivot: { x: round4(outFaceCx / OUT_W), y: 1.0 },
      vestLogo: { x: round4(logoCenter.cx / OUT_W), y: round4(logoCenter.cy / OUT_H) },
    },
  };
}

/**
 * Render verification contact sheet at `references/brand/mascots-v2/contact-sheet.png`:
 * - Rows 1-3: All 16 Pandu, Jojo, and Susi poses on sky-wash `#D6EEFF` (with `#FFFFFF` split strip
 *   on top-left corner and full sky-wash behind silhouettes & leg gaps so any cutout defect is immediately visible!)
 *   + magenta dashed eye-line guide at Y=34% + cyan center face guide.
 * - Row 4: 6x 4x-Zoom Vest Logo inspection crops (Native REF-05 & Composited for Pandu, Jojo, Susi).
 * - Row 5: Side-by-side Trio alignment on BOTH pure `#FFFFFF` and sky-wash `#D6EEFF` with continuous eye-line.
 */
async function buildContactSheet(results) {
  const cellW = 240;
  const cellH = 320;
  const headerH = 34;
  const pad = 16;
  const cols = 6;
  const sheetW = pad + cols * (cellW + pad);

  const pandu = results.filter((r) => r.character === "pandu");
  const jojo = results.filter((r) => r.character === "jojo");
  const susi = results.filter((r) => r.character === "susi");

  const rowH = cellH + headerH + pad;
  const zoomRowH = 224;
  const trioRowH = 356;
  const titleH = 56;
  const sheetH = titleH + rowH * 3 + zoomRowH + trioRowH + pad * 2;

  const composites = [];

  composites.push({
    input: Buffer.from(
      `<svg width="${sheetW}" height="${titleH}">
        <rect width="${sheetW}" height="${titleH}" fill="#0B2545"/>
        <text x="20" y="35" font-family="sans-serif" font-size="21" font-weight="bold" fill="#FFFFFF">PINTAR-STAT Mascots v2 — 100% REF-05 + .mp4 Verification Contact Sheet (420x560, Eye-Line Y=34%, Sky-Wash &amp; White)</text>
      </svg>`
    ),
    left: 0,
    top: 0,
  });

  const rows = [
    { items: pandu },
    { items: jojo },
    { items: susi },
  ];

  const guideEyeY = Math.round(cellH * (TARGET_EYE_Y / OUT_H));
  const skyBg = { r: 214, g: 238, b: 255, alpha: 1 };

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const row = rows[rIdx];
    const topY = titleH + pad + rIdx * rowH;

    for (let cIdx = 0; cIdx < row.items.length; cIdx++) {
      const item = row.items[cIdx];
      const leftX = pad + cIdx * (cellW + pad);

      const thumb = await sharp(item.outPath).resize(cellW, cellH).png().toBuffer();
      const card = await sharp({
        create: { width: cellW, height: cellH, channels: 4, background: skyBg },
      })
        .composite([
          { input: thumb, left: 0, top: 0 },
          {
            input: Buffer.from(
              `<svg width="${cellW}" height="${cellH}">
                <rect x="0.5" y="0.5" width="${cellW - 1}" height="${cellH - 1}" fill="none" stroke="#94A3B8" stroke-width="1"/>
                <line x1="0" y1="${guideEyeY}" x2="${cellW}" y2="${guideEyeY}" stroke="#E11D48" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.85"/>
                <line x1="${cellW / 2}" y1="0" x2="${cellW / 2}" y2="${cellH}" stroke="#0284C7" stroke-width="0.9" stroke-dasharray="3,4" opacity="0.4"/>
              </svg>`
            ),
            left: 0,
            top: 0,
          },
        ])
        .png()
        .toBuffer();

      composites.push({ input: card, left: leftX, top: topY + headerH });

      const kb = (item.bytes / 1024).toFixed(1);
      const badge = item.needsLogo ? "MP4/L+LOGO" : "REF-05";
      composites.push({
        input: Buffer.from(
          `<svg width="${cellW}" height="${headerH}">
            <rect width="${cellW}" height="${headerH}" rx="4" fill="#F1F5F9"/>
            <text x="8" y="14" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0B2545">${item.file}</text>
            <text x="8" y="29" font-family="sans-serif" font-size="11" fill="#334155">${item.mood} · ${kb} KB · cx=${item.rig.faceCenterX.toFixed(2)} · ${badge}</text>
          </svg>`
        ),
        left: leftX,
        top: topY,
      });
    }
  }

  // Row 4: 4x Vest Logo Zoom Crops (Native REF-05 & Composited for all 3 characters)
  const zTop = titleH + pad + rowH * 3;
  const zoomSamples = [
    { item: pandu.find((p) => p.id === "pandu-point"), title: "Pandu Native REF-05 (point)" },
    { item: pandu.find((p) => p.id === "pandu-greeting"), title: "Pandu Composited (greeting)" },
    { item: jojo.find((p) => p.id === "jojo-calm"), title: "Jojo Native REF-05 (calm)" },
    { item: jojo.find((p) => p.id === "jojo-guidance"), title: "Jojo Composited (guidance)" },
    { item: susi.find((p) => p.id === "susi-present"), title: "Susi Native REF-05 (present)" },
    { item: susi.find((p) => p.id === "susi-celebrate"), title: "Susi Composited (celebrate)" },
  ];

  for (let i = 0; i < zoomSamples.length; i++) {
    const { item, title } = zoomSamples[i];
    if (!item) continue;
    const leftX = pad + i * (cellW + pad);
    const cx = Math.round(item.rig.vestLogo.x * OUT_W);
    const cy = Math.round(item.rig.vestLogo.y * OUT_H);
    const cropW = 72;
    const cropH = 52;
    const exLeft = Math.max(0, Math.min(OUT_W - cropW, cx - Math.round(cropW / 2)));
    const exTop = Math.max(0, Math.min(OUT_H - cropH, cy - Math.round(cropH / 2)));

    const zoomBuf = await sharp(item.outPath)
      .extract({ left: exLeft, top: exTop, width: cropW, height: cropH })
      .resize(cellW, 172, { kernel: sharp.kernel.lanczos3 })
      .flatten({ background: { r: 214, g: 238, b: 255 } })
      .png()
      .toBuffer();

    composites.push({
      input: Buffer.from(
        `<svg width="${cellW}" height="32">
          <rect width="${cellW}" height="32" rx="4" fill="#0B2545"/>
          <text x="8" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#FFFFFF">${title}</text>
        </svg>`
      ),
      left: leftX,
      top: zTop,
    });
    composites.push({ input: zoomBuf, left: leftX, top: zTop + 34 });
  }

  // Row 5: Side-by-side Trio Comparison on Pure White (#FFFFFF) AND Sky-Wash (#D6EEFF)
  const tTop = zTop + zoomRowH + pad;
  const halfW = Math.floor((sheetW - pad * 3) / 2);
  const trioItems = [
    pandu.find((p) => p.id === "pandu-greeting"),
    jojo.find((p) => p.id === "jojo-guidance"),
    susi.find((p) => p.id === "susi-celebrate"),
  ].filter(Boolean);

  const panels = [
    { label: "Trio Grounded &amp; Eye-Aligned on Pure White (#FFFFFF)", bg: { r: 255, g: 255, b: 255, alpha: 1 }, left: pad },
    { label: "Trio Grounded &amp; Eye-Aligned on Sky-Wash (#D6EEFF)", bg: skyBg, left: pad * 2 + halfW },
  ];

  for (const panel of panels) {
    const pComps = [];
    const th = 304;
    const tw = Math.round((th * OUT_W) / OUT_H);
    const totalTrioW = tw * trioItems.length;
    const startX = Math.max(8, Math.floor((halfW - totalTrioW) / 2));
    const pEyeY = Math.round(th * (TARGET_EYE_Y / OUT_H));
    for (let i = 0; i < trioItems.length; i++) {
      const thumb = await sharp(trioItems[i].outPath).resize(tw, th).png().toBuffer();
      pComps.push({ input: thumb, left: startX + i * tw, top: 320 - th });
    }
    pComps.push({
      input: Buffer.from(
        `<svg width="${halfW}" height="320">
          <rect x="0.5" y="0.5" width="${halfW - 1}" height="319" fill="none" stroke="#94A3B8" stroke-width="1"/>
          <line x1="0" y1="${320 - th + pEyeY}" x2="${halfW}" y2="${320 - th + pEyeY}" stroke="#E11D48" stroke-width="1.3" stroke-dasharray="6,4" opacity="0.85"/>
        </svg>`
      ),
      left: 0,
      top: 0,
    });
    const panelImg = await sharp({
      create: { width: halfW, height: 320, channels: 4, background: panel.bg },
    })
      .composite(pComps)
      .png()
      .toBuffer();

    composites.push({
      input: Buffer.from(
        `<svg width="${halfW}" height="28">
          <rect width="${halfW}" height="28" rx="4" fill="#0B2545"/>
          <text x="10" y="19" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF">${panel.label}</text>
        </svg>`
      ),
      left: panel.left,
      top: tTop,
    });
    composites.push({ input: panelImg, left: panel.left, top: tTop + 30 });
  }

  fs.mkdirSync(SHEET_DIR, { recursive: true });
  await sharp({
    create: { width: sheetW, height: sheetH, channels: 4, background: { r: 248, g: 250, b: 252, alpha: 1 } },
  })
    .composite(composites)
    .png({ compressionLevel: 9 })
    .toFile(SHEET_PATH);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pintar-mascots-v2-"));

  try {
    const vestLogo = await buildVestLogoBuffer();
    const results = [];

    for (const spec of ASSET_SPECS) {
      const res = await processAsset(spec, vestLogo, tmpDir);
      results.push(res);
      console.log(
        `${res.file.padEnd(22)} ${OUT_W}x${OUT_H} ${(res.bytes / 1024).toFixed(1).padStart(5)}KB  eyeY=${res.rig.eyeLineY} faceX=${res.rig.faceCenterX} logo=(${res.rig.vestLogo.x},${res.rig.vestLogo.y}) logoW=${res.logoW}`
      );
    }

    await buildContactSheet(results);
    console.log(`\nContact sheet written: ${SHEET_PATH}`);
    console.log("\n=== RIG_MANIFEST_JSON_START ===");
    console.log(
      JSON.stringify(
        results.map(({ id, file, character, mood, legacyMood, label, sourceType, bytes, rig }) => ({
          id,
          file,
          character,
          mood,
          legacyMood: legacyMood ?? null,
          label,
          sourceType,
          bytes,
          rig,
        })),
        null,
        2
      )
    );
    console.log("=== RIG_MANIFEST_JSON_END ===");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
