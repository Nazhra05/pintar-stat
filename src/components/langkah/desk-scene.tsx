"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { FACTS, checkPlacement, type FactId, type Source } from "@/domain/learning/langkah-1";
import "./desk-scene.css";

// Kelas 0 Langkah 1 "Satu angka, dua versi" as one scene at the learner's desk. Pak Sekda asks in the forum which
// birth number to use; the learner's reply shows its effect the next morning; every path ends with the learner
// checking the two folders on the desk, sorting what each number counts, and a debrief.
// The room is a low-poly 3D model with its light baked in Blender (public/langkah/desk-scene.glb, made by
// tools/desk-scene, sources in references/assets/SOURCES.md), so it is drawn unlit; only the camera and the phone move.
type Phase = "intro" | "desk" | "buzz" | "chat" | "cue" | "files" | "sort" | "night" | "debrief";
type Reply = "412" | "389" | "cek";
type Msg = { from: "sekda" | "me"; text: string; time: string };

const OPENING: Msg[] = [
  {
    from: "sekda",
    time: "16:45",
    text: "Sore. Besok jam 08.00 saya dampingi Pak Bupati rapat evaluasi Kecamatan X. Dinkes lapor kelahiran 412, Dukcapil 389.",
  },
  { from: "sekda", time: "16:45", text: "Angka mana yang saya pakai? Tolong dijawab sore ini." },
];
const REPLIES: Record<Reply, string> = {
  "412": "Pakai 412 saja, Pak. Itu angka Dinkes.",
  "389": "Pakai 389, Pak. Dukcapil yang pegang data kependudukan.",
  cek: "Izin cek dulu, Pak. Dua angka itu bisa jadi menghitung hal yang berbeda. Saya kabari sebelum jam 19.00.",
};
const ACK: Record<Reply, string> = { "412": "Oke, terima kasih.", "389": "Oke, terima kasih.", cek: "Baik, saya tunggu." };
const MORNING: Record<Reply, string[]> = {
  "412": [
    "Tadi Pak Bupati tanya kenapa angka 412 yang saya sampaikan beda dengan laporan Dukcapil, 389. Saya tidak bisa jelaskan.",
    "Jam 13.00 ada rapat lanjutan. Tolong jelaskan kenapa dua angka itu beda.",
  ],
  "389": [
    "Tadi Pak Bupati tanya kenapa angka 389 yang saya sampaikan beda dengan laporan Dinkes, 412. Saya tidak bisa jelaskan.",
    "Jam 13.00 ada rapat lanjutan. Tolong jelaskan kenapa dua angka itu beda.",
  ],
  cek: [
    "Terima kasih penjelasannya semalam. Pak Bupati jadi paham kenapa angkanya beda, dan minta dua-duanya dipakai sesuai keperluan.",
  ],
};
const EXPLANATION =
  "412 dari Dinkes: bayi yang lahir di puskesmas, menurut tanggal lahir dan tempat bersalin.\n389 dari Dukcapil: kelahiran yang didaftarkan untuk akta, menurut tanggal didaftarkan dan alamat keluarga.\nDua-duanya benar, hanya menghitung hal yang berbeda.";
const LESSON = "Jelas sekarang. Lain kali sebelum menjawab, cek dulu angka itu menghitung apa.";

const FOLDERS: { source: Source; name: string; number: string; record: string; note: string }[] = [
  {
    source: "dinkes",
    name: "Dinas Kesehatan",
    number: "412",
    record: "Register persalinan puskesmas",
    note: "Setiap ibu yang bersalin di puskesmas dicatat, dari kecamatan mana pun asalnya. Tanggal yang ditulis adalah tanggal lahir bayi.",
  },
  {
    source: "dukcapil",
    name: "Dukcapil",
    number: "389",
    record: "Pencatatan akta kelahiran",
    note: "Kelahiran dicatat saat didaftarkan untuk akta, menurut alamat keluarga, pada tanggal didaftarkan.",
  },
];
// the facts in a mixed order, so the pool does not already read as the answer
const POOL_ORDER: FactId[] = ["kapan-dukcapil", "apa-dinkes", "dimana-dukcapil", "kapan-dinkes", "apa-dukcapil", "dimana-dinkes"];
const ROWS = [
  { label: "Apa yang dihitung", dinkes: "Bayi yang lahir di puskesmas", dukcapil: "Kelahiran yang didaftarkan untuk akta" },
  { label: "Kapan", dinkes: "Tanggal lahir", dukcapil: "Tanggal didaftarkan" },
  { label: "Di mana", dinkes: "Tempat bersalin", dukcapil: "Alamat keluarga" },
];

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
const STEP = 0.8; // seconds between chat messages appearing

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

