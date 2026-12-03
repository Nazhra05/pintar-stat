"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import {
  CASES,
  GSBPM_PHASES,
  checkCases,
  evaluateRecommendation,
  type Bucket,
  type CaseId,
  type Recommendation,
  type Source,
} from "@/domain/learning/langkah-1";
import { play, playVo, setMood, setMuted, startSound, stopSound, stopVo } from "./sound";
import "./desk-scene.css";

// Kelas 0 Langkah 1 "Satu angka, dua versi" as one scene at the learner's desk. Pak Sekda asks for one number for
// tomorrow's posyandu & newborn service allocation meeting; the learner reads both desk folders, tests 3 real birth
// cases, recommends a number, sees the morning outcome, and learns GSBPM Fase 1 (Identifikasi Kebutuhan) with Pandu.
// The room is a low-poly 3D model with its light baked in Blender (public/langkah/desk-scene.glb, made by
// tools/desk-scene, sources in references/assets/SOURCES.md), so it is drawn unlit; only the camera and the phone move.
type Phase = "intro" | "desk" | "buzz" | "chat" | "cue" | "files" | "cases" | "night" | "debrief";
type Msg = { from: "sekda" | "me"; text: string; time: string };

const OPENING: Msg[] = [
  {
    from: "sekda",
    time: "16:45",
    text: "Sore. Besok jam 08.00 Pak Bupati rapat alokasi layanan bayi baru lahir dan posyandu Kecamatan X.",
  },
  {
    from: "sekda",
    time: "16:45",
    text: "Di meja saya ada dua angka kelahiran 2025: Dinkes 412, Dukcapil 389. Sebelum bahan saya kunci, cek dulu kenapa beda dan pastikan angka mana yang harus saya pakai.",
  },
];

const RECOMMENDATIONS: Record<Recommendation, string> = {
  "412": "Pakai 412 dari Dinkes, Pak. Rapat besok membahas layanan bayi baru lahir di lapangan, sedangkan 389 hanya menghitung akta yang sudah terbit.",
  "389": "Pakai 389 dari Dukcapil, Pak. Itu data resmi kependudukan berdasarkan akta kelahiran yang sudah diterbitkan.",
  both: "Kirim keduanya saja, Pak: 412 dan 389 sama-sama data resmi. Biar Pak Bupati yang memilih di rapat besok.",
};

const MORNING: Record<Recommendation, string[]> = {
  "412": [
    "Rapat berjalan lancar. Angka 412 cocok untuk menghitung kebutuhan posyandu dan imunisasi bayi, dan selisihnya dengan 389 jadi catatan untuk jemput bola akta.",
  ],
  "389": [
    "Tadi Pak Bupati menyoroti bahwa bayi baru lahir yang belum punya akta tidak masuk hitungan posyandu. Bahan alokasi layanan ini diminta direvisi siang ini.",
  ],
  both: [
    "Rapat sempat tersendat. Pak Bupati bingung mau pakai basis angka yang mana untuk alokasi anggaran layanan bayi, karena dua-duanya punya hitungan berbeda.",
  ],
};

// What each folder says about its number: source, what it counts, where, and when (see src/domain/learning/langkah-1.ts).
const FOLDERS: { source: Source; name: string; number: string; record: string; notes: string[] }[] = [
  {
    source: "dinkes",
    name: "Dinas Kesehatan",
    number: "412",
    record: "Laporan kesehatan ibu dan anak dari puskesmas",
    notes: [
      "Setiap bulan puskesmas melaporkan bayi yang lahir hidup dari ibu yang tinggal di wilayah kerjanya, meski KK-nya masih di kecamatan lain.",
      "Bayi yang lahir di rumah sakit ikut dilaporkan, asal ibunya tinggal di wilayah itu.",
      "Bayi masuk ke bulan ia lahir: Januari sampai Desember 2025.",
    ],
  },
  {
    source: "dukcapil",
    name: "Dukcapil",
    number: "389",
    record: "Akta kelahiran yang diterbitkan Disdukcapil",
    notes: [
      "Kelahiran dilaporkan ke Disdukcapil sesuai alamat di Kartu Keluarga, bukan tempat bayi lahir.",
      "Batas melapor 60 hari. Yang terlambat tetap bisa diurus, kadang baru tahun berikutnya.",
      "Yang dihitung: akta yang terbit Januari sampai Desember 2025.",
    ],
  },
];

