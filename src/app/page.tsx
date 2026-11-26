import Image from "next/image";
import { getFoundationOverview } from "@/application/curriculum/get-foundation-overview";
import { FoundationMotionFrame } from "@/components/foundation-motion-frame";
import { StaticEpssDomainRepository } from "@/infrastructure/curriculum/static-epss-domain-repository";

export default function HomePage() {
  const overview = getFoundationOverview(new StaticEpssDomainRepository());

  return (
    <FoundationMotionFrame>
      <header className="space-y-4">
        <Image
          src="/brand/logo-bps-horizontal.png"
          alt="Badan Pusat Statistik Kabupaten Solok Selatan"
          width={272}
          height={61}
          priority
          className="h-9 w-auto"
        />
        <div className="flex items-center gap-3">
          <Image
            src="/brand/logo-pintar-stat.svg"
            alt="Logo PINTAR-STAT"
            width={44}
            height={44}
            priority
            className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
          />
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            PINTAR-STAT
          </h1>
        </div>
        <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-muted)]">
          Ruang microlearning pembinaan statistik sektoral Kabupaten Solok Selatan.
          Lima domain Evaluasi Penyelenggaraan Statistik Sektoral (EPSS) menjadi
          peta kompetensi utama bagi pengelola data OPD.
        </p>
      </header>

      <section aria-labelledby="domain-heading" className="mt-10">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="domain-heading"
            className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-ink)]"
          >
            Struktur Domain EPSS
          </h2>
          <p className="text-sm font-medium text-[var(--color-muted)] tabular-nums">
            {overview.domains.length} Domain · {overview.totalAspects} Aspek ·{" "}
            {overview.totalIndicators} Indikator
          </p>
        </div>

        <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {overview.domains.map((domain) => (
            <li
              key={domain.id}
              className="flex items-baseline justify-between gap-4 py-4"
            >
              <div>
                <p className="text-base font-semibold text-[var(--color-ink)]">
                  {domain.name}
                </p>
                <p className="mt-0.5 text-sm text-[var(--color-muted)] tabular-nums">
                  {domain.aspectCount} aspek · {domain.indicatorCount} indikator
                </p>
              </div>
              <span className="text-base font-bold text-[var(--color-accent)] tabular-nums">
                {domain.weightPercent}%
              </span>
            </li>
          ))}
        </ul>
      </section>
    </FoundationMotionFrame>
  );
}