export function DeskScene() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [ready, setReady] = useState(false);
  const [log, setLog] = useState<Msg[]>(OPENING);
  const [seen, setSeen] = useState(0);
  const [reply, setReply] = useState<Reply | null>(null);
  const [morning, setMorning] = useState(false);
  const [sent, setSent] = useState(false);
  const [opened, setOpened] = useState<Source[]>([]);
  const [placed, setPlaced] = useState<Partial<Record<FactId, Source>>>({});
  const [picked, setPicked] = useState<FactId | null>(null);
  const [wrong, setWrong] = useState<FactId[] | null>(null);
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
    // at least 1.5x, so the low-poly edges stay smooth on a 1x screen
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
        // the desk is seen at a low angle; anisotropic filtering keeps its texture sharp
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
      const atFolders = p === "cue" || p === "files" || p === "sort";
      if (buzz && buzzAt < 0) buzzAt = t;
      if (!buzz) buzzAt = -1;
      const k = still ? 1 : 0.035;
      smooth.x += (look.current.x - smooth.x) * k;
      smooth.y += (look.current.y - smooth.y) * k;
      smooth.lean += ((atPhone || atFolders ? 1 : 0) - smooth.lean) * (still ? 1 : 0.02);
      smooth.lit += ((atPhone ? 1 : 0) - smooth.lit) * (still ? 1 : 0.15);
      focus.lerp(atFolders ? FOLDERS_AT : PHONE, still ? 1 : 0.04);

      // the camera settles in during the first seconds, breathes a little, follows the pointer, and leans toward
      // what the learner has to look at: the phone, or the two folders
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

      // the phone shakes in bursts of a second every 3.2 s while it buzzes; its screen glows while it is in use
      const cycle = buzzAt < 0 ? 9 : (t - buzzAt) % 3.2;
      const shaking = !still && cycle < 1.1;
      pivot.rotation.y = shaking ? Math.sin(cycle * 95) * 0.05 : 0;
      pivot.position.x = PHONE.x + (shaking ? Math.sin(cycle * 130) * 0.0015 : 0);
      screen.color.copy(SCREEN_OFF).lerp(SCREEN_ON, smooth.lit);
      (glow.material as THREE.MeshBasicMaterial).opacity = smooth.lit * (shaking ? 1 : 0.75);

      // the hotspot (phone or folders) follows its place on screen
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

  useEffect(() => {
    // Browsers allow vibration only after the user has tapped the page, for example on Beranda before coming here.
    if (phase === "buzz" && navigator.userActivation?.hasBeenActive) navigator.vibrate?.([140, 90, 140]);
  }, [phase]);

  // the night passes, then the phone buzzes with Pak Sekda's message after the meeting
  useEffect(() => {
    if (phase !== "night" || reply === null) return;
    const toMorning = setTimeout(() => {
      setMorning(true);
      setLog((l) => [...l, ...MORNING[reply].map((text) => ({ from: "sekda" as const, time: "09:30", text }))]);
      setPhase("buzz");
    }, 3600);
    return () => clearTimeout(toMorning);
  }, [phase, reply]);

  useEffect(() => {
    thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: "smooth" });
  }, [log, phase]);

  // messages the learner has not seen yet appear one after another
  const post = (msgs: Msg[]) => {
    setSeen(log.length);
    setLog([...log, ...msgs]);
  };

  const answer = (r: Reply) => {
    setReply(r);
    post([
      { from: "me", time: "16:46", text: REPLIES[r] },
      { from: "sekda", time: "16:46", text: ACK[r] },
    ]);
  };

  const closePhone = () => {
    setSeen(log.length);
    if (!sent) setPhase(reply === "cek" || morning ? "cue" : "night");
    else setPhase(reply === "cek" && !morning ? "night" : "debrief");
  };

  const send = () => {
    const evening = reply === "cek";
    post([
      { from: "me", time: evening ? "18:20" : "10:05", text: EXPLANATION },
      ...(evening ? [] : [{ from: "sekda" as const, time: "10:07", text: LESSON }]),
    ]);
    setSent(true);
    setPhase("chat");
  };

  const restart = () => {
    setLog(OPENING);
    setSeen(0);
    setReply(null);
    setMorning(false);
    setSent(false);
    setOpened([]);
    setPlaced({});
    setPicked(null);
    setWrong(null);
    setPhase("buzz");
  };

  const place = (source: Source) => {
    if (!picked) return;
    setPlaced({ ...placed, [picked]: source });
    setPicked(null);
    setWrong(null);
  };

  const unplace = (id: FactId) => {
    const next = { ...placed };
    delete next[id];
    setPlaced(next);
    setWrong(null);
  };

  // The view turns a little toward the pointer (mouse, or a finger dragging on a phone).
  const turn = (e: PointerEvent<HTMLElement>) => {
    look.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    look.current.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const fresh = log.length - seen;
  const latest = [...log].reverse().find((m) => m.from === "sekda")!;
  const allPlaced = FACTS.every((f) => placed[f.id]);
  const result = checkPlacement(placed);
  const hotspot = phase === "buzz" ? "Ketuk HP" : phase === "cue" ? "Buka map" : null;
  const goal =
    phase === "buzz" ? "Ada pesan masuk. Cek HP-mu." : phase === "cue" || phase === "files" ? "Cek dua map di mejamu." : null;
  const card = morning || phase === "night" ? ["09:30 WIB", "Keesokan harinya."] : ["16:45 WIB", "Ruang kerjamu. Sebentar lagi jam pulang."];

  return (
    <main
      ref={root}
      className={`ds is-${phase}${ready ? " is-ready" : ""}${morning ? " is-morning" : ""}`}
      onPointerMove={turn}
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
            onClick={() => setPhase(phase === "buzz" ? "chat" : "files")}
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
            <span className="ds-notif-body">Pak Sekda: {log[seen]?.text ?? latest.text}</span>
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
          <div ref={thread} className="ds-thread" role="log">
            {log.map((m, i) => (
              <p
                key={i}
                className={`ds-msg is-${m.from}${i >= seen ? " is-new" : ""}`}
                style={i >= seen ? { animationDelay: `${(i - seen) * STEP}s` } : undefined}
              >
                {m.from === "sekda" ? <b>Pak Sekda</b> : null}
                {m.text}
                <time>{m.time}</time>
              </p>
            ))}
          </div>
          <div className="ds-phone-actions" style={{ animationDelay: `${fresh * STEP}s` }}>
            {reply === null ? (
              <>
                <small>Balas Pak Sekda</small>
                {(["412", "389", "cek"] as const).map((r) => (
                  <button key={r} type="button" className="ds-reply" onClick={() => answer(r)}>
                    {REPLIES[r]}
                  </button>
                ))}
              </>
            ) : (
              <button type="button" className="ds-btn" onClick={closePhone}>
                Tutup HP
              </button>
            )}
          </div>
        </section>
      ) : null}

      {phase === "files" ? (
        <section className="ds-sheet" aria-label="Dua map di meja">
          <h2>Dua map, dua angka</h2>
          <p className="ds-lead">Buka keduanya. Cari tahu apa yang dihitung, kapan, dan di mana.</p>
          <div className="ds-folders">
            {FOLDERS.map((f) => {
              const open = opened.includes(f.source);
              return (
                <button
                  key={f.source}
                  type="button"
                  className={`ds-folder is-${f.source}${open ? " is-open" : ""}`}
                  aria-expanded={open}
                  onClick={() => setOpened((o) => (o.includes(f.source) ? o : [...o, f.source]))}
                >
                  <span className="ds-folder-name">{f.name}</span>
                  <strong>{f.number}</strong>
                  <span className="ds-folder-sub">Kelahiran 2025, Kecamatan X</span>
                  {open ? (
                    <span className="ds-folder-note">
                      <b>{f.record}</b>
                      {f.note}
                    </span>
                  ) : (
                    <span className="ds-folder-hint">Ketuk untuk membuka</span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="ds-sheet-actions">
            <button type="button" className="ds-btn" disabled={opened.length < 2} onClick={() => setPhase("sort")}>
              Susun penjelasan
            </button>
          </div>
        </section>
      ) : null}

      {phase === "sort" ? (
        <section className="ds-sheet" aria-label="Susun penjelasan">
          <h2>Susun penjelasan untuk Pak Sekda</h2>
          <p className="ds-lead">Ketuk satu keterangan, lalu ketuk angka yang dijelaskannya.</p>
          <div className="ds-pool">
            {POOL_ORDER.filter((id) => !placed[id]).map((id) => (
              <button
                key={id}
                type="button"
                className={`ds-chip${picked === id ? " is-picked" : ""}`}
                aria-pressed={picked === id}
                onClick={() => setPicked(picked === id ? null : id)}
              >
                {FACTS.find((f) => f.id === id)!.text}
              </button>
            ))}
            {allPlaced ? <span className="ds-pool-empty">Semua keterangan sudah ditempatkan.</span> : null}
          </div>
          <div className="ds-columns">
            {FOLDERS.map((f) => (
              <div key={f.source} className={`ds-column is-${f.source}${picked ? " is-target" : ""}`}>
                <button
                  type="button"
                  className="ds-column-head"
                  aria-label={`${f.number} ${f.name}`}
                  disabled={!picked}
                  onClick={() => place(f.source)}
                >
                  <strong>{f.number}</strong>
                  <span>{f.name}</span>
                </button>
                {FACTS.filter((fact) => placed[fact.id] === f.source).map((fact) => (
                  <button
                    key={fact.id}
                    type="button"
                    className={`ds-chip is-placed${wrong?.includes(fact.id) ? " is-wrong" : ""}`}
                    onClick={() => unplace(fact.id)}
                  >
                    {fact.text}
                  </button>
                ))}
              </div>
            ))}
          </div>
          {wrong && wrong.length > 0 ? (
            <p className="ds-hint" role="status">
              Ada {wrong.length} keterangan yang tertukar. Ketuk untuk mengembalikannya, atau lihat lagi isi map.
            </p>
          ) : null}
          <div className="ds-sheet-actions">
            <button type="button" className="ds-btn is-ghost" onClick={() => setPhase("files")}>
              Lihat map lagi
            </button>
            {result.complete ? (
              <button type="button" className="ds-btn" onClick={send}>
                Kirim ke Pak Sekda
              </button>
            ) : (
              <button type="button" className="ds-btn" disabled={!allPlaced} onClick={() => setWrong(result.wrong)}>
                Cek
              </button>
            )}
          </div>
        </section>
      ) : null}

      {phase === "debrief" && reply ? (
        <section className="ds-sheet is-debrief" aria-label="Langkah 1 selesai">
          <small className="ds-kicker">Langkah 1 selesai</small>
          <h2>Satu angka, dua versi</h2>
          <p className="ds-lead">
            {reply === "cek"
              ? "Kamu memeriksa dulu sebelum menjawab, jadi Pak Sekda bisa menjelaskan kedua angka di rapat."
              : `Kamu langsung memilih ${reply}. Di rapat, angka itu tidak bisa dijelaskan saat dibandingkan dengan angka lainnya.`}
          </p>
          <table className="ds-table">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">412 Dinkes</th>
                <th scope="col">389 Dukcapil</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td>{r.dinkes}</td>
                  <td>{r.dukcapil}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ds-key">
            Setiap angka menjawab tiga pertanyaan: apa yang dihitung, kapan, dan di mana. Dua angka yang berbeda bisa
            sama-sama benar.
          </p>
          <p className="ds-note">
            <b>Di GSBPM</b>
            Ini tahap 1, Identifikasi Kebutuhan (Specify Needs): pahami dulu angka seperti apa yang dibutuhkan sebelum
            mencari atau mengirim angka.
          </p>
          <p className="ds-note">
            <b>Bawa ke kerja</b>
            Ambil satu angka yang terakhir kamu kirim dari OPD-mu. Bisakah kamu menjawab: apa yang dihitung, kapan, dan di
            mana?
          </p>
          <div className="ds-sheet-actions">
            <button type="button" className="ds-btn is-ghost" onClick={restart}>
              Ulangi Langkah 1
            </button>
            <Link className="ds-btn" href="/">
              Kembali ke Beranda
            </Link>
          </div>
        </section>
      ) : null}

      <Link className="ds-exit" href="/" aria-label="Keluar ke Beranda">
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </Link>
    </main>
  );
}