const CASE_BUCKETS: { value: Bucket; label: string }[] = [
  { value: "dinkes", label: "412 Dinkes" },
  { value: "dukcapil", label: "389 Dukcapil" },
  { value: "both", label: "Keduanya" },
];

const FLIP_OPTIONS = [
  { id: "412", text: "412 Dinas Kesehatan", correct: false },
  { id: "389", text: "389 Dukcapil", correct: true },
] as const;

const BEAT0_LINES: Record<Recommendation, string> = {
  "412":
    "Hai, aku Pandu. Pilihanmu pakai 412 tadi pas untuk alokasi layanan bayi di lapangan. Sekarang coba balik kebutuhannya: kalau minggu depan rapatnya membahas target penerbitan akta kelahiran, angka mana yang kamu pakai?",
  "389":
    "Hai, aku Pandu. Tadi rapatnya soal layanan bayi di lapangan, jadi 389 meleset karena bayi yang belum punya akta tidak terhitung. Nah, kalau minggu depan rapatnya membahas target penerbitan akta kelahiran, angka mana yang kamu pakai?",
  both:
    "Hai, aku Pandu. Mengirim keduanya tanpa rekomendasi bikin rapat tersendat, karena alokasi layanan butuh satu angka yang sesuai tujuannya. Nah, kalau minggu depan rapatnya membahas target penerbitan akta kelahiran, angka mana yang kamu pakai?",
};

const DEBRIEF_LINES = {
  wrong:
    "Belum tepat. 412 menghitung bayi lahir di puskesmas, padahal rapat minggu depan fokus pada penerbitan akta. Coba pilih lagi.",
  beat1:
    "Tepat! Angka tidak dinilai benar begitu saja, tapi cocok atau tidak dengan tujuannya. Dalam alur kerja statistik GSBPM yang terdiri dari delapan fase, langkah pertama selalu Fase 1, Identifikasi Kebutuhan.",
  beat2:
    "Langkah 1 selesai! Mulai sekarang, sebelum mengirim angka dari OPD-mu, pastikan dulu angka itu dipakai untuk keputusan apa. Aturan catat di balik dua map tadi akan kita bedah lagi di langkah berikutnya. Sampai jumpa!",
};

// Pandu's eyes in each pose image (505x640): centre, radii, and the skin colour just below, measured from the files.
// A drawn lid in that colour closes over them for a blink; the drawings themselves stay unaltered.
const EYES: Record<"thinking" | "stop" | "pointing", [number, number, number, number, string][]> = {
  thinking: [
    [240, 239, 23, 24, "#fecda9"],
    [312, 219, 19.5, 21, "#fecdab"],
  ],
  stop: [
    [247.5, 234, 21.5, 23, "#fed0b5"],
    [322, 219, 18, 21.5, "#fdcfb3"],
  ],
  pointing: [
    [236, 240.5, 21, 24.5, "#f4c7a0"],
    [310, 222.5, 19, 22.5, "#f7c5a2"],
  ],
};

// Time to read a line before what follows it appears.
const readTime = (line: string) => Math.max(1.2, line.split(/\s+/).length * 0.22);

