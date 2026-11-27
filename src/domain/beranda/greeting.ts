import type { LearnerPath } from "@/domain/learning/learner-path";

const DAY_MS = 86_400_000;
const BACK_AFTER_DAYS = 7;

function jakartaHour(now: Date): number {
  const hour = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Jakarta",
  }).format(now);
  return Number(hour);
}

function timeWord(hour: number): string {
  if (hour >= 4 && hour < 11) return "Selamat pagi";
  if (hour >= 11 && hour < 15) return "Selamat siang";
  if (hour >= 15 && hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function chooseGreeting(path: LearnerPath, fullName: string, now: Date): string {
  const firstName = fullName.trim().split(/\s+/)[0];
  if (path.course === null && path.title !== null) return "Kelas berikutnya sedang disiapkan.";
  if (path.lastCompletedAt === null) return `Selamat datang, ${firstName}.`;
  if (path.title !== null && path.course?.steps.every((s) => s.status !== "done")) {
    return `Kelas baru menunggumu, ${firstName}.`;
  }
  if (now.getTime() - path.lastCompletedAt.getTime() > BACK_AFTER_DAYS * DAY_MS) {
    return `Senang kamu kembali, ${firstName}.`;
  }
  return `${timeWord(jakartaHour(now))}, ${firstName}.`;
}
