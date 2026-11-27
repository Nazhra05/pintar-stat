import Image from "next/image";
import { course0 } from "@/content/course-0";

export function Journey() {
  return (
    <section className="journey" aria-labelledby="journey-title">
      <h2 id="journey-title" className="journey-title">
        Perjalananmu
      </h2>
      <div className="card">
        <p className="eyebrow">Course 0</p>
        <h3 className="card-title">{course0.title}</h3>
        <p className="meta">
          {course0.cerita.length} cerita · {course0.bekal.length} bekal
        </p>
        <ol className="path">
          {course0.cerita.map((title, i) => (
            <li key={title} className={i === 0 ? "node is-current" : "node"}>
              <span className="node-num">{i + 1}</span>
              <span className="node-title">{title}</span>
              {i === 0 ? <span className="pill pill-current">Mulai di sini</span> : null}
            </li>
          ))}
        </ol>
      </div>
      <div className="card locked">
        <Image
          className="lock-icon"
          src="/icons/state-locked.svg"
          alt=""
          width={40}
          height={40}
          unoptimized
        />
        <div>
          <p className="eyebrow">Course 1</p>
          <h3 className="card-title">Perencanaan</h3>
          <p className="meta">Terbuka setelah Course 0 selesai</p>
        </div>
      </div>
    </section>
  );
}