// Blender (z up) to three.js (y up), the same conversion the glTF export applies.
const b = (x: number, y: number, z: number) => new THREE.Vector3(x, z, -y);
// A seated view of the desk and the window on a landscape screen; closer to the phone on a portrait one.
const POSE = {
  wide: { pos: b(0, -0.75, 1.28), target: b(0.05, 1.3, 1.18), fov: 56 },
  tall: { pos: b(0.12, -0.45, 1.22), target: b(0.22, 0.9, 0.95), fov: 66 },
};
const PHONE = b(0.3, 0.42, 0.758);
const FOLDERS_AT = b(0.49, 0.93, 0.78);
const SCREEN_OFF = new THREE.Color("#0b0d11");
const SCREEN_ON = new THREE.Color("#d6e8ff");
// How long Pak Sekda types a message before it appears (seconds).
const typing = (text: string) => Math.min(2.4, 0.7 + text.split(/\s+/).length * 0.07);

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(214,232,255,0.9)");
  r.addColorStop(1, "rgba(214,232,255,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function DeskScene({ hasVo = false }: { hasVo?: boolean }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [ready, setReady] = useState(false);
  const [log, setLog] = useState<Msg[]>(OPENING);
  const [shown, setShown] = useState(0);
  const [hurry, setHurry] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [investigated, setInvestigated] = useState(false);
  const [choice, setChoice] = useState<Recommendation | null>(null);
  const [morning, setMorning] = useState(false);
  const [opened, setOpened] = useState<Source[]>([]);
  const [answers, setAnswers] = useState<Partial<Record<CaseId, Bucket>>>({});
  const [wrongCases, setWrongCases] = useState<CaseId[] | null>(null);
  const [casesVerified, setCasesVerified] = useState(false);
  const [beat, setBeat] = useState(0);
  const [flipWrong, setFlipWrong] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<Phase>("intro");
  const look = useRef({ x: 0, y: 0 });

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const el = canvas.current!;
    const host = root.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true });
    // At least 1.5x, so the low-poly edges stay smooth on a 1x screen.
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, 1.5), 2));
    const anisotropy = renderer.capabilities.getMaxAnisotropy();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1a0e07");
    const camera = new THREE.PerspectiveCamera(56, 1, 0.05, 1000);

    const pivot = new THREE.Group();
    pivot.position.copy(PHONE);
    const screen = new THREE.MeshBasicMaterial({ color: SCREEN_OFF.clone() });
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.36),
      new THREE.MeshBasicMaterial({
        map: glowTexture(),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.copy(PHONE).add(new THREE.Vector3(0, 0.003, 0));

    let frame = 0;
    let disposed = false;
    new GLTFLoader().load("/langkah/desk-scene.glb", (gltf) => {
      if (disposed) return;
      gltf.scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const map = (o.material as THREE.MeshStandardMaterial).map;
        // The desk is seen at a low angle; anisotropic filtering keeps its texture sharp.
        if (map) map.anisotropy = anisotropy;
        o.material = o.name === "SCREEN" ? screen : new THREE.MeshBasicMaterial({ map });
      });
      for (const name of ["PHONE", "SCREEN"]) {
        const mesh = gltf.scene.getObjectByName(name)!;
        pivot.add(mesh);
        mesh.position.copy(PHONE).negate();
      }
      scene.add(gltf.scene, pivot, glow);
      setReady(true);
    });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const clock = new THREE.Clock();
    const smooth = { x: 0, y: 0, lean: 0, lit: 0 };
    const focus = new THREE.Vector3().copy(PHONE);
    let buzzAt = -1;
    const pos = new THREE.Vector3();
    const target = new THREE.Vector3();
    const projected = new THREE.Vector3();
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      const p = phaseRef.current;
      const buzz = p === "buzz";
      const atPhone = buzz || p === "chat";
      const atFolders = p === "cue" || p === "files" || p === "cases";
      if (buzz && buzzAt < 0) buzzAt = t;
      if (!buzz) buzzAt = -1;
      const k = still ? 1 : 0.035;
      smooth.x += (look.current.x - smooth.x) * k;
      smooth.y += (look.current.y - smooth.y) * k;
      smooth.lean += ((atPhone || atFolders ? 1 : 0) - smooth.lean) * (still ? 1 : 0.02);
      smooth.lit += ((atPhone ? 1 : 0) - smooth.lit) * (still ? 1 : 0.15);
      focus.lerp(atFolders ? FOLDERS_AT : PHONE, still ? 1 : 0.04);

      // The camera settles in during the first seconds, breathes a little, follows the pointer, and leans toward
      // what the learner has to look at: the phone, or the two folders.
      const pose = camera.aspect < 1 ? POSE.tall : POSE.wide;
      const settle = still ? 0 : Math.pow(1 - Math.min(1, t / 2.6), 3);
      pos.copy(pose.pos).lerp(focus, smooth.lean * 0.14);
      pos.y += settle * 0.12;
      pos.z += settle * 0.3;
      if (!still) {
        pos.x += Math.sin(t * 0.45) * 0.006;
        pos.y += Math.sin(t * 0.7) * 0.004;
      }
      target.copy(pose.target).lerp(focus, smooth.lean * 0.4);
      target.x += smooth.x * 0.14;
      target.y -= smooth.y * 0.08;
      camera.position.copy(pos);
      camera.fov = pose.fov - smooth.lean * 5;
      camera.lookAt(target);
      camera.updateProjectionMatrix();

      // The phone shakes in bursts of a second every 3.2 s while it buzzes; its screen glows while it is in use.
      const cycle = buzzAt < 0 ? 9 : (t - buzzAt) % 3.2;
      const shaking = !still && cycle < 1.1;
      pivot.rotation.y = shaking ? Math.sin(cycle * 95) * 0.05 : 0;
      pivot.position.x = PHONE.x + (shaking ? Math.sin(cycle * 130) * 0.0015 : 0);
      screen.color.copy(SCREEN_OFF).lerp(SCREEN_ON, smooth.lit);
      (glow.material as THREE.MeshBasicMaterial).opacity = smooth.lit * (shaking ? 1 : 0.75);

      // The hotspot (phone or folders) follows its place on screen.
      projected.copy(atFolders ? FOLDERS_AT : PHONE).project(camera);
      host.style.setProperty("--hx", `${((projected.x + 1) / 2) * 100}%`);
      host.style.setProperty("--hy", `${((1 - projected.y) / 2) * 100}%`);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const toDesk = setTimeout(() => setPhase("desk"), 2400);
    const toBuzz = setTimeout(() => setPhase("buzz"), 4000);
    return () => {
      clearTimeout(toDesk);
      clearTimeout(toBuzz);
    };
  }, [ready]);

  // Sound starts at once when the page was already tapped (for example on Beranda), otherwise on the first tap here.
  useEffect(() => {
    let off = false;
    try {
      off = localStorage.getItem("pintar-stat:sound") === "off";
    } catch {}
    setMuted(off);
    if (off) queueMicrotask(() => setSoundOn(false));
    if (navigator.userActivation?.hasBeenActive) startSound();
    return () => stopSound();
  }, []);

  // Calm office music; tense after a misaligned recommendation in the morning meeting until debrief; silent at night.
  useEffect(() => {
    const tense =
      phase !== "debrief" && morning && choice !== null && !evaluateRecommendation(choice).fitsNeed;
    setMood(phase === "night" ? "off" : tense ? "tense" : "calm");
  }, [phase, morning, choice]);

  useEffect(() => {
    if (phase !== "buzz") return;
    // Browsers allow vibration only after the user has tapped the page, for example on Beranda before coming here.
    if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.([140, 90, 140]);
    play("ding");
    play("buzz");
    const again = setInterval(() => play("buzz"), 3200);
    return () => clearInterval(again);
  }, [phase]);

  // The next chat message appears after Pak Sekda has typed it; the learner's own messages go out at once.
  useEffect(() => {
    if (phase !== "chat" || shown >= log.length) return;
    const next = log[shown];
    const t = setTimeout(
      () => {
        setShown(shown + 1);
        play(next.from === "me" ? "send" : "receive");
        // The first message after the meeting: a warm chime when the recommendation fit, a sting otherwise.
        if (next.time === "09:30" && log[shown - 1]?.time !== "09:30" && choice !== null) {
          play(evaluateRecommendation(choice).fitsNeed ? "dawn" : "sting");
        }
      },
      hurry || next.from === "me" ? 150 : typing(next.text) * 1000,
    );
    return () => clearTimeout(t);
  }, [phase, shown, log, hurry, choice]);

  // The night passes, then the phone buzzes with Pak Sekda's message after the meeting.
  useEffect(() => {
    if (phase !== "night" || choice === null) return;
    play("night");
    const toMorning = setTimeout(() => {
      setMorning(true);
      setLog((l) => [...l, ...MORNING[choice].map((text) => ({ from: "sekda" as const, time: "09:30", text }))]);
      setPhase("buzz");
    }, 3600);
    return () => clearTimeout(toMorning);
  }, [phase, choice]);

  useEffect(() => {
    thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: "smooth" });
  }, [shown, phase]);

  const voSrc =
    !hasVo || choice === null
      ? null
      : beat === 0
        ? flipWrong
          ? "/pandu/vo/beat0-wrong.mp3"
          : `/pandu/vo/beat0-${choice}.mp3`
        : beat === 1
          ? "/pandu/vo/beat1-gsbpm.mp3"
          : "/pandu/vo/beat2-closing.mp3";

  // Plays Pandu's neural VO clip for the active debrief beat and cleans up when leaving debrief.
  useEffect(() => {
    if (phase !== "debrief" || !voSrc) {
      stopVo();
      queueMicrotask(() => setSpeaking(false));
      return;
    }
    queueMicrotask(() => setSpeaking(true));
    playVo(voSrc, () => setSpeaking(false));
    return () => {
      stopVo();
    };
  }, [phase, voSrc]);

  const post = (msgs: Msg[]) => {
    setHurry(false);
    setLog([...log, ...msgs]);
  };

  const recommend = (r: Recommendation) => {
    setChoice(r);
    post([
      { from: "me", time: "18:20", text: RECOMMENDATIONS[r] },
      { from: "sekda", time: "18:22", text: "Baik, saya masukkan ke bahan rapat besok pagi." },
    ]);
  };

  const restart = () => {
    stopVo();
    setSpeaking(false);
    setLog(OPENING);
    setShown(0);
    setHurry(false);
    setInvestigated(false);
    setChoice(null);
    setMorning(false);
    setOpened([]);
    setAnswers({});
    setWrongCases(null);
    setCasesVerified(false);
    setBeat(0);
    setFlipWrong(false);
    setPhase("buzz");
  };

  const pickCase = (id: CaseId, bucket: Bucket) => {
    play("place");
    setAnswers((prev) => ({ ...prev, [id]: bucket }));
    setWrongCases(null);
    setCasesVerified(false);
  };

  const verifyCases = () => {
    const res = checkCases(answers);
    if (res.complete) {
      play("right");
      setWrongCases([]);
      setCasesVerified(true);
      return;
    }
    play("wrong");
    setWrongCases(res.wrong);
  };

  const toggleSound = () => {
    const on = !soundOn;
    setSoundOn(on);
    setMuted(!on);
    if (on) startSound();
    try {
      localStorage.setItem("pintar-stat:sound", on ? "on" : "off");
    } catch {}
  };

  // The view turns a little toward the pointer (mouse, or a finger dragging on a phone).
  const turn = (e: PointerEvent<HTMLElement>) => {
    look.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    look.current.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const latest = [...log].reverse().find((m) => m.from === "sekda")!;
  const allAnswered = CASES.every((c) => answers[c.id]);
  const hotspot = phase === "buzz" ? "Ketuk HP" : phase === "cue" ? "Buka map" : null;
  const goal =
    phase === "buzz"
      ? "Ada pesan masuk. Cek HP-mu."
      : phase === "cue" || phase === "files"
        ? "Cek dua map di mejamu."
        : phase === "cases"
          ? "Uji 3 kasus bayi dari kecamatan."
          : null;

  const line =
    choice === null
      ? ""
      : beat === 0
        ? flipWrong
          ? DEBRIEF_LINES.wrong
          : BEAT0_LINES[choice]
        : beat === 1
          ? DEBRIEF_LINES.beat1
          : DEBRIEF_LINES.beat2;
  const pose = beat === 0 ? (flipWrong ? "stop" : "thinking") : "pointing";
  const card =
    morning || phase === "night"
      ? ["09:30 WIB", "Keesokan harinya."]
      : ["16:45 WIB", "Ruang kerjamu. Sebentar lagi jam pulang."];

  return (
    <main
      ref={root}
      className={`ds is-${phase}${ready ? " is-ready" : ""}${morning ? " is-morning" : ""}`}
      onPointerMove={turn}
      onPointerDown={startSound}
    >
      <canvas ref={canvas} className="ds-canvas" />
      <div className="ds-grade" aria-hidden="true" />

      {hotspot ? (
        <>
          <span className="ds-ring" aria-hidden="true" />
          <button
            className="ds-hotspot"
            type="button"
            aria-label={hotspot}
            onClick={() => {
              play(phase === "buzz" ? "open" : "paper");
              setPhase(phase === "buzz" ? "chat" : "files");
            }}
          />
          <span key={phase} className="ds-tap">
            {hotspot}
          </span>
        </>
      ) : null}

      <div className="ds-intro" aria-hidden={phase !== "intro" && phase !== "night"}>
        <p key={card[0]} className="ds-intro-time">
          {card[0]}
        </p>
        <p key={card[1]} className="ds-intro-place">
          {card[1]}
        </p>
      </div>

      {goal ? (
        <section className="ds-goal" aria-label="Tujuan">
          <small>Langkah 1</small>
          <strong>{goal}</strong>
        </section>
      ) : null}

      {phase === "buzz" ? (
        <div key={log.length} className="ds-notif" role="status">
          <span className="ds-notif-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width={22} height={22}>
              <path
                d="M12 3.5c-4.9 0-8.6 3.4-8.6 7.6 0 2.2 1 4.2 2.7 5.6l-.7 3.3 3.4-1.8c1 .3 2.1.5 3.2.5 4.9 0 8.6-3.4 8.6-7.6S16.9 3.5 12 3.5Z"
                fill="#ffffff"
              />
            </svg>
          </span>
          <span className="ds-notif-text">
            <span className="ds-notif-head">
              <strong>Forum Satu Data Kabupaten</strong>
              <time>{latest.time}</time>
            </span>
            <span className="ds-notif-body">Pak Sekda: {log[shown]?.text ?? latest.text}</span>
          </span>
        </div>
      ) : null}

      {phase === "chat" ? (
        <section className="ds-phone" aria-label="Forum Satu Data Kabupaten">
          <header className="ds-phone-head">
            <span className="ds-phone-avatar" aria-hidden="true">
              SD
            </span>
            <span>
              <strong>Forum Satu Data Kabupaten</strong>
              <small>Grup</small>
            </span>
          </header>
          <div ref={thread} className="ds-thread" role="log" onClick={() => setHurry(true)}>
            {log.slice(0, shown).map((m, i) => (
              <p key={i} className={`ds-msg is-${m.from} is-new`}>
                {m.from === "sekda" ? <b>Pak Sekda</b> : null}
                {m.text}
                <time>{m.time}</time>
              </p>
            ))}
            {shown < log.length && log[shown].from === "sekda" ? (
              <p className="ds-msg is-sekda ds-typing" aria-label="Pak Sekda sedang mengetik">
                <span />
                <span />
                <span />
              </p>
            ) : null}
          </div>
          {shown === log.length ? (
            <div key={log.length} className="ds-phone-actions" style={{ animationDelay: `${hurry ? 0 : readTime(latest.text)}s` }}>
              {!investigated ? (
                <button
                  type="button"
                  className="ds-btn"
                  onClick={() => {
                    play("tick");
                    setHurry(false);
                    setPhase("cue");
                  }}
                >
                  Cek dua map di meja
                </button>
              ) : choice === null ? (
                <>
                  <small>Rekomendasi untuk rapat besok</small>
                  {(["412", "389", "both"] as const).map((r) => (
                    <button key={r} type="button" className="ds-reply" onClick={() => recommend(r)}>
                      {RECOMMENDATIONS[r]}
                    </button>
                  ))}
                </>
              ) : !morning ? (
                <button
                  type="button"
                  className="ds-btn"
                  onClick={() => {
                    play("tick");
                    setHurry(false);
                    setPhase("night");
                  }}
                >
                  Tutup HP
                </button>
              ) : (
                <button
                  type="button"
                  className="ds-btn"
                  onClick={() => {
                    play("tick");
                    setPhase("debrief");
                  }}
                >
                  Lanjut ke ulasan Pandu
                </button>
              )}
            </div>
          ) : null}
        </section>
      ) : null}

      {phase === "files" ? (
        <section className="ds-sheet" aria-label="Dua map di meja">
          <h2>Dua map, dua angka</h2>
          <p className="ds-lead">Buka keduanya untuk melihat aturan pencatatan masing-masing dinas.</p>
          <div className="ds-folders">
            {FOLDERS.map((f) => {
              const open = opened.includes(f.source);
              return (
                <button
                  key={f.source}
                  type="button"
                  className={`ds-folder is-${f.source}${open ? " is-open" : ""}`}
                  aria-expanded={open}
                  onClick={() => {
                    play("paper");
                    setOpened((o) => (o.includes(f.source) ? o : [...o, f.source]));
                  }}
                >
                  <span className="ds-folder-name">{f.name}</span>
                  <strong>{f.number}</strong>
                  <span className="ds-folder-sub">Kelahiran 2025, Kecamatan X</span>
                  {open ? (
                    <span className="ds-folder-note">
                      <b>{f.record}</b>
                      {f.notes.map((n) => (
                        <span key={n}>{n}</span>
                      ))}
                    </span>
                  ) : (
                    <span className="ds-folder-hint">Ketuk untuk membuka</span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="ds-sheet-actions">
            {opened.length < 2 ? (
              <span className="ds-pool-empty">Buka kedua map dulu.</span>
            ) : (
              <button
                type="button"
                className="ds-btn ds-later"
                style={{ animationDelay: "1.4s" }}
                onClick={() => {
                  play("tick");
                  setPhase("cases");
                }}
              >
                Uji 3 kasus bayi
              </button>
            )}
          </div>
        </section>
      ) : null}

      {phase === "cases" ? (
        <section className="ds-sheet" aria-label="Uji 3 kasus bayi">
          <h2>Masuk angka yang mana?</h2>
          <p className="ds-lead">Berdasarkan aturan di dua map tadi, tentukan setiap kasus bayi di Kecamatan X untuk tahun 2025.</p>
          <div className="ds-cases">
            {CASES.map((c, idx) => {
              const picked = answers[c.id];
              const isWrong = wrongCases?.includes(c.id) ?? false;
              return (
                <article key={c.id} className={`ds-case${isWrong ? " is-wrong" : casesVerified ? " is-right" : ""}`}>
                  <p className="ds-case-text">
                    <span className="ds-kicker">Kasus {idx + 1}</span>
                    {c.text}
                  </p>
                  <div className="ds-case-opts" role="group" aria-label={`Pilihan untuk kasus ${idx + 1}`}>
                    {CASE_BUCKETS.map((bOpt) => (
                      <button
                        key={bOpt.value}
                        type="button"
                        className={`ds-case-opt${picked === bOpt.value ? " is-picked" : ""}`}
                        aria-pressed={picked === bOpt.value}
                        onClick={() => pickCase(c.id, bOpt.value)}
                      >
                        {bOpt.label}
                      </button>
                    ))}
                  </div>
                  {isWrong ? (
                    <p className="ds-case-hint" role="status">
                      {c.hint}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
          {casesVerified ? (
            <p className="ds-case-pass" role="status">
              Semua tepat! Sekarang kamu tahu kenapa kedua angka berbeda. Saatnya beri rekomendasi untuk rapat Pak Bupati besok.
            </p>
          ) : null}
          <div className="ds-sheet-actions">
            <button
              type="button"
              className="ds-btn is-ghost"
              onClick={() => {
                play("tick");
                setPhase("files");
              }}
            >
              Lihat map lagi
            </button>
            {casesVerified ? (
              <button
                type="button"
                className="ds-btn"
                onClick={() => {
                  play("tick");
                  setInvestigated(true);
                  setPhase("chat");
                }}
              >
                Balas Pak Sekda
              </button>
            ) : (
              <button type="button" className="ds-btn" disabled={!allAnswered} onClick={verifyCases}>
                Cek jawaban
              </button>
            )}
          </div>
        </section>
      ) : null}

      {phase === "debrief" && choice ? (
        <section className="ds-debrief" aria-label="Penjelasan dari Pandu">
          <div className="ds-debrief-panel">
            <div key={pose} className="ds-pandu">
              <div className="ds-pandu-body">
                <Image src={`/pandu/${pose}.webp`} alt="Pandu" width={505} height={640} priority />
                <svg className="ds-lids" viewBox="0 0 505 640" aria-hidden="true">
                  {EYES[pose].map(([cx, cy, rx, ry, skin]) => (
                    <g key={cx} className="ds-lid">
                      <ellipse cx={cx} cy={cy} rx={rx + 2} ry={ry + 2} fill={skin} />
                      <path
                        d={`M${cx - rx} ${cy + 2}Q${cx} ${cy + ry * 0.45} ${cx + rx} ${cy + 2}`}
                        stroke="#3a2216"
                        strokeWidth={3.5}
                        strokeLinecap="round"
                        fill="none"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
            <div className="ds-talk">
              <div key={`${beat}-${line}`} className="ds-bubble" aria-live="polite">
                <div className="ds-bubble-head">
                  <b>Pandu</b>
                  {voSrc ? (
                    <button
                      type="button"
                      className={`ds-vo-replay${speaking ? " is-speaking" : ""}`}
                      aria-label="Putar ulang suara Pandu"
                      onClick={() => {
                        startSound();
                        setSpeaking(true);
                        playVo(voSrc, () => setSpeaking(false));
                      }}
                    >
                      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 5L6 9H2v6h4l5 4V5z" />
                        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                      </svg>
                      <span>{speaking ? "Berbicara" : "Ulang suara"}</span>
                    </button>
                  ) : null}
                </div>
                <p>{line}</p>
              </div>
              <div key={`${beat}-${flipWrong}`} className="ds-beat" style={{ animationDelay: "0.35s" }}>
                {beat === 0
                  ? FLIP_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="ds-choice"
                        disabled={flipWrong && !opt.correct}
                        onClick={() => {
                          if (!opt.correct) {
                            play("wrong");
                            setFlipWrong(true);
                          } else {
                            play("right");
                            setFlipWrong(false);
                            setBeat(1);
                          }
                        }}
                      >
                        {opt.text}
                      </button>
                    ))
                  : null}
                {beat === 1 ? (
                  <div className="ds-gsbpm-box">
                    <div className="ds-gsbpm" role="list" aria-label="Delapan fase GSBPM">
                      {GSBPM_PHASES.map((name, i) => (
                        <div key={name} role="listitem" className={`ds-gsbpm-step${i === 0 ? " is-active" : ""}`}>
                          <span className="ds-gsbpm-num">{i + 1}</span>
                          <span className="ds-gsbpm-name">{name}</span>
                        </div>
                      ))}
                    </div>
                    <p className="ds-gsbpm-note">
                      Tentukan dulu keputusan apa yang butuh data, sebelum memilih angkanya.
                    </p>
                  </div>
                ) : null}
                {beat === 2 ? (
                  <p className="ds-task">
                    <b>Bawa ke kerja</b>
                    Sebelum mengirim angka dari OPD-mu minggu ini, tanyakan satu hal dulu: angka ini akan dipakai untuk keputusan apa?
                  </p>
                ) : null}
                {beat > 0 ? (
                  <div className="ds-sheet-actions">
                    {beat === 2 ? (
                      <>
                        <button type="button" className="ds-btn is-ghost" onClick={restart}>
                          Ulangi Langkah 1
                        </button>
                        <Link className="ds-btn" href="/">
                          Kembali ke Beranda
                        </Link>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="ds-btn"
                        onClick={() => {
                          play("done");
                          setBeat(2);
                        }}
                      >
                        Lanjut
                      </button>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <button
        type="button"
        className="ds-sound"
        aria-pressed={!soundOn}
        aria-label={soundOn ? "Matikan suara" : "Nyalakan suara"}
        onClick={toggleSound}
      >
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
          {soundOn ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
      </button>
      <Link className="ds-exit" href="/" aria-label="Keluar ke Beranda">
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </Link>
    </main>
  );
}
