const SESSION_HREF = "/belajar/course-0/cerita-1";

export function PanduCard() {
  return (
    <section className="card pandu-card" aria-label="Pandu">
      <p className="pill pill-current">Pandu · rekan kerjamu</p>
      <p className="pandu-text">
        Kenalkan, aku Pandu. Besok pagi Kepala Dinas rapat dan minta jumlah kelahiran di satu
        kecamatan. Dinas Kesehatan bilang 412, Dukcapil bilang 389. Menurutmu, angka mana yang
        dipakai?
      </p>
      <p className="eyebrow">Course 0 · Cerita 1</p>
      <h2 className="card-title">Satu angka, dua versi</h2>
      <div className="answers">
        <a className="btn btn-primary" href={SESSION_HREF}>
          412
        </a>
        <a className="btn btn-primary" href={SESSION_HREF}>
          389
        </a>
        <a className="btn btn-ghost" href={SESSION_HREF}>
          Belum tahu
        </a>
      </div>
    </section>
  );
}
