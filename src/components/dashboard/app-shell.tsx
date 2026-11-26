"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { StatVector, type StatVectorName } from "@/components/ui/stat-vectors";
import type { DemoUserProfile } from "@/domain/dashboard/dashboard-view-model";

export type DashboardTab = "belajar" | "peringkat" | "pencapaian" | "utilitas";

interface NavItemConfig {
  readonly id: DashboardTab;
  readonly desktopLabel: string;
  readonly mobileLabel: string;
  readonly vector: StatVectorName;
}

const NAV_ITEMS: readonly NavItemConfig[] = [
  {
    id: "belajar",
    desktopLabel: "Belajar",
    mobileLabel: "Belajar",
    vector: "nav-path",
  },
  {
    id: "peringkat",
    desktopLabel: "Peringkat OPD",
    mobileLabel: "Peringkat",
    vector: "nav-ranking",
  },
  {
    id: "pencapaian",
    desktopLabel: "Pencapaian",
    mobileLabel: "Capaian",
    vector: "nav-badge",
  },
  {
    id: "utilitas",
    desktopLabel: "Utilitas",
    mobileLabel: "Utilitas",
    vector: "nav-toolbox",
  },
];

export interface AppShellProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  userProfile: DemoUserProfile;
  children: ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  userProfile,
  children,
}: AppShellProps) {
  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden border-r border-[var(--border)] bg-[var(--bg)] lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-[232px] lg:flex-col lg:justify-between lg:px-4 lg:py-6">
        <div>
          <div className="mb-8 flex items-center gap-3 px-2">
            <Image
              src="/brand/logo-pintar-stat.svg"
              alt="Logo PINTAR-STAT"
              width={32}
              height={32}
              unoptimized
              priority
              className="h-8 w-8 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-[family-name:var(--font-display)] text-[18px] leading-none font-extrabold tracking-tight">
                <span className="text-[var(--ink)]">PINTAR</span>
                <span className="text-[var(--accent)]">STAT</span>
              </p>
              <p className="mt-1 truncate text-[12px] font-medium text-[var(--muted)]">
                BPS Solok Selatan
              </p>
            </div>
          </div>

          <nav aria-label="Navigasi utama" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-tab={item.id}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={[
                    "focus-ring flex min-h-[46px] w-full items-center gap-3 rounded-[var(--radius-md)] border-2 px-3.5 py-2 text-left text-[15px] font-bold transition-colors",
                    active
                      ? "border-[var(--accent-tint-strong)] bg-[var(--accent-tint)] text-[var(--accent-ink-on-tint)]"
                      : "border-transparent bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]",
                  ].join(" ")}
                >
                  <StatVector
                    name={item.vector}
                    tone={active ? "accent" : "default"}
                    className="h-6 w-6 shrink-0"
                  />
                  <span className="truncate">{item.desktopLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-[var(--radius-md)] px-2 py-2">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[13px] font-bold text-[var(--ink)]"
          >
            {userProfile.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-[var(--ink)]">
              {userProfile.fullName}
            </p>
            <p className="truncate text-[12px] font-medium text-[var(--muted)]">
              {userProfile.opdShortName}
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Topbar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg)]/95 px-4 backdrop-blur lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <Image
            src="/brand/logo-pintar-stat.svg"
            alt="Logo PINTAR-STAT"
            width={28}
            height={28}
            unoptimized
            priority
            className="h-7 w-7 shrink-0"
          />
          <span className="truncate font-[family-name:var(--font-display)] text-[16px] font-extrabold tracking-tight text-[var(--ink)]">
            {activeNav.desktopLabel}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3 text-[13px]">
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-secondary)] tabular-nums">
            <StatVector
              name="weekly-rhythm-wave"
              tone="accent"
              className="h-4 w-4 shrink-0"
            />
            {userProfile.activeDaysThisWeek} hari
          </span>
          <span className="font-bold text-[var(--accent-ink-on-tint)] tabular-nums">
            {userProfile.totalPoints} poin
          </span>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="min-h-screen pb-24 lg:pb-12 lg:pl-[232px]">
        <div className="mx-auto w-full max-w-[1040px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 overflow-x-hidden border-t border-[var(--border)] bg-[var(--bg)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <nav
          aria-label="Navigasi mobile"
          className="grid h-16 grid-cols-4 items-center gap-1 px-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                data-tab={item.id}
                aria-current={active ? "page" : undefined}
                onClick={() => onSelectTab(item.id)}
                className={[
                  "focus-ring flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[var(--radius-md)] px-1 py-1 text-[11px] leading-tight font-bold transition-colors",
                  active
                    ? "bg-[var(--accent-tint)] text-[var(--accent-ink-on-tint)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]",
                ].join(" ")}
              >
                <StatVector
                  name={item.vector}
                  tone={active ? "accent" : "default"}
                  className="h-5 w-5 shrink-0"
                />
                <span className="truncate">{item.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
